// src/components/ProtectedAdminRoute/ProtectedAdminRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';

const ProtectedAdminRoute = ({ children }) => {
  const { admin, loading, isAdminAuthenticated } = useAdmin();

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#1a1a1a'
      }}>
        <div style={{
          color: '#fff',
          fontSize: '1.2rem',
          textAlign: 'center'
        }}>
          Loading...
        </div>
      </div>
    );
  }

  return isAdminAuthenticated() ? children : <Navigate to="/admin-login" />;
};

export default ProtectedAdminRoute;