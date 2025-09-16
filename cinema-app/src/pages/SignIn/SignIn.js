// src/pages/SignIn/SignIn.js
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './SignIn.css';

const SignIn = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Clear any error state when component mounts and ensure clean initial state
  useEffect(() => {
    console.log('SignIn component mounted');
    // Force clear any error state
    setError('');
    setSuccessMessage('');
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error and success messages when user starts typing
    if (error) setError('');
    if (successMessage) setSuccessMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setIsSubmitting(false);
      return;
    }

    // Validate password length
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      setIsSubmitting(false);
      return;
    }

    // Validate name
    if (formData.name.trim().length < 2) {
      setError('Name must be at least 2 characters long');
      setIsSubmitting(false);
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      setIsSubmitting(false);
      return;
    }

    try {
      console.log('SignIn: Starting registration process...');
      
      // Map form data to backend SignupRequest DTO
      const userData = {
        name: formData.name,
        email: formData.email.toLowerCase(),
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        contactNo: 'N/A'
      };

      console.log('SignIn: Submitting registration for:', userData.email);
      const result = await register(userData);
      console.log('SignIn: Registration result:', result);
      
      if (result && result.success) {
        setSuccessMessage('Account created successfully! Redirecting...');
        // Navigate to home page after successful registration
        setTimeout(() => {
          navigate('/', { replace: true });
        }, 1000);
      } else {
        setError(result?.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      console.error('SignIn: Registration error:', err);
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`);
    // Handle social login logic here
  };

  return (
    <div className="signin-page">
      <div className="signin-container">
        {/* Header */}
        <header className="signin-header">
          <div className="signin-header-content">
            <div className="signin-logo">
              <h1>GK cinemax</h1>
            </div>
            <div className="signin-nav">
              <Link to="/" className="home-link">Home</Link>
              <div className="signin-profile-avatar">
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
        <div className="signin-main">
          <div className="signin-form-container">
            <h2 className="signin-title">Sign In</h2>
            
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}
            
            {successMessage && (
              <div className="success-message">
                {successMessage}
              </div>
            )}
            
            <form className="signin-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
              </div>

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
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password:</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Password (min 6 characters)"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password:</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
              </div>
              
              <button 
                type="submit" 
                className="signin-submit-btn" 
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating Account...' : 'Sign In'}
              </button>
            </form>

            {/* Social Login Section */}
            <div className="social-login-section">
              <p className="social-login-text">Sign In with</p>
              <div className="social-login-buttons">
                <button 
                  className="social-btn google-btn"
                  onClick={() => handleSocialLogin('Google')}
                  type="button"
                >
                  <img src="/images/Google.jpeg" alt="Google" />
                </button>
                <button 
                  className="social-btn facebook-btn"
                  onClick={() => handleSocialLogin('Facebook')}
                  type="button"
                >
                  <img src="/images/Facebook.png" alt="Facebook" />
                </button>
                <button 
                  className="social-btn twitter-btn"
                  onClick={() => handleSocialLogin('Twitter')}
                  type="button"
                >
                  <img src="/images/Twitter.png" alt="Twitter" />
                </button>
                <button 
                  className="social-btn instagram-btn"
                  onClick={() => handleSocialLogin('Instagram')}
                  type="button"
                >
                  <img src="/images/Insta.png" alt="Instagram" />
                </button>
              </div>
            </div>

            <div className="signin-links">
              <Link to="/login" className="signin-link">Already have an account? Log In</Link>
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

export default SignIn;