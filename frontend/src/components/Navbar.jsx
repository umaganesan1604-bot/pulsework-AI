
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { logoutPothole } from '../services/PotholeApi';

const Navbar = () => {
  const navigate = useNavigate();

  const linkStyle = ({ isActive }) =>
    `px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
      isActive
        ? 'bg-white text-violet-700 shadow-sm'
        : 'text-white/90 hover:bg-white/20 hover:text-white'
    }`;

  const handleLogout = async () => {
    try {
      await logoutPothole();
      navigate('/login', { replace: true });
    } catch (error) {
      console.error('Logout failed:', error);
      alert('Unable to logout. Please try again.');
    }
  };

  return (
    <nav className="bg-gradient-to-r from-violet-600 to-purple-500 text-white px-6 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-5">

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-md">
            <span className="text-2xl">🛣️</span>
          </div>

          <div>
            <h1 className="text-2xl font-extrabold tracking-wide">
              PotholeSense <span className="text-purple-200">AI</span>
            </h1>
            <p className="text-xs text-purple-100 tracking-wider">
              SMART ROAD MONITORING SYSTEM
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-2">
          <NavLink to="/dashboard" className={linkStyle}>
            Dashboard
          </NavLink>

          <NavLink to="/home" className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/about" className={linkStyle}>
            About
          </NavLink>

          <NavLink to="/admin" className={linkStyle}>
            Admin
          </NavLink>

          <NavLink to="/chatbot" className={linkStyle}>
            <span className="flex items-center gap-2">
              <span>✦</span>
              Chatbot
            </span>
          </NavLink>

          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl text-sm font-semibold bg-white text-violet-700 hover:bg-purple-100 transition-all duration-300 shadow-sm"
          >
            Logout
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
