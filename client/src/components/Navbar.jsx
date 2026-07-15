// components/Navbar.jsx
// Main site navigation bar - responsive with mobile hamburger menu

import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-primary-50 text-primary-700"
        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
    }`;

  const authedLinks = (
    <>
      <NavLink to="/dashboard" className={navLinkClass} onClick={() => setMenuOpen(false)}>
        Dashboard
      </NavLink>
      <NavLink to="/symptom-check" className={navLinkClass} onClick={() => setMenuOpen(false)}>
        Symptom Check
      </NavLink>
      <NavLink to="/history" className={navLinkClass} onClick={() => setMenuOpen(false)}>
        History
      </NavLink>
      <NavLink to="/hospitals" className={navLinkClass} onClick={() => setMenuOpen(false)}>
        Hospitals
      </NavLink>
      <NavLink to="/emergency-numbers" className={navLinkClass} onClick={() => setMenuOpen(false)}>
        Emergency Numbers
      </NavLink>
      <NavLink to="/profile" className={navLinkClass} onClick={() => setMenuOpen(false)}>
        Profile
      </NavLink>
    </>
  );

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-lg text-gray-900">
            <span className="h-9 w-9 rounded-lg bg-emergency-red flex items-center justify-center text-white text-xl">
              ⛑️
            </span>
            <span className="hidden sm:inline">AI First Aid Assistant</span>
            <span className="sm:hidden">FirstAid AI</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {isAuthenticated && authedLinks}
          </div>

          {/* Right side auth actions */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-gray-500">Hi, {user?.name?.split(" ")[0]}</span>
                <button onClick={handleLogout} className="btn-secondary py-1.5 px-4 text-sm">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary py-1.5 px-4 text-sm">
                  Login
                </Link>
                <Link to="/signup" className="btn-primary py-1.5 px-4 text-sm">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 px-4 py-3 space-y-1 bg-white">
          {isAuthenticated ? (
            <>
              {authedLinks}
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-primary-600 hover:bg-primary-50"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
