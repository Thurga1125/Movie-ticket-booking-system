// src/pages/AdminLogin/AdminLogin.js
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AdminLogin.css';

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    userName: '',
    password: '',
    nicNo: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Simulate admin authentication
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Basic validation (you can implement proper authentication here)
      if (formData.userName === 'admin' && formData.password === 'admin123') {
        console.log('Admin Login Successful:', formData);
        // Store admin session (you can use proper authentication)
        localStorage.setItem('adminLoggedIn', 'true');
        localStorage.setItem('adminUser', JSON.stringify(formData));
        
        // Redirect to admin dashboard or stay on this page
        alert('Login Successful!');
      } else {
        setError('Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      {/* Header */}
      <header className="admin-header">
        <div className="admin-header-container">
          <h1 className="admin-logo">GK Cinemax</h1>
          <div className="admin-header-right">
            <Link to="/" className="admin-home-nav">Home</Link>
            <div className="admin-avatar">
              <img
                src="/images/profile.webp"
                alt="Profile"
                onError={(e) => {
                  e.target.src = '/images/placeholder-profile.jpg';
                }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="admin-main">
        <div className="admin-form-container">
          <h2 className="admin-login-title">Admin Login</h2>
          <form onSubmit={handleSubmit} className="admin-login-form">
            <div className="admin-input-section">
              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              <div className="admin-input-group">
                <label>User Name:</label>
                <input
                  type="text"
                  name="userName"
                  placeholder="Enter your username"
                  value={formData.userName}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
              </div>

              <div className="admin-input-group">
                <label>Password:</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
              </div>

              <div className="admin-input-group">
                <label>NIC No:</label>
                <input
                  type="text"
                  name="nicNo"
                  placeholder="Enter your NIC number"
                  value={formData.nicNo}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
              </div>

              <button 
                type="submit" 
                className="admin-submit-btn"
                disabled={isLoading}
              >
                {isLoading ? 'Logging In...' : 'Login'}
              </button>
            </div>
          </form>

          {/* Admin Action Buttons */}
          <div className="admin-action-buttons">
            <h3 className="admin-actions-title">Quick Actions</h3>
            <div className="admin-buttons-container">
              <Link to="/admin/edit-discount" className="admin-action-button">
                Edit Discount
              </Link>
              <Link to="/admin/edit-schedule" className="admin-action-button">
                Edit Schedule
              </Link>
              <Link to="/admin/edit-movies" className="admin-action-button">
                Edit Movies
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLogin;