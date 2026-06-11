import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="btn btn-link p-2 text-decoration-none"
      title={theme === 'light' ? 'Activar Modo Oscuro' : 'Activar Modo Claro'}
      style={{ color: 'inherit' }}
    >
      {theme === 'light' ? (
        <FiMoon size={20} className="text-secondary" />
      ) : (
        <FiSun size={20} className="text-warning" />
      )}
    </button>
  );
};

export default ThemeSwitcher;
