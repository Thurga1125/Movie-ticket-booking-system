// src/utils/adminAuth.js
// Utility functions for admin authentication and authorization
// Updated to work with Spring Boot backend

import { authAPI } from '../services/apiService';

/**
 * Check if the current user is an authenticated admin
 * @returns {boolean} True if user is authenticated as admin, false otherwise
 */
export const isAdminAuthenticated = () => {
  try {
    const token = localStorage.getItem('adminToken');
    const adminUser = localStorage.getItem('adminUser');
    
    if (!token || !adminUser) {
      return false;
    }
    
    // Parse admin user data
    const admin = JSON.parse(adminUser);
    
    // Check if admin data exists and token is valid format
    if (admin && admin.role === 'ADMIN' && token) {
      return true;
    }
    
    return false;
  } catch (error) {
    console.error('Error checking admin authentication:', error);
    return false;
  }
};

/**
 * Verify admin authentication with Spring Boot backend
 * @returns {Promise<boolean>} True if admin is authenticated with backend
 */
export const verifyAdminAuthentication = async () => {
  try {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      return false;
    }
    
    // Verify with Spring Boot backend
    await authAPI.verifyAdminToken();
    return true;
  } catch (error) {
    console.error('Admin token verification failed:', error);
    // Clear invalid token
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    return false;
  }
};

/**
 * Get the current admin user data
 * @returns {Object|null} Admin user object or null if not authenticated
 */
export const getAdminUser = () => {
  try {
    if (!isAdminAuthenticated()) {
      return null;
    }
    
    const adminUser = localStorage.getItem('adminUser');
    return JSON.parse(adminUser);
  } catch (error) {
    console.error('Error getting admin user data:', error);
    return null;
  }
};

/**
 * Check if admin edit mode should be shown based on URL parameters
 * @param {URLSearchParams} searchParams - URL search parameters
 * @returns {boolean} True if admin edit mode should be shown
 */
export const shouldShowAdminEdit = (searchParams) => {
  const adminParam = searchParams.get('admin');
  return adminParam === 'true' && isAdminAuthenticated();
};
