// src/pages/Contact/Contact.js
import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    error: false,
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus({
        submitted: false,
        error: true,
        message: 'Please fill in all required fields.'
      });
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus({
        submitted: false,
        error: true,
        message: 'Please enter a valid email address.'
      });
      return;
    }
    
    // Simulate form submission
    setTimeout(() => {
      setFormStatus({
        submitted: true,
        error: false,
        message: 'Thank you for your message! We will get back to you soon.'
      });
      
      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      
      // Clear success message after 5 seconds
      setTimeout(() => {
        setFormStatus({
          submitted: false,
          error: false,
          message: ''
        });
      }, 5000);
    }, 1000);
  };

  return (
    <div className="contact-page">
      {/* Header */}
      <header className="contact-header">
        <div className="contact-container">
          <h1 className="contact-title">Contact Us</h1>
          <p className="contact-subtitle">
            We'd love to hear from you! Reach out with any questions, feedback, or inquiries.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="contact-main">
        <div className="contact-container">
          <div className="contact-content">
            {/* Contact Form */}
            <section className="contact-form-section">
              <h2 className="section-title">Send Us a Message</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                {formStatus.message && (
                  <div className={`form-message ${formStatus.error ? 'error' : 'success'}`}>
                    {formStatus.message}
                  </div>
                )}
                
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Your Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this regarding?"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Your Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message here"
                    required
                  ></textarea>
                </div>
                
                <button type="submit" className="submit-btn">
                  Send Message
                </button>
              </form>
            </section>

            {/* Contact Information */}
            <section className="contact-info-section">
              <div className="info-card">
                <div className="info-header">
                  <div className="info-icon">📍</div>
                  <h3 className="info-title">Our Location</h3>
                </div>
                <div className="info-content">
                  <p>123 Cinema Street</p>
                  <p>Movie City, MC 12345</p>
                  <p>United States</p>
                </div>
              </div>
              
              <div className="info-card">
                <div className="info-header">
                  <div className="info-icon">📞</div>
                  <h3 className="info-title">Call Us</h3>
                </div>
                <div className="info-content">
                  <p>Main: (555) 123-4567</p>
                  <p>Box Office: (555) 123-4568</p>
                  <p>Customer Service: (555) 123-4569</p>
                </div>
              </div>
              
              <div className="info-card">
                <div className="info-header">
                  <div className="info-icon">📧</div>
                  <h3 className="info-title">Email Us</h3>
                </div>
                <div className="info-content">
                  <p>General Inquiries: <a href="mailto:info@gkcinemas.com">info@gkcinemas.com</a></p>
                  <p>Customer Support: <a href="mailto:support@gkcinemas.com">support@gkcinemas.com</a></p>
                  <p>Corporate: <a href="mailto:corporate@gkcinemas.com">corporate@gkcinemas.com</a></p>
                </div>
              </div>
              
              <div className="info-card">
                <div className="info-header">
                  <div className="info-icon">🕒</div>
                  <h3 className="info-title">Opening Hours</h3>
                </div>
                <div className="info-content">
                  <p>Monday - Thursday: 10:00 AM - 10:00 PM</p>
                  <p>Friday - Saturday: 10:00 AM - 12:00 AM</p>
                  <p>Sunday: 11:00 AM - 10:00 PM</p>
                </div>
              </div>
              
              <div className="info-card">
                <div className="info-header">
                  <div className="info-icon">🌐</div>
                  <h3 className="info-title">Connect With Us</h3>
                </div>
                <div className="info-content">
                  <p>Follow us on social media for the latest updates, promotions, and movie news!</p>
                  <div className="social-links">
                    <a href="#" className="social-link" aria-label="Facebook">📘</a>
                    <a href="#" className="social-link" aria-label="Twitter">🐦</a>
                    <a href="#" className="social-link" aria-label="Instagram">📷</a>
                    <a href="#" className="social-link" aria-label="YouTube">📺</a>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Map Section */}
          <section className="map-section">
            <h2 className="section-title">Find Us</h2>
            <div className="map-container">
              <div className="map-placeholder">
                [Interactive Map Would Be Displayed Here]
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="faq-section">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <div className="faq-list">
              <div className="faq-item">
                <div className="faq-question">
                  How can I purchase tickets online?
                </div>
                <div className="faq-answer">
                  <p>You can purchase tickets through our website or mobile app. Simply select your movie, showtime, and seats, then proceed to checkout. You'll receive an email confirmation with your ticket details.</p>
                </div>
              </div>
              
              <div className="faq-item">
                <div className="faq-question">
                  What is your refund policy?
                </div>
                <div className="faq-answer">
                  <p>Tickets can be refunded or exchanged up to 2 hours before the showtime. After that, tickets are non-refundable. For special circumstances, please contact our customer service team.</p>
                </div>
              </div>
              
              <div className="faq-item">
                <div className="faq-question">
                  Do you offer discounts for students or seniors?
                </div>
                <div className="faq-answer">
                  <p>Yes, we offer discounted rates for students, seniors, military personnel, and children under 12. Valid ID may be required at the time of ticket collection.</p>
                </div>
              </div>
              
              <div className="faq-item">
                <div className="faq-question">
                  Can I bring outside food and drinks?
                </div>
                <div className="faq-answer">
                  <p>Outside food and drinks are not permitted in our theaters. We offer a variety of concessions including popcorn, snacks, and beverages for purchase.</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Contact;