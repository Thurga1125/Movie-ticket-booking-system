// src/pages/UserLogin/UserLogin.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './UserLogin.css';

const UserLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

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
      // Simulate login authentication
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Basic validation (you can implement proper authentication here)
      if (formData.email && formData.password) {
        console.log('User Login Successful:', formData);
        // Store user session (you can use proper authentication)
        localStorage.setItem('userLoggedIn', 'true');
        localStorage.setItem('userEmail', formData.email);
        
        // Redirect to home page
        window.location.href = '/';
      } else {
        setError('Please fill in all fields.');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`);
    // Handle social login logic here
  };

  return (
    <div className="user-login-page">
      <div className="user-login-container">
        {/* Header */}
        <header className="user-login-header">
          <div className="user-login-header-content">
            <div className="user-login-logo">
              <h1>GK cinemax</h1>
            </div>
            <div className="user-login-nav">
              <Link to="/" className="home-link">Home</Link>
              <div className="user-login-profile-avatar">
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
        <div className="user-login-main">
          <div className="user-login-form-container">
            <h2 className="user-login-title">Log In</h2>
            
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}
            
            <form className="user-login-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password:</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
              </div>

              <button 
                type="submit" 
                className="user-login-submit-btn"
                disabled={isLoading}
              >
                {isLoading ? 'Logging In...' : 'Log In'}
              </button>
            </form>

            {/* Social Login Section */}
            <div className="social-login-section">
              <p className="social-login-text">Log In with</p>
              <div className="social-login-buttons">
                <button 
                  className="social-btn google-btn"
                  onClick={() => handleSocialLogin('Google')}
                >
                  <img src="/images/Google.jpeg" alt="Google" />
                </button>
                <button 
                  className="social-btn facebook-btn"
                  onClick={() => handleSocialLogin('Facebook')}
                >
                  <img src="/images/Facebook.png" alt="Facebook" />
                </button>
                <button 
                  className="social-btn twitter-btn"
                  onClick={() => handleSocialLogin('Twitter')}
                >
                  <img src="/images/Twitter.png" alt="Twitter" />
                </button>
                <button 
                  className="social-btn instagram-btn"
                  onClick={() => handleSocialLogin('Instagram')}
                >
                  <img src="/images/Insta.png" alt="Instagram" />
                </button>
              </div>
            </div>

            <div className="user-login-links">
              <Link to="/signin" className="user-login-link">Don't have an account? Sign Up</Link>
              <Link to="/forgot-password" className="user-login-link">Forgot Password?</Link>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="bottom-navigation">
          <Link to="/discounts" className="bottom-nav-btn">Discount</Link>
          <Link to="/schedule" className="bottom-nav-btn">Schedule</Link>
          <Link to="/movies" className="bottom-nav-btn">Now Playing</Link>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;