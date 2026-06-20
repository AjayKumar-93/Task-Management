import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AddTask from './pages/AddTask';
import Login from './pages/Login';
import Register from './pages/Register';
import authService from './services/authService';
import './App.css';

function App() {
  // Authentication State
  const [user, setUser] = useState(() => authService.getCurrentUser());

  // Initialize dark mode state based on localStorage or system preferences
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Apply dark mode theme class to document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
  };

  // Protected Route Wrapper Component
  const ProtectedRoute = ({ children }) => {
    return user ? children : <Navigate to="/login" replace />;
  };

  // Auth Redirect Wrapper Component (redirect to Dashboard if logged in)
  const AuthRoute = ({ children }) => {
    return !user ? children : <Navigate to="/" replace />;
  };

  return (
    <Router>
      <div className="app-wrapper transition-theme">
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} user={user} handleLogout={handleLogout} />
        
        <main className="main-content py-4">
          <Routes>
            {/* Protected Routes */}
            <Route path="/" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/add-task" element={
              <ProtectedRoute>
                <AddTask />
              </ProtectedRoute>
            } />
            
            {/* Authentication Routes */}
            <Route path="/login" element={
              <AuthRoute>
                <Login setUser={setUser} />
              </AuthRoute>
            } />
            <Route path="/register" element={
              <AuthRoute>
                <Register setUser={setUser} />
              </AuthRoute>
            } />

            {/* Catch-all route redirecting back to Dashboard */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="footer mt-auto py-3 text-center border-top">
          <div className="container">
            <span className="fs-7 text-muted">
              &copy; {new Date().getFullYear()} Task Management. All rights reserved.
            </span>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
