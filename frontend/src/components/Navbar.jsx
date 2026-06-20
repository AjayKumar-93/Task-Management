import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = ({ darkMode, toggleDarkMode, user, handleLogout }) => {
  return (
    <nav className={`navbar navbar-expand-lg ${darkMode ? 'navbar-dark bg-dark border-bottom border-secondary' : 'navbar-light bg-white shadow-sm'} transition-theme py-3`}>
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center fw-bold text-primary" to="/">
          <i className="bi bi-kanban-fill me-2 fs-4"></i>
          <span>Task Management</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 mt-2 mt-lg-0">
            {user && (
              <>
                <li className="nav-item">
                  <NavLink 
                    className={({ isActive }) => `nav-link px-3 fw-medium ${isActive ? 'active text-primary fw-semibold' : ''}`}
                    to="/"
                  >
                    Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink 
                    className={({ isActive }) => `nav-link px-3 fw-medium ${isActive ? 'active text-primary fw-semibold' : ''}`}
                    to="/add-task"
                  >
                    Add Task
                  </NavLink>
                </li>
              </>
            )}
          </ul>
          <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-3 mt-3 mt-lg-0">
            {/* Theme Toggle */}
            <div className="form-check form-switch cursor-pointer me-lg-2">
              <input
                className="form-check-input cursor-pointer"
                type="checkbox"
                role="switch"
                id="darkModeToggle"
                checked={darkMode}
                onChange={toggleDarkMode}
              />
              <label className={`form-check-label ms-2 fw-medium ${darkMode ? 'text-light' : 'text-dark'}`} htmlFor="darkModeToggle">
                {darkMode ? (
                  <span><i className="bi bi-moon-stars-fill me-1 text-warning"></i> Dark</span>
                ) : (
                  <span><i className="bi bi-sun-fill me-1 text-secondary"></i> Light</span>
                )}
              </label>
            </div>

            {/* Auth Information / Actions */}
            {user ? (
              <div className="d-flex align-items-center gap-3">
                <span className={`fs-7 fw-semibold px-2.5 py-1.5 rounded bg-primary-subtle text-primary`}>
                  <i className="bi bi-person-fill me-1"></i>
                  {user.username}
                </span>
                <button 
                  onClick={handleLogout} 
                  className="btn btn-outline-danger btn-sm fw-semibold py-1.5 px-3 d-flex align-items-center gap-1.5"
                >
                  <i className="bi bi-box-arrow-right"></i>
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="d-flex gap-2">
                <Link to="/login" className="btn btn-outline-primary btn-sm fw-semibold py-1.5 px-3">
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm fw-semibold py-1.5 px-3">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
