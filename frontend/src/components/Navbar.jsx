import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  return (
    <nav className={`navbar navbar-expand-lg ${darkMode ? 'navbar-dark bg-dark border-bottom border-secondary' : 'navbar-light bg-white shadow-sm'} transition-theme py-3`}>
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center fw-bold text-primary" to="/">
          <i className="bi bi-kanban-fill me-2 fs-4"></i>
          <span>Mini Project Portal</span>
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
          </ul>
          <div className="d-flex align-items-center mt-3 mt-lg-0">
            <div className="form-check form-switch cursor-pointer">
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
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
