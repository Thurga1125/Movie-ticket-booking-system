// src/pages/Payment/Payment.js
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { discountAPI } from '../../services/apiService';
import './Payment.css';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get booking details from location state
  const { movie, showtime, seats, totalPrice, date } = location.state || {};
  
  // Form state
  const [formData, setFormData] = useState({
    bank: '',
    fullName: '',
    accountNo: '',
    email: '',
    discountCode: '',
    contactNo: ''
  });
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [discountMessage, setDiscountMessage] = useState('');

  // Banks list for dropdown
  const banks = [
    'Peoples Bank',
    'BOC',
    'HNB', 
    'Commercial Bank',
    'Punjab National Bank',
    'Bank of Baroda',
    'Canara Bank',
    'Union Bank of India',
    'IDBI Bank',
    'Indian Bank'
  ];

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Check discount code when it changes
    if (name === 'discountCode') {
      // Use debouncing for better UX - validate after a short delay
      clearTimeout(window.discountTimeout);
      window.discountTimeout = setTimeout(() => {
        validateDiscountCode(value);
      }, 500);
    }
  };

  // Validate and calculate discount
  const validateDiscountCode = async (code) => {
    if (!code.trim()) {
      setDiscountAmount(0);
      setDiscountMessage('');
      return;
    }
    
    try {
      const response = await discountAPI.applyDiscount(code);
      const discount = response.data;
      
      // Calculate discount amount based on backend discount data
      const discountAmountValue = discount.calculateDiscountAmount ? 
        discount.calculateDiscountAmount(totalPrice) : 
        calculateDiscountAmount(discount, totalPrice);
      
      setDiscountAmount(discountAmountValue);
      setDiscountMessage(
        `${discount.discountType === 'PERCENTAGE' ? discount.discountValue + '%' : '₹' + discount.discountValue} discount applied! You save ₹${discountAmountValue}`
      );
    } catch (error) {
      console.error('Discount validation error:', error);
      setDiscountAmount(0);
      setDiscountMessage(error.message || 'Invalid discount code');
    }
  };
  
  // Helper function to calculate discount amount
  const calculateDiscountAmount = (discount, totalAmount) => {
    if (!discount.isActive) return 0;
    
    // Check minimum purchase amount
    if (discount.minAmount && totalAmount < discount.minAmount) {
      return 0;
    }
    
    let discountAmount;
    if (discount.discountType === 'PERCENTAGE') {
      discountAmount = (totalAmount * discount.discountValue) / 100;
      // Apply maximum discount limit if specified
      if (discount.maxDiscount && discountAmount > discount.maxDiscount) {
        discountAmount = discount.maxDiscount;
      }
    } else {
      discountAmount = discount.discountValue;
    }
    
    // Ensure discount doesn't exceed total amount
    return Math.min(Math.round(discountAmount), totalAmount);
  };

  // Calculate final amount
  const finalAmount = totalPrice - discountAmount;

  // Handle form submission
  const handlePayment = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.bank || !formData.fullName || 
        !formData.accountNo || !formData.email || !formData.contactNo) {
      alert('Please fill in all required fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address');
      return;
    }

    // Phone validation (basic)
    if (formData.contactNo.length < 10) {
      alert('Please enter a valid contact number');
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Navigate to ticket page with all booking details
      navigate('/ticket', {
        state: {
          movie,
          showtime,
          seats,
          totalPrice,
          date,
          paymentDetails: formData
        }
      });
    } catch (error) {
      alert('Payment failed. Please try again.');
      setIsProcessing(false);
    }
  };

  // If no booking details, redirect to booking page
  if (!movie) {
    return (
      <div className="payment-error">
        <div className="container">
          <h2>No booking details found</h2>
          <p>Please complete your booking first.</p>
          <Link to="/booking" className="btn-primary">Go to Booking</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <div className="payment-container">
        <div className="payment-header">
          <Link to={`/booking/${movie.id}`} className="back-btn">
            <span className="back-icon">←</span>
          </Link>
          <h1 className="payment-title">Payment</h1>
        </div>

        <div className="payment-content">
          <div className="movie-poster-section">
            <img 
              src={movie.image} 
              alt={movie.title} 
              className="payment-movie-poster"
              onError={(e) => {
                e.target.src = '/images/placeholder-movie.jpg';
              }}
            />
          </div>

          <div className="payment-form-section">
            <form onSubmit={handlePayment} className="payment-form">
              <div className="form-group">
                <label htmlFor="bank">Select your Bank:</label>
                <select
                  id="bank"
                  name="bank"
                  value={formData.bank}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Banks</option>
                  {banks.map(bank => (
                    <option key={bank} value={bank}>{bank}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="fullName">Name:</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="accountNo">Account No:</label>
                <input
                  type="text"
                  id="accountNo"
                  name="accountNo"
                  placeholder="Account No"
                  value={formData.accountNo}
                  onChange={handleInputChange}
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
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="discountCode">Discount code:</label>
                <input
                  type="text"
                  id="discountCode"
                  name="discountCode"
                  placeholder="DiscountCode"
                  value={formData.discountCode}
                  onChange={handleInputChange}
                />
                {discountMessage && (
                  <div className={`discount-message ${discountAmount > 0 ? 'success' : 'error'}`}>
                    {discountMessage}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contactNo">Contact No:</label>
                <input
                  type="tel"
                  id="contactNo"
                  name="contactNo"
                  placeholder="Contact No"
                  value={formData.contactNo}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="amount-section">
                <div className="amount-breakdown">
                  <div className="amount-row">
                    <label>Subtotal:</label>
                    <span>Rs.{totalPrice}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="amount-row discount-row">
                      <label>Discount:</label>
                      <span>-Rs.{discountAmount}</span>
                    </div>
                  )}
                  <div className="amount-row total-row">
                    <label>Total Amount:</label>
                    <span className="amount">Rs.{finalAmount}</span>
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                className="confirm-pay-btn"
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : 'Confirm & Pay'}
              </button>
            </form>
          </div>
        </div>

        <div className="payment-footer">
          <div className="footer-message">
            Pay and enjoy your movie !!!
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;