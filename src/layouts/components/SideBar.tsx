import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';


interface MenuItem {
  icon: string;
  label: string;
  path?: string;
  id: string;
  children?: MenuItem[];
}

interface FlyoutState {
  id: string;
  top: number;
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

// ==============================
// GET HIDDEN MENU DARI STORAGE
// ==============================
const getHiddenMenus = (): string[] => {
  try {
    const data = localStorage.getItem('permissions');

    if (!data) return [];

    const parsed = JSON.parse(data);

    return parsed?.hide?.map((item: any) => item.menu_url) || [];
  } catch (error) {
    console.error('Error parsing permissions:', error);
    return [];
  }
};

const menuItems: MenuItem[] = [
  {
    icon: 'bi bi-house-door-fill',
    label: 'Dashboard',
    id: 'dashboard',
    path: '/dashboard',
  },


  {
    icon: 'bi-cart3',
    label: 'User',
    id: 'user',
    children: [
      {
        icon: '',
        label: 'Aktifasi Pengguna',
        id: 'aktifasi-pengguna',
        path: '/aktifasi-pengguna',
      },
      {
        icon: '',
        label: 'Data Registrasi',
        id: 'data-registrasi',
        path: '/data-registrasi',
      },
      {
        icon: '',
        label: 'User Trial',
        id: 'user-trial',
        path: '/user-trial',
      },
     
    ],
  },

  {
    icon: 'font-weight-bold bi bi-truck',
    label: 'Management',
    id: 'management',
    children: [
      {
        icon: '',
        label: 'Notifikasi',
        id: 'notifikasi',
        path: '/notifikasi',
      },
      {
        icon: '',
        label: 'Paket Langganan',
        id: 'paket-langganan',
        path: '/paket-langganan',
      },
      {
        icon: '',
        label: 'Tiket laporan',
        id: 'tiket-laporan',
        path: '/tiket-laporan',
      },
      {
        icon: '',
        label: 'Logs',
        id: 'logs',
        path: '/logs',
      },
      {
        icon: '',
        label: 'Template Wa',
        id: 'template-wa',
        path: '/template-wa',
      },
      {
        icon: '',
        label: 'Vocher',
        id: 'vocher',
        path: '/vocher',
      },
    ],
  },


  {
    icon: 'bi-bag',
    label: 'Laporan',
    id: 'laporan',
    children: [
      {
        icon: '',
        label: 'Produk Terlaris',
        id: 'produk-terlaris',
        path: '/produk-terlaris',
      },
      {
        icon: '',
        label: 'Outlet Pembelian',
        id: 'outlet-pembelian',
        path: '/outlet-pembelian',
      },
      {
        icon: '',
        label: 'Outlet Penjualan',
        id: 'outlet-penjualan',
        path: '/outlet-penjualan',
      },
      {
        icon: '',
        label: 'Kota Penjualan',
        id: 'kota-penjualan',
        path: '/kota-penjualan',
      },
      {
        icon: '',
        label: 'Supplier',
        id: 'supplier',
        path: '/supplier',
      },
    ],
  },

  {
    icon: 'bi bi-cart-fill',
    label: 'Setting',
    id: 'setting',
    children: [
      {
        icon: '',
        label: 'Setting App',
        id: 'konsinyasi-masuk',
        path: '/konsinyasi-masuk',
      },
      {
        icon: '',
        label: 'Menu List',
        id: 'menu-list',
        path: '/menu-list',
      },
      {
        icon: '',
        label: 'Aktifitas List',
        id: 'aktifitas-list',
        path: '/aktifitas-list',
      },
      {
        icon: '',
        label: 'Manage Menu',
        id: 'manage-menu',
        path: '/manage-menu',
      },

    ],
  },

  {
    icon: 'bi bi-box',
    label: 'Affiliate',
    id: 'affiliate',
    children: [
      {
        icon: '',
        label: 'Affiliate-komisi',
        id: 'affiliate-komisi',
        path: '/affiliate-komisi',
      },
    ],
  },
];

export default function SideBar({ isOpen, onClose }: SidebarProps) {
  const [flyout, setFlyout] = useState<FlyoutState | null>(null);

  const sidebarRef = useRef<HTMLElement>(null);

  const navigate = useNavigate();

  const { pathname } = useLocation();

  // ==============================
  // HIDDEN MENUS
  // ==============================
  const hiddenMenus = getHiddenMenus();

  const isVisible = (path?: string) => {
    if (!path) return true;

    return !hiddenMenus.includes(path);
  };

  const hasVisibleChildren: any = (children?: MenuItem[]) => {
    if (!children) return false;

    return children.some((child: any) =>
      child.children
        ? hasVisibleChildren(child.children)
        : isVisible(child.path)
    );
  };

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target as Node)
      ) {
        setFlyout(null);
      }
    }

    document.addEventListener('mousedown', handleClick);

    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleItemClick = useCallback(
    (item: MenuItem, e: React.MouseEvent<HTMLButtonElement>) => {
      if (item.children?.length) {
        const rect = e.currentTarget.getBoundingClientRect();

        setFlyout((prev) =>
          prev?.id === item.id
            ? null
            : {
              id: item.id,
              top: rect.top,
            }
        );
      } else if (item.path) {
        navigate(item.path);

        setFlyout(null);

        if (window.innerWidth < 768) onClose();
      }
    },
    [navigate, onClose]
  );

  const handleChildClick = useCallback(
    (path: string) => {
      navigate(path);

      setFlyout(null);

      if (window.innerWidth < 768) onClose();
    },
    [navigate, onClose]
  );

  
  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'mobile-show' : ''}`}
        onClick={() => {
          setFlyout(null);
          onClose();
        }}
      />

      <aside
        ref={sidebarRef}
        className={`sidebar ${isOpen ? '' : 'hidden'}`}
      >
        <div className="sidebar-brand sidebar-brand-icon">
          <img src="https://apt.afx.my.id/img/simsehat-2.png" className="img-fluid" alt="Logo"
               style={{width:50, height:50, }}/>
        </div>

        <nav className="sidebar-nav" style={{paddingBottom: 150}}>

          


          {menuItems.map((item) => {
            // ==============================
            // FILTER MENU
            // ==============================
            if (!item.children && !isVisible(item.path)) {
              return null;
            }

            if (item.children && !hasVisibleChildren(item.children)) {
              return null;
            }

            const isActive = item.path
              ? pathname === item.path
              : false;

            const isChildActive =
              item.children?.some((c) => c.path === pathname) ?? false;

            const isFlyoutOpen = flyout?.id === item.id;

            return (
              <div key={item.id} className="sidebar-group">
                <button
                  className={[
                    'sidebar-nav-item',
                    isActive || isChildActive ? 'active' : '',
                    isFlyoutOpen ? 'flyout-open' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={(e) => handleItemClick(item, e)}
                  title={item.label}
                >
                  <div className="nav-item-icon">
                    <i className={`bi ${item.icon}`} />
                  </div>

                  <span className="nav-item-label">
                    {item.label}
                  </span>
                </button>

                {item.children && isFlyoutOpen && (
                  <div
                    className="flyout-panel"
                    style={{ top: flyout!.top }}
                  >
                    {item.children.map((child) =>
                      isVisible(child.path) ? (
                        <button
                          key={child.id}
                          className={`flyout-item ${
                            pathname === child.path ? 'active' : ''
                          }`}
                          onClick={() =>
                            child.path &&
                            handleChildClick(child.path)
                          }
                        >
                          {child.label}
                        </button>
                      ) : null
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
