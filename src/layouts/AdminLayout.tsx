import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Footer from './components/Footer';
import SideBar from "./components/SideBar";
import NavBar from "./components/NavBar.tsx";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  return (
    <>
      <SideBar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className={`main-wrapper ${sidebarOpen ? '' : 'sidebar-hidden'}`}>
        <NavBar
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        />
        <main className="page-content">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}
