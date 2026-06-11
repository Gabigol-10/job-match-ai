import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiGrid, FiFileText, FiClock, FiLayers, FiBriefcase, FiUser } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const Sidebar = ({ collapsed }) => {
  const { theme } = useTheme();

  return (
    <div
      className="sidebar-wrapper d-flex flex-column"
      style={{
        width: collapsed ? '80px' : '260px',
        padding: '1.5rem 1rem'
      }}
    >
      {/* Brand logo */}
      <div className="brand-logo d-flex align-items-center mb-4 px-2">
        <FiBriefcase size={28} className="text-primary me-2 flex-shrink-0" />
        {!collapsed && (
          <span className="fs-5 fw-bold text-white tracking-wider" style={{ fontFamily: 'var(--font-heading)' }}>
            JobMatch <span className="text-primary">AI</span>
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="nav flex-column flex-grow-1 gap-2">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `nav-link d-flex align-items-center px-3 py-2.5 rounded-3 text-decoration-none transition-all ${
              isActive ? 'bg-primary text-white font-semibold' : ''
            }`
          }
          style={({ isActive }) => ({ 
            transition: 'all 0.2s',
            color: isActive ? '#ffffff' : '#94a3b8'
          })}
          onMouseEnter={(e) => { if (!e.currentTarget.classList.contains('bg-primary')) e.currentTarget.style.color = '#f8fafc'; }}
          onMouseLeave={(e) => { if (!e.currentTarget.classList.contains('bg-primary')) e.currentTarget.style.color = '#94a3b8'; }}
        >
          <FiGrid size={18} className="me-3" />
          {!collapsed && <span>Dashboard</span>}
        </NavLink>

        <NavLink
          to="/analyzer"
          className={({ isActive }) =>
            `nav-link d-flex align-items-center px-3 py-2.5 rounded-3 text-decoration-none transition-all ${
              isActive ? 'bg-primary text-white font-semibold' : ''
            }`
          }
          style={({ isActive }) => ({ 
            transition: 'all 0.2s',
            color: isActive ? '#ffffff' : '#94a3b8'
          })}
          onMouseEnter={(e) => { if (!e.currentTarget.classList.contains('bg-primary')) e.currentTarget.style.color = '#f8fafc'; }}
          onMouseLeave={(e) => { if (!e.currentTarget.classList.contains('bg-primary')) e.currentTarget.style.color = '#94a3b8'; }}
        >
          <FiFileText size={18} className="me-3" />
          {!collapsed && <span>Analizador</span>}
        </NavLink>

        <NavLink
          to="/history"
          className={({ isActive }) =>
            `nav-link d-flex align-items-center px-3 py-2.5 rounded-3 text-decoration-none transition-all ${
              isActive ? 'bg-primary text-white font-semibold' : ''
            }`
          }
          style={({ isActive }) => ({ 
            transition: 'all 0.2s',
            color: isActive ? '#ffffff' : '#94a3b8'
          })}
          onMouseEnter={(e) => { if (!e.currentTarget.classList.contains('bg-primary')) e.currentTarget.style.color = '#f8fafc'; }}
          onMouseLeave={(e) => { if (!e.currentTarget.classList.contains('bg-primary')) e.currentTarget.style.color = '#94a3b8'; }}
        >
          <FiClock size={18} className="me-3" />
          {!collapsed && <span>Historial</span>}
        </NavLink>

        <NavLink
          to="/reports"
          className={({ isActive }) =>
            `nav-link d-flex align-items-center px-3 py-2.5 rounded-3 text-decoration-none transition-all ${
              isActive ? 'bg-primary text-white font-semibold' : ''
            }`
          }
          style={({ isActive }) => ({ 
            transition: 'all 0.2s',
            color: isActive ? '#ffffff' : '#94a3b8'
          })}
          onMouseEnter={(e) => { if (!e.currentTarget.classList.contains('bg-primary')) e.currentTarget.style.color = '#f8fafc'; }}
          onMouseLeave={(e) => { if (!e.currentTarget.classList.contains('bg-primary')) e.currentTarget.style.color = '#94a3b8'; }}
        >
          <FiLayers size={18} className="me-3" />
          {!collapsed && <span>Reportes</span>}
        </NavLink>
      </nav>

      {/* User profile footer */}
      <div className="border-top border-secondary pt-3 mt-auto">
        <div className="d-flex align-items-center px-2">
          <div
            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3"
            style={{ width: '40px', height: '40px' }}
          >
            <FiUser size={20} />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h6 className="mb-0 text-white text-truncate text-sm">Teresa Chavez</h6>
              <small className="text-xs d-block text-truncate" style={{ color: '#94a3b8' }}>Recruiter Account</small>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
