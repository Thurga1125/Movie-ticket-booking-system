// src/pages/AdminDashboard/AdminDashboard.js
import React, { useEffect } from 'react';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';
import axios from 'axios';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if admin token exists
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin-login');
      return;
    }

    // Set axios authorization header
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    // Verify token validity
    const verifyToken = () => {
      try {
        const adminUser = localStorage.getItem('adminUser');
        if (adminUser) {
          const admin = JSON.parse(adminUser);
          if (admin.role !== 'ADMIN') {
            throw new Error('Invalid admin user');
          }
        } else {
          throw new Error('No admin user data');
        }
      } catch (error) {
        // If token is invalid, clear storage and redirect to login
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        delete axios.defaults.headers.common['Authorization'];
        navigate('/admin-login');
      }
    };

    verifyToken();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      if (token && !token.startsWith('mock-admin-token-')) {
        // Only call logout endpoint for real backend authentication
        await axios.post('/api/auth/admin/logout');
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear local storage and axios header
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
      delete axios.defaults.headers.common['Authorization'];
      navigate('/admin-login');
    }
  };

  return (
    <div className="admin-dashboard">
      <nav className="admin-nav">
        <div className="nav-links">
          <Link 
            to="/admin/edit-movies" 
            className={`nav-link ${location.pathname === '/admin/edit-movies' ? 'active' : ''}`}
          >
            Movies
          </Link>
          <Link 
            to="/admin/edit-discount" 
            className={`nav-link ${location.pathname === '/admin/edit-discount' ? 'active' : ''}`}
          >
            Discounts
          </Link>
        </div>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </nav>
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminDashboard;