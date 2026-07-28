
import { showAlertGagal } from "../utils/Swal.tsx";
import { getStorage, STORAGE_KEY } from "./LocalStorage.tsx";


export function configGlobal () {
  const env = import.meta.env
  const baseDomain = import.meta.env.VITE_DOMAIN_PROD
  const hasWindow = typeof window !== "undefined"
  const hostname = hasWindow ? window.location.hostname : baseDomain
  const protocol = hasWindow ? window.location.protocol : 'https'
  const isProd = hostname === baseDomain
  const baseUrl = !isProd ? env.VITE_API_URL_DEV : env.VITE_API_URL_PROD
  return {
    url: baseUrl,
    protocol: `${protocol}`,
    isProd: isProd,
    limitPagination: 40
  }
}

export function getHeadersWithToken() {
  let token = getStorage(STORAGE_KEY.token)
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json',
    'Time-Zone': timezone
  };
}

export function getHeadersWithOutToken() {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return {
    'Accept': 'application/json',
    'Time-Zone': timezone
  };
}

// Flag agar alert tidak muncul berulang dalam satu sesi error
let isHandlingTokenError = false;

/**
 * Handle error dari axios — tampilkan showAlertGagal sesuai HTTP status.
 * Panggil di blok catch setiap API function sebagai pengganti `return null`.
 *
 * Status yang ditangani:
 * - 401 : Token expired / tidak valid → clear storage + redirect login
 * - 403 : Kasir sudah ditutup
 * - 405 : Login dipakai di perangkat lain → clear storage + redirect login
 * - 404 : Data tidak ditemukan → tampilkan pesan dari response
 * - lainnya: tampilkan pesan generik
 */
export function CekTokenError(error: any): null {
  // Kalau sedang handling error lain, skip agar tidak double alert
  if (isHandlingTokenError) return null;

  const status: number = error?.response?.status ?? error?.status ?? 0;
  const message: string = error?.response?.data?.message
    ?? error?.response?.statusText
    ?? 'Terjadi kesalahan pada server';

  isHandlingTokenError = true;

  if (status === 401) {
    showAlertGagal('Sesi login habis. Silahkan login kembali.', function () {
      isHandlingTokenError = false;
      localStorage.clear();
      window.location.href = '/login';
    });
  } else if (status === 405) {
    showAlertGagal('Loginmu telah digunakan di perangkat lain. Silahkan login kembali.', function () {
      isHandlingTokenError = false;
      localStorage.clear();
      window.location.href = '/login';
    });
  } else if (status === 403) {
    showAlertGagal('Kasir sudah ditutup. Silahkan buka kasir terlebih dahulu.', function () {
      isHandlingTokenError = false;
    });
  } else if (status === 404) {
    showAlertGagal(message, function () {
      isHandlingTokenError = false;
    });
  } else {
    showAlertGagal(message, function () {
      isHandlingTokenError = false;
    });
  }

  return null;
}