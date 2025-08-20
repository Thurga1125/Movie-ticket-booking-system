// src/components/Layout/Layout.js
import React from 'react';
import Header from '../Header/Header';
import './Layout.css';

const Layout = ({ children, showHeader = true, className = '' }) => {
  return (
    <div className={`layout ${className}`}>
      {showHeader && <Header />}
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>GK Cinemas</h3>
            <p>Experience Cinema Like Never Before</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/schedule">Schedule</a></li>
              <li><a href="/movies">Movies</a></li>
              <li><a href="/about">About</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>📧 info@gkcinemas.com</p>
            <p>📞 (555) 123-4567</p>
            <p>📍 123 Cinema Street, Movie City</p>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="YouTube">📺</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 GK Cinemas. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;