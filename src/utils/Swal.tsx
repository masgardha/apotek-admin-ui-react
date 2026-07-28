import Swal from 'sweetalert2';

export const showCancelPenjualanConfirmation = (
  message: string,
  id: string,
  onConfirm: (id: string, keterangan: string) => void | Promise<void>
) => {
  return Swal.fire({
    icon: 'warning',
    text: message,
    input: 'text',
    showCancelButton: true,
    confirmButtonText: 'Batalkan Sekarang!',
    cancelButtonText: 'Batal',
    buttonsStyling: false,
  }).then((result) => {
    if (result.isConfirmed) {
      onConfirm(id, result.value as string);
    }
  });
};

export const showConfrimFunction = ( message: string,
                                     id: string,
                                     textBtnOK: string,
                                     textBtnBatal: string,
                                     onConfirm: (id: string | number) => void) => {
  return Swal.fire({
    icon: 'warning',
    text: message,
    showCancelButton: true,
    confirmButtonText: textBtnOK,
    cancelButtonText: textBtnBatal,
    customClass: {
      confirmButton: 'btn btn-primary me-2',
      cancelButton: 'btn btn-danger width-150',
    },
    buttonsStyling: false,
  }).then((result) => {
    if (result.isConfirmed) {
      onConfirm(id);
    }
  });;
};

// Fungsi untuk menampilkan alert konfirmasi dengan SweetAlert
export const showDeleteConfirmation = ( message: string,
                                        id: string,
                                        onConfirm: (id: string | number) => void) => {
  return Swal.fire({
    icon: 'warning',
    text: message,
    showCancelButton: true,
    confirmButtonText: 'Hapus',
    cancelButtonText: 'Batal',
    customClass: {
      confirmButton: 'btn btn-primary me-2',
      cancelButton: 'btn btn-danger width-150',
    },
    buttonsStyling: false,
  }).then((result) => {
    if (result.isConfirmed) {
      onConfirm(id);
    }
  });;
};

// Fungsi untuk menampilkan loading
export const loadingStart = () => {
  Swal.fire({
    title: 'Loading...',
    didOpen: () => {
      Swal.showLoading();
    },
    allowOutsideClick: false,
  });
};

// Fungsi untuk menutup loading
export const loadingStop = () => {
  Swal.close();
};

// Fungsi untuk menampilkan hasil SweetAlert setelah hapus
export const showDeleteSuccess = (message: string) => {
  return Swal.fire({
    title: message,
    icon: 'success',
    customClass: {
      confirmButton: 'btn btn-primary width-150',
    },
    buttonsStyling: false,
  });
};

// Fungsi untuk menampilkan alert gagal
export const showDeleteFail = (message: string) => {
  return Swal.fire({
    title: message,
    icon: 'info',
    customClass: {
      confirmButton: 'btn btn-info width-150',
    },
    buttonsStyling: false,
  });
};

// Fungsi untuk menampilkan alert sukses
export const showAlertSukses = (title: string, callback = () => {}) => {
  Swal.fire({
    title: title,
    icon: 'success',
    customClass: {
      confirmButton: 'btn btn-primary width-150',
    },
    buttonsStyling: false,
  }).then(callback);
};

export const showAlertSuksesToastTanpaCallBack = (title: string) => {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    didOpen: (toast) => {
      toast.onmouseenter = Swal.stopTimer;
      toast.onmouseleave = Swal.resumeTimer;
    },
  });

  Toast.fire({
    icon: "success",
    title: title,
  });
};

// Fungsi untuk menampilkan alert gagal dengan callback
export const showAlertGagal = (title: string, callback = () => {}) => {
  Swal.fire({
    title: title,
    icon: 'info',
    customClass: {
      confirmButton: 'btn btn-info width-150',
    },
    buttonsStyling: false,
  }).then(callback);
};
