// src/pages/AdminLogin/AdminLogin.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AdminLogin.css';
import { useAdmin } from '../../context/AdminContext';
import AdminDebug from '../../components/AdminDebug/AdminDebug';

const AdminLogin = () => {
  const { admin, adminLogin, adminLogout, isAdminAuthenticated } = useAdmin();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    nicNumber: ''
  });

  const validateNIC = (nic) => {
    const nicRegex = /^[0-9]{9}[VvXx]$|^[0-9]{12}$/;
    return nicRegex.test(nic);
  };
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Admin authentication is now handled by AdminContext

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
      if (!validateNIC(formData.nicNumber)) {
        throw new Error('Invalid NIC number format. Please use format: 123456789V or 12 digits');
      }

      // Use admin context for authentication
      const result = await adminLogin(formData.username, formData.password, formData.nicNumber);
      
      if (result.success) {
        // Navigate to admin dashboard
        navigate('/admin');
        
        // Clear any previous errors
        setError('');
      } else {
        setError(result.message || 'Login failed. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    // Use admin context logout
    adminLogout();
    
    // Reset form state
    setFormData({ username: '', password: '', nicNumber: '' });
    setError('');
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
          <h2 className="admin-login-title">
            {isAdminAuthenticated() ? 'Admin Dashboard' : 'Admin Login'}
          </h2>
          
          {isAdminAuthenticated() && (
            <div className="admin-login-form">
              <div className="success-message">
                Welcome back, {admin?.firstName || 'Admin'}! You are successfully logged in.
              </div>
            </div>
          )}
          
          {!isAdminAuthenticated() && (
            <form onSubmit={handleSubmit} className="admin-login-form">
              <div className="admin-input-section">
                {error && (
                  <div className="error-message">
                    {error}
                  </div>
                )}

                <div className="admin-input-group">
                  <label>Username:</label>
                  <input
                    type="text"
                    name="username"
                    placeholder="Enter your username"
                    value={formData.username}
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
                  <label>NIC Number:</label>
                  <input
                    type="text"
                    name="nicNumber"
                    placeholder="Format: 123456789V or 12 digits"
                    value={formData.nicNumber}
                    onChange={handleChange}
                    pattern="^[0-9]{9}[VvXx]$|^[0-9]{12}$"
                    title="Please enter a valid NIC number (Format: 123456789V or 12 digits)"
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
          )}

          {/* Admin Action Buttons - Show different states based on login status */}
          <div className="admin-action-buttons">
            <h3 className="admin-actions-title">Quick Actions</h3>
            {!isAdminAuthenticated() ? (
              <>
                <p className="admin-actions-subtitle">Login first to access admin features</p>
                <div className="admin-buttons-container">
                  <button 
                    className="admin-action-button disabled"
                    disabled
                    title="Login first to access this feature"
                  >
                    Edit Discount
                  </button>
                  <button 
                    className="admin-action-button disabled"
                    disabled
                    title="Login first to access this feature"
                  >
                    Edit Schedule
                  </button>
                  <button 
                    className="admin-action-button disabled"
                    disabled
                    title="Login first to access this feature"
                  >
                    Edit Movies
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="admin-actions-subtitle success">Login successful! Access admin features:</p>
                <div className="admin-buttons-container">
                  <Link to="/admin/edit-discount" className="admin-action-button active">
                    Edit Discount
                  </Link>
                  <Link to="/admin/edit-schedule" className="admin-action-button active">
                    Edit Schedule
                  </Link>
                  <Link to="/admin/edit-movies" className="admin-action-button active">
                    Edit Movies
                  </Link>
                </div>
                <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                  <button 
                    onClick={handleLogout}
                    className="admin-submit-btn"
                    style={{ 
                      background: 'linear-gradient(135deg, #dc3545, #c82333)',
                      maxWidth: '200px'
                    }}
                  >
                    Logout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
      
      {/* Debug Component - Remove in production */}
      <AdminDebug />
    </div>
  );
};

export default AdminLogin;