// src/pages/Discount/Discount.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Discount.css';

const Discount = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [membershipNo, setMembershipNo] = useState('');
  const [message, setMessage] = useState('');

  const handleApply = (e) => {
    e.preventDefault();
    if (!fullName || !email || !membershipNo) {
      setMessage('Please fill all fields to apply the discount.');
      return;
    }

    // Simple mock validation: any non-empty membership gets 20% off
    setMessage('Success! 20% discount applied to your ticket.');
  };

  return (
    <div className="discount-page">
      <div className="discount-hero">
        <div className="discount-topbar">
          <h1 className="discount-title">Discount</h1>
          <Link to="/" className="discount-home-link">Home</Link>
        </div>

        <div className="discount-overlay">
          <p className="discount-intro">
            If you have Membership at GK Cinemax !!!<br />
            You are able to enjoy <strong>20% Discount</strong> per ticket!!!
          </p>

          <form className="discount-form" onSubmit={handleApply}>
            <label className="discount-label">Full Name:</label>
            <input
              type="text"
              className="discount-input"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />

            <label className="discount-label">Email:</label>
            <input
              type="email"
              className="discount-input"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label className="discount-label">Membership No:</label>
            <input
              type="text"
              className="discount-input"
              placeholder="Membership No"
              value={membershipNo}
              onChange={(e) => setMembershipNo(e.target.value)}
            />

            <div className="membership-help">
              <span>To get the Membership Number</span>
              <button type="button" className="membership-link" onClick={() => navigate('/signin')}>Click Here</button>
            </div>

            <button type="submit" className="apply-discount-btn">
              Click Here to apply discount
            </button>
          </form>

          {message && (
            <div className="discount-message" role="status">{message}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Discount;


