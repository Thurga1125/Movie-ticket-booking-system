// src/components/Header/Header.js
// This component renders the main navigation header for the cinema application
// It includes the logo, navigation menu, authentication buttons, and mobile menu toggle

import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Header.css';

const Header = () => {
  // State to control mobile menu visibility
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Hook to get current location for active link highlighting
  const location = useLocation();
  
  // Get authentication context (user info, login status, logout function)
  const { user, isAuthenticated, logout } = useAuth();

  // Function to toggle mobile menu open/close state
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Function to check if a navigation link is currently active
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo - Links to home page */}
        <Link to="/" className="logo">
          GK Cinemas
        </Link>
        
        {/* Main Navigation Menu */}
        <nav className={`nav-menu ${isMobileMenuOpen ? 'nav-menu-open' : ''}`}>
          {/* Home Link */}
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </Link>
          
          {/* Schedule Link */}
          <Link 
            to="/schedule" 
            className={`nav-link ${isActive('/schedule') ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Schedule
          </Link>
          
          {/* Movies Link */}
          <Link 
            to="/movies" 
            className={`nav-link ${isActive('/movies') ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Movies
          </Link>
          
          {/* About Link */}
          <Link 
            to="/about" 
            className={`nav-link ${isActive('/about') ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            About
          </Link>
          
          {/* Contact Link */}
          <Link 
            to="/contact" 
            className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Contact
          </Link>
        </nav>

        {/* Authentication Section - Shows different buttons based on login status */}
        <div className="auth-buttons">
          {isAuthenticated() ? (
            // User is logged in - Show welcome message and logout button
            <>
              <span className="user-welcome">Welcome, {user?.firstName || 'User'}!</span>
              <button onClick={logout} className="btn btn-secondary">
                Logout
              </button>
              <Link to="/admin-login" className="btn btn-primary">
                Admin
              </Link>
            </>
          ) : (
            // User is not logged in - Show login and signup buttons
            <>
              <Link to="/login" className="btn btn-secondary">
                Log In
              </Link>
              <Link to="/signin" className="btn btn-primary">
                Sign Up
              </Link>
              <Link to="/admin-login" className="btn btn-primary">
                Admin
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle Button - Only visible on mobile devices */}
        <button 
          className="mobile-menu-toggle"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          {/* Hamburger menu icon - Three horizontal lines */}
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
};

export default Header;