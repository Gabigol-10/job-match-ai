import React from 'react';
import { FiMenu, FiBell } from 'react-icons/fi';
import ThemeSwitcher from './ThemeSwitcher';

const Navbar = ({ toggleCollapse, title }) => {
  return (
    <nav className="navbar navbar-expand-lg glass-navbar px-4 py-3">
      <div className="container-fluid p-0 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-3">
          <button
            onClick={toggleCollapse}
            className="btn btn-link p-1 text-decoration-none d-flex align-items-center border rounded-2"
            style={{ color: 'var(--text-secondary)', borderColor: 'var(--border-color)' }}
            title="Contraer / Expandir menú"
          >
            <FiMenu size={20} />
          </button>
          <h5 className="mb-0 fw-bold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
            {title}
          </h5>
        </div>

        <div className="d-flex align-items-center gap-3">
          {/* Notifications Button */}
          <button
            className="btn btn-link p-2 text-decoration-none position-relative"
            style={{ color: 'var(--text-secondary)' }}
            title="Notificaciones"
          >
            <FiBell size={20} />
            <span
              className="position-absolute top-1 start-75 translate-middle p-1 bg-danger border border-light rounded-circle"
              style={{ width: '6px', height: '6px' }}
            ></span>
          </button>

          {/* Theme switcher */}
          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
