import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'Panel General (Dashboard)';
      case '/analyzer':
        return 'Analizador de CV & Ofertas';
      case '/history':
        return 'Historial de Comparaciones';
      case '/reports':
        return 'Exportar Reportes';
      default:
        return 'JobMatch AI';
    }
  };

  const toggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  return (
    <div className="d-flex min-vh-100 w-100" style={{ backgroundColor: 'var(--bg-app)' }}>
      {/* Sidebar wrapper */}
      <Sidebar collapsed={collapsed} />

      {/* Main body wrapper */}
      <div
        className="d-flex flex-column min-vh-100 flex-grow-1"
        style={{
          marginLeft: collapsed ? '80px' : '260px',
          transition: 'margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          width: `calc(100% - ${collapsed ? '80px' : '260px'})`
        }}
      >
        <Navbar toggleCollapse={toggleCollapse} title={getPageTitle()} />

        {/* Dynamic page contents wrapper */}
        <main className="flex-grow-1 p-4 w-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
