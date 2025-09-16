// src/components/ProtectedRoute/ProtectedRoute.js
// This component protects routes that require authentication
// It checks if the user is logged in and redirects to login if not

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  // Get authentication status and loading state from context
  const { isAuthenticated, loading } = useAuth();
  
  // Get current location to redirect back after login
  const location = useLocation();

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  // If user is not authenticated, redirect to user login page
  // Pass the current location so user can be redirected back after login
  if (!isAuthenticated()) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If user is authenticated, render the protected content
  return children;
};

export default ProtectedRoute;
