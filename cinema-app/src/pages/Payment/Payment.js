// src/pages/Payment/Payment.js
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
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
    lastName: '',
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
    'State Bank of India',
    'HDFC Bank',
    'ICICI Bank', 
    'Axis Bank',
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
      validateDiscountCode(value);
    }
  };

  // Validate and calculate discount
  const validateDiscountCode = (code) => {
    if (!code.trim()) {
      setDiscountAmount(0);
      setDiscountMessage('');
      return;
    }

    // Expected format: MovieName-DDMM (e.g., Havoc-2010, Sinners-2010)
    const codePattern = /^([A-Za-z\s]+)-(\d{2})(\d{2})$/;
    const match = code.match(codePattern);

    if (!match) {
      setDiscountAmount(0);
      setDiscountMessage('Invalid discount code format');
      return;
    }

    const [, movieName, day, month] = match;
    const discountPercent = parseInt(month, 10); // Last 2 digits represent discount percentage

    // Check if movie name matches (case insensitive)
    const normalizedMovieName = movieName.toLowerCase().replace(/\s+/g, '');
    const normalizedCurrentMovie = movie.title.toLowerCase().replace(/\s+/g, '').replace(/[^a-z]/g, '');

    // Check if it's a valid movie name match
    const isValidMovie = normalizedCurrentMovie.includes(normalizedMovieName) || 
                        normalizedMovieName.includes(normalizedCurrentMovie.split(':')[0]);

    // Get current date
    const today = new Date();
    const currentDay = String(today.getDate()).padStart(2, '0');
    const currentMonth = String(today.getMonth() + 1).padStart(2, '0');

    // Check if the date matches today's date
    const isValidDate = day === currentDay && month.length === 2;

    if (isValidMovie && isValidDate && discountPercent > 0 && discountPercent <= 50) {
      const discount = Math.round((totalPrice * discountPercent) / 100);
      setDiscountAmount(discount);
      setDiscountMessage(`${discountPercent}% discount applied! You save ₹${discount}`);
    } else if (!isValidMovie) {
      setDiscountAmount(0);
      setDiscountMessage('Invalid movie name in discount code');
    } else if (!isValidDate) {
      setDiscountAmount(0);
      setDiscountMessage('Discount code not valid for today');
    } else {
      setDiscountAmount(0);
      setDiscountMessage('Invalid discount code');
    }
  };

  // Calculate final amount
  const finalAmount = totalPrice - discountAmount;

  // Handle form submission
  const handlePayment = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.bank || !formData.fullName || !formData.lastName || 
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
                <label htmlFor="fullName">Full Name:</label>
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
                <label htmlFor="lastName">Last Name:</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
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
                  placeholder="DiscountCode"discountCode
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