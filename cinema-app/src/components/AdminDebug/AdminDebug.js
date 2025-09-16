// src/components/AdminDebug/AdminDebug.js
// Debug component to test admin authentication
import React, { useState } from 'react';
import { authAPI } from '../../services/apiService';

const AdminDebug = () => {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const testLogin = async () => {
    setLoading(true);
    setResult('Testing login...');
    
    try {
      const response = await authAPI.adminLogin('Admin1', '123', '123456789V');
      setResult(JSON.stringify(response.data, null, 2));
      
      // Store the auth data like the real login would
      localStorage.setItem('adminToken', response.data.token);
      localStorage.setItem('adminUser', JSON.stringify(response.data.user));
      
    } catch (error) {
      setResult('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const checkAuth = () => {
    const token = localStorage.getItem('adminToken');
    const user = localStorage.getItem('adminUser');
    
    setResult(`Token exists: ${!!token}\nUser data: ${user || 'None'}`);
  };

  const clearAuth = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    setResult('Auth data cleared');
  };

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#f0f0f0', 
      margin: '20px',
      borderRadius: '8px',
      fontFamily: 'monospace'
    }}>
      <h3>Admin Authentication Debug</h3>
      
      <div style={{ marginBottom: '10px' }}>
        <button onClick={testLogin} disabled={loading} style={{ marginRight: '10px' }}>
          {loading ? 'Testing...' : 'Test Admin Login'}
        </button>
        <button onClick={checkAuth} style={{ marginRight: '10px' }}>
          Check Auth Status
        </button>
        <button onClick={clearAuth}>
          Clear Auth Data
        </button>
      </div>
      
      <div style={{ 
        backgroundColor: '#333', 
        color: '#fff', 
        padding: '10px', 
        borderRadius: '4px',
        whiteSpace: 'pre-wrap',
        minHeight: '100px'
      }}>
        {result || 'Click a button to test...'}
      </div>
      
      <div style={{ marginTop: '10px', fontSize: '12px' }}>
        <strong>Credentials:</strong> Username: Admin1, Password: 123, NIC: 123456789V
      </div>
    </div>
  );
};

export default AdminDebug;
