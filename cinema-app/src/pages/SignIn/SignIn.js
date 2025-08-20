// src/pages/SignIn/SignIn.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './SignIn.css';

const SignIn = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    nameWithInitials: '',
    address: '',
    contactNo: '',
    email: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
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
                <img src="/images/profile.webp" alt="Profile" />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="signin-main">
          <div className="signin-form-container">
            <form className="signin-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="fullName">Full Name:</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="nameWithInitials">Name With Initials:</label>
                <input
                  type="text"
                  id="nameWithInitials"
                  name="nameWithInitials"
                  placeholder="Name With Initials"
                  value={formData.nameWithInitials}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Address:</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  placeholder="Address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contactNo">Contact No:</label>
                <input
                  type="tel"
                  id="contactNo"
                  name="contactNo"
                  placeholder="Contact No"
                  value={formData.contactNo}
                  onChange={handleChange}
                  required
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
                />
              </div>
            </form>

            {/* Social Login Section */}
            <div className="social-login-section">
              <p className="social-login-text">Sign In with</p>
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

            {/* Submit Button */}
            <button type="submit" className="signin-submit-btn" onClick={handleSubmit}>
              Sign In
            </button>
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