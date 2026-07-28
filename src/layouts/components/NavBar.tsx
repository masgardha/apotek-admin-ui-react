import { useState, useRef, useEffect } from 'react';
import { getLogout } from '../../api/auth/auth';



interface NavbarProps {
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
}

export default function NavBar({ onToggleSidebar, sidebarOpen }: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Ambil data user & status dari localStorage


  // const today = new Date().toLocaleDateString('id-ID', {
  //   weekday: 'long',
  //   year: 'numeric',
  //   month: 'long',
  //   day: 'numeric',
  // });



  async function handleKeluar() {
   
    const rsp = await getLogout();
    if (rsp?.message === 'Logout berhasil.' || rsp?.status) {
      localStorage.clear();
      // window.location.href = '/login';
    } else {
      localStorage.clear();
      // window.location.href = '/login';
    }
  }



  // Tutup dropdown saat klik di luar
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
     

      <header className={`top-navbar ${sidebarOpen ? '' : 'sidebar-hidden'}`}>
        <button className="navbar-toggle-btn" onClick={onToggleSidebar} aria-label="Toggle sidebar">
          <i className={`bi ${sidebarOpen ? 'bi-layout-sidebar' : 'bi-layout-sidebar-reverse'}`} />
        </button>

 

        {/* Kode sesi aktif
        {status?.kode_sesi && (
          <span className="d-none d-md-block text-white small ms-2">
            <i className="bi bi-cash-register me-1" />
            Sesi: <strong>{status.kode_sesi}</strong>
          </span>
        )} */}

        <div className="navbar-actions">
          <div className="user-dropdown" ref={dropdownRef}>
            <button
              className="user-dropdown-trigger"
              onClick={() => setDropdownOpen((p) => !p)}
            >
              <div className="navbar-avatar color-primary">
                P
              </div>
              <div className="d-none d-sm-flex flex-column align-items-start">
                <span className="user-greeting">Hi, Pengguna</span>
                <span className="user-role">test@gmail.com</span>
              </div>
              <i className={`bi bi-chevron-down chevron-icon ${dropdownOpen ? 'rotated' : ''}`} />
            </button>

            {dropdownOpen && (
              <div className="dropdown-menu-custom">
                {/* Header dropdown */}
                {/* <div className="dropdown-header"> */}
                  {/* <div className="navbar-avatar" style={{ width: 40, height: 40, fontSize: 16 }}>
                    {ambilHurufDepan(user?.fullname) || 'U'}
                  </div>
                  <div>
                    <p className="mb-0 fw-bold small">{user?.fullname ?? '-'}</p>
                    <span className="text-muted" style={{ fontSize: '11px' }}>{user?.email ?? ''}</span>
                  </div> */}
                {/* </div> */}

                <div className="dropdown-divider-custom" />

                {/* Profil Saya */}
                {/* <button
                  className="dropdown-item-custom"
                  onClick={() => { setDropdownOpen(false); window.location.href = '/profil-saya'; }}
                >
                  <i className="bi bi-person me-2" />Profil Saya
                </button> */}

                <div className="dropdown-divider-custom" />

          

                <div className="dropdown-divider-custom" />

                {/* Logout */}
                <button className="dropdown-item-custom logout" onClick={handleKeluar}>
                  <i className="bi bi-box-arrow-right me-2" />Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
