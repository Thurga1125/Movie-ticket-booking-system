// src/context/AuthContext.js
// This file provides authentication context for the entire application
// It manages user login state, tokens, and authentication functions
// Updated to work with Spring Boot backend

import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/apiService';

// Create a React context for authentication
const AuthContext = createContext();

// Custom hook to use the authentication context
// This hook must be used within an AuthProvider component
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Main authentication provider component
// This component wraps the app and provides authentication state to all child components
export const AuthProvider = ({ children }) => {
  // State to store current user information
  const [user, setUser] = useState(null);
  
  // State to track loading status during authentication checks
  const [loading, setLoading] = useState(true);
  
  // State to store JWT token (retrieved from localStorage on app load)
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Effect hook to check authentication status when the app loads
  // This runs once when the component mounts to verify if the user is still logged in
  useEffect(() => {
    const checkAuth = async () => {
      // Get stored authentication data from localStorage
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      
      // If both token and user data exist, verify them with the Spring Boot backend
      if (storedToken && storedUser) {
        try {
          // Use API service to verify token validity
          const response = await authAPI.verifyToken();
          
          // Token is valid, restore user session
          const userData = JSON.parse(storedUser);
          setUser(userData);
          setToken(storedToken);
        } catch (error) {
          // Token is invalid, expired, or network error occurred
          console.error('Auth check failed:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setUser(null);
          setToken(null);
        }
      }
      // Mark authentication check as complete
      setLoading(false);
    };

    // Execute authentication check
    checkAuth();
  }, []); // Empty dependency array means this effect runs only once on mount

  // Function to handle user login
  // Makes API call to Spring Boot backend with email and password
  const login = async (email, password) => {
    try {
      console.log('AuthContext: Starting login for:', email);
      
      // Use API service to make login request
      const response = await authAPI.login(email, password);
      const data = response.data;
      
      console.log('AuthContext: Login response:', data);

      // Login successful - update state and store in localStorage
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      console.log('AuthContext: Login successful, user stored');
      return { success: true };
    } catch (error) {
      console.error('AuthContext: Login error:', error);
      // Login failed - return error message from backend
      return { success: false, message: error.message || 'Login failed. Please try again.' };
    }
  };

  // Function to handle user registration
  // Makes API call to Spring Boot backend with user registration data
  const register = async (userData) => {
    try {
      console.log('AuthContext: Starting registration for:', userData.email);
      
      // Use API service to make registration request
      const response = await authAPI.register(userData);
      const data = response.data;
      
      console.log('AuthContext: Registration response:', data);
      
      // Check if registration was successful but doesn't return user data
      // If so, automatically log in the user
      if (data.success && !data.user) {
        console.log('AuthContext: Registration successful, attempting auto-login');
        // Auto-login after successful registration
        const loginResult = await login(userData.email, userData.password);
        console.log('AuthContext: Auto-login result:', loginResult);
        return loginResult;
      }
      
      // If registration returns user data directly
      if (data.user && data.token) {
        console.log('AuthContext: Registration returned user data directly');
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      
      return { success: true };
    } catch (error) {
      console.error('AuthContext: Registration error:', error);
      // Registration failed - return error message from backend
      return { success: false, message: error.message || 'Registration failed. Please try again.' };
    }
  };

  // Function to handle user logout
  // Clears all authentication data from state and localStorage
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  // Function to check if user is currently authenticated
  // Returns true if both user data and token exist
  const isAuthenticated = () => {
    return !!user && !!token;
  };

  // Object containing all authentication values and functions
  // This is what gets provided to child components through the context
  const value = {
    user,           // Current user data
    token,          // JWT token
    loading,        // Loading state
    login,          // Login function
    register,       // Registration function
    logout,         // Logout function
    isAuthenticated // Authentication check function
  };

  // Return the context provider with all authentication values and functions
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
