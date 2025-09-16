// src/context/AdminContext.js
// Admin authentication context for managing admin login state and functions
// This provides admin-specific authentication separate from user authentication

import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/apiService';

// Create a React context for admin authentication
const AdminContext = createContext();

// Custom hook to use the admin authentication context
export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

// Admin authentication provider component
export const AdminProvider = ({ children }) => {
  // State to store current admin information
  const [admin, setAdmin] = useState(null);
  
  // State to track loading status during authentication checks
  const [loading, setLoading] = useState(true);
  
  // State to store JWT token for admin (retrieved from localStorage)
  const [adminToken, setAdminToken] = useState(localStorage.getItem('adminToken'));

  // Effect hook to check admin authentication status when the app loads
  useEffect(() => {
    const checkAdminAuth = async () => {
      // Get stored admin authentication data from localStorage
      const storedToken = localStorage.getItem('adminToken');
      const storedAdmin = localStorage.getItem('adminUser');
      
      // If both token and admin data exist, verify them with the backend
      if (storedToken && storedAdmin) {
        try {
          // Use API service to verify admin token validity
          const response = await authAPI.verifyAdminToken();
          
          // Token is valid, restore admin session
          const adminData = JSON.parse(storedAdmin);
          setAdmin(adminData);
          setAdminToken(storedToken);
        } catch (error) {
          // Token is invalid, expired, or network error occurred
          console.error('Admin auth check failed:', error);
          localStorage.removeItem('adminToken');
          localStorage.removeItem('adminUser');
          setAdmin(null);
          setAdminToken(null);
        }
      }
      // Mark authentication check as complete
      setLoading(false);
    };

    // Execute admin authentication check
    checkAdminAuth();
  }, []); // Empty dependency array means this effect runs only once on mount

  // Function to handle admin login
  const adminLogin = async (username, password, nicNumber) => {
    try {
      // Use API service to make admin login request
      const response = await authAPI.adminLogin(username, password, nicNumber);
      const data = response.data;

      // Login successful - update state and store in localStorage
      setAdmin(data.user);
      setAdminToken(data.token);
      localStorage.setItem('adminToken', data.token);
      localStorage.setItem('adminUser', JSON.stringify(data.user));
      return { success: true };
    } catch (error) {
      // Login failed - return error message from backend
      return { success: false, message: error.message || 'Admin login failed. Please try again.' };
    }
  };

  // Function to handle admin logout
  const adminLogout = () => {
    setAdmin(null);
    setAdminToken(null);
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
  };

  // Function to check if admin is currently authenticated
  const isAdminAuthenticated = () => {
    return !!admin && !!adminToken;
  };

  // Object containing all admin authentication values and functions
  const value = {
    admin,              // Current admin data
    adminToken,         // JWT token for admin
    loading,            // Loading state
    adminLogin,         // Admin login function
    adminLogout,        // Admin logout function
    isAdminAuthenticated // Admin authentication check function
  };

  // Return the context provider with all admin authentication values and functions
  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};
