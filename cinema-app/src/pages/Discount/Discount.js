// src/pages/Discount/Discount.js
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { shouldShowAdminEdit } from '../../utils/adminAuth';
import { discountAPI } from '../../services/apiService';
import './Discount.css';

const Discount = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const isAdminMode = shouldShowAdminEdit(searchParams);
  
  // User form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [membershipNo, setMembershipNo] = useState('');
  const [message, setMessage] = useState('');
  
  // Admin states
  const [showAdminForm, setShowAdminForm] = useState(false);
  const [editingDiscount, setEditingDiscount] = useState(null);
  const [discounts, setDiscounts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Password verification modal states
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [selectedDiscount, setSelectedDiscount] = useState(null);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [discountCodeResult, setDiscountCodeResult] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  
  const [adminFormData, setAdminFormData] = useState({
    title: '',
    description: '',
    code: '',
    discountType: 'percentage',
    discountValue: 0,
    minimumPurchase: 0,
    maxDiscount: 0,
    validFrom: '',
    validUntil: '',
    maxUses: 0,
    isActive: true
    });
  
  // Fetch discounts on component mount
  useEffect(() => {
    fetchDiscounts();
  }, []);
  
  const fetchDiscounts = async () => {
    try {
      setLoading(true);
      let response;
      if (isAdminMode) {
        response = await discountAPI.getAllDiscounts();
      } else {
        response = await discountAPI.getActiveDiscounts();
      }
      
      // Map backend fields to frontend format
      const mappedDiscounts = response.data.map(discount => ({
        id: discount.id,
        title: discount.description, // Use description as title
        description: discount.description,
        code: discount.discountCode,
        discountType: discount.discountType?.toLowerCase() || 'percentage',
        discountValue: discount.discountValue,
        minimumPurchase: discount.minAmount || 0,
        maxDiscount: discount.maxDiscount || 0,
        validFrom: discount.validFrom?.split('T')[0] || '',
        validUntil: discount.validUntil?.split('T')[0] || '',
        maxUses: discount.usageLimit || 0,
        currentUses: discount.usedCount || 0,
        isActive: discount.isActive
      }));
      
      setDiscounts(mappedDiscounts);
    } catch (error) {
      console.error('Error fetching discounts:', error);
      setMessage('Error loading discounts');
    } finally {
      setLoading(false);
    }
  };
  
  // Handle discount click (non-admin mode)
  const handleDiscountClick = (discount) => {
    if (isAdminMode) return; // Admin mode uses edit buttons
    
    setSelectedDiscount(discount);
    setPassword('');
    setPasswordError('');
    setShowPasswordModal(true);
  };
  
  // Handle password verification
  const handlePasswordVerification = async (e) => {
    e.preventDefault();
    if (!password.trim()) {
      setPasswordError('Please enter a password');
      return;
    }
    
    try {
      const response = await discountAPI.verifyPassword(selectedDiscount.id, password);
      
      // Success - show the discount code
      setDiscountCodeResult(response.data.discountCode);
      setShowPasswordModal(false);
      setShowSuccessModal(true);
      setPassword('');
      setPasswordError('');
    } catch (error) {
      console.error('Password verification failed:', error);
      setPasswordError(error.message || 'Incorrect password');
    }
  };
  
  const handleApply = (e) => {
    e.preventDefault();
    if (!fullName || !email || !membershipNo) {
      setMessage('Please fill all fields to apply the discount.');
      return;
    }

    // Simple mock validation: any non-empty membership gets 20% off
    setMessage('Success! 20% discount applied to your ticket.');
  };

  // Admin functions
  const handleAdminFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setAdminFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleEditDiscount = (discount) => {
    setEditingDiscount(discount);
    setAdminFormData({
      title: discount.title,
      description: discount.description,
      code: discount.code,
      discountType: discount.discountType,
      discountValue: discount.discountValue,
      minimumPurchase: discount.minimumPurchase,
      maxDiscount: discount.maxDiscount,
      validFrom: discount.validFrom,
      validUntil: discount.validUntil,
      maxUses: discount.maxUses,
      isActive: discount.isActive
    });
    setShowAdminForm(true);
  };

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    if (editingDiscount) {
      // Update existing discount
      setDiscounts(prev => prev.map(d => 
        d.id === editingDiscount.id 
          ? { ...d, ...adminFormData }
          : d
      ));
      setMessage('Discount updated successfully!');
    } else {
      // Create new discount
      const newDiscount = {
        id: discounts.length + 1,
        ...adminFormData,
        currentUses: 0
      };
      setDiscounts(prev => [...prev, newDiscount]);
      setMessage('New discount created successfully!');
    }
    
    // Reset form
    setShowAdminForm(false);
    setEditingDiscount(null);
    setAdminFormData({
      title: '',
      description: '',
      code: '',
      discountType: 'percentage',
      discountValue: 0,
      minimumPurchase: 0,
      maxDiscount: 0,
      validFrom: '',
      validUntil: '',
      maxUses: 0,
      isActive: true
    });
  };

  const handleDeleteDiscount = (id) => {
    if (window.confirm('Are you sure you want to delete this discount?')) {
      setDiscounts(prev => prev.filter(d => d.id !== id));
      setMessage('Discount deleted successfully!');
    }
  };

  const handleToggleActive = (id) => {
    setDiscounts(prev => prev.map(d => 
      d.id === id ? { ...d, isActive: !d.isActive } : d
    ));
  };

  return (
    <div className="discount-page">
      <div className="discount-hero">
        <div className="discount-topbar">
          <h1 className="discount-title">{isAdminMode ? 'Admin - Manage Discounts' : 'Discount'}</h1>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            {isAdminMode && (
              <Link to="/admin-login" className="discount-home-link" style={{ background: 'var(--color-primary)', padding: '0.5rem 1rem', borderRadius: '4px' }}>Admin Panel</Link>
            )}
            <Link to="/" className="discount-home-link">Home</Link>
          </div>
        </div>

        <div className="discount-overlay">
          {isAdminMode ? (
            // Admin Interface
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ color: 'white', margin: 0 }}>Discount Management</h2>
                <button 
                  className="apply-discount-btn" 
                  onClick={() => setShowAdminForm(true)}
                  style={{ width: 'auto', padding: '0.75rem 1.5rem' }}
                >
                  Add New Discount
                </button>
              </div>

              {/* Admin Form */}
              {showAdminForm && (
                <div style={{ 
                  background: 'rgba(0,0,0,0.8)', 
                  padding: '2rem', 
                  borderRadius: '8px', 
                  marginBottom: '2rem',
                  border: '1px solid rgba(255,255,255,0.2)'
                }}>
                  <h3 style={{ color: 'white', marginBottom: '1.5rem' }}>
                    {editingDiscount ? 'Edit Discount' : 'Create New Discount'}
                  </h3>
                  <form onSubmit={handleAdminSubmit} className="discount-form" style={{ gap: '1rem' }}>
                    <label className="discount-label">Title:</label>
                    <input
                      type="text"
                      name="title"
                      className="discount-input"
                      value={adminFormData.title}
                      onChange={handleAdminFormChange}
                      required
                    />

                    <label className="discount-label">Description:</label>
                    <input
                      type="text"
                      name="description"
                      className="discount-input"
                      value={adminFormData.description}
                      onChange={handleAdminFormChange}
                      required
                    />

                    <label className="discount-label">Discount Code:</label>
                    <input
                      type="text"
                      name="code"
                      className="discount-input"
                      value={adminFormData.code}
                      onChange={handleAdminFormChange}
                      style={{ textTransform: 'uppercase' }}
                      required
                    />

                    <label className="discount-label">Discount Type:</label>
                    <select
                      name="discountType"
                      className="discount-input"
                      value={adminFormData.discountType}
                      onChange={handleAdminFormChange}
                    >
                      <option value="percentage">Percentage</option>
                      <option value="fixed">Fixed Amount</option>
                    </select>

                    <label className="discount-label">Discount Value:</label>
                    <input
                      type="number"
                      name="discountValue"
                      className="discount-input"
                      value={adminFormData.discountValue}
                      onChange={handleAdminFormChange}
                      min="0"
                      required
                    />

                    <label className="discount-label">Minimum Purchase (₹):</label>
                    <input
                      type="number"
                      name="minimumPurchase"
                      className="discount-input"
                      value={adminFormData.minimumPurchase}
                      onChange={handleAdminFormChange}
                      min="0"
                    />

                    <label className="discount-label">Maximum Uses:</label>
                    <input
                      type="number"
                      name="maxUses"
                      className="discount-input"
                      value={adminFormData.maxUses}
                      onChange={handleAdminFormChange}
                      min="0"
                    />

                    <label className="discount-label">Valid From:</label>
                    <input
                      type="date"
                      name="validFrom"
                      className="discount-input"
                      value={adminFormData.validFrom}
                      onChange={handleAdminFormChange}
                      required
                    />

                    <label className="discount-label">Valid Until:</label>
                    <input
                      type="date"
                      name="validUntil"
                      className="discount-input"
                      value={adminFormData.validUntil}
                      onChange={handleAdminFormChange}
                      required
                    />

                    <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <input
                        type="checkbox"
                        name="isActive"
                        id="isActive"
                        checked={adminFormData.isActive}
                        onChange={handleAdminFormChange}
                      />
                      <label htmlFor="isActive" className="discount-label" style={{ margin: 0 }}>Active</label>
                    </div>

                    <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem' }}>
                      <button type="submit" className="apply-discount-btn" style={{ width: 'auto', padding: '0.75rem 1.5rem' }}>
                        {editingDiscount ? 'Update Discount' : 'Create Discount'}
                      </button>
                      <button 
                        type="button" 
                        onClick={() => {
                          setShowAdminForm(false);
                          setEditingDiscount(null);
                        }}
                        className="apply-discount-btn" 
                        style={{ 
                          width: 'auto', 
                          padding: '0.75rem 1.5rem',
                          background: '#666'
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Discounts List */}
              <div style={{ display: 'grid', gap: '1rem' }}>
                {discounts.map(discount => (
                  <div key={discount.id} style={{
                    background: 'rgba(0,0,0,0.8)',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    border: `2px solid ${discount.isActive ? 'var(--color-primary)' : '#666'}`,
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gap: '1rem',
                    alignItems: 'center'
                  }}>
                    <div>
                      <h4 style={{ color: 'white', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        {discount.title}
                        <span style={{
                          background: discount.isActive ? 'var(--color-primary)' : '#666',
                          color: 'white',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '12px',
                          fontSize: '0.8rem',
                          fontWeight: 'bold'
                        }}>
                          {discount.code}
                        </span>
                        <span style={{
                          background: discount.isActive ? '#28a745' : '#dc3545',
                          color: 'white',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '4px',
                          fontSize: '0.7rem',
                          textTransform: 'uppercase'
                        }}>
                          {discount.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </h4>
                      <p style={{ color: '#ccc', margin: '0 0 0.5rem 0' }}>{discount.description}</p>
                      <p style={{ color: '#999', margin: 0, fontSize: '0.9rem' }}>
                        {discount.discountType === 'percentage' ? `${discount.discountValue}%` : `₹${discount.discountValue}`} off • 
                        Min ₹{discount.minimumPurchase} • 
                        Uses: {discount.currentUses}/{discount.maxUses} • 
                        Valid: {discount.validFrom} to {discount.validUntil}
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        onClick={() => handleEditDiscount(discount)}
                        style={{
                          background: 'var(--color-primary)',
                          color: 'white',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleToggleActive(discount.id)}
                        style={{
                          background: discount.isActive ? '#ffc107' : '#28a745',
                          color: 'black',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        {discount.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        onClick={() => handleDeleteDiscount(discount.id)}
                        style={{
                          background: '#dc3545',
                          color: 'white',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            // Regular User Interface
            <>
              <p className="discount-intro">
                Click on any discount below to get the discount code!<br />
                You'll need the password to unlock each discount.
              </p>

              {loading ? (
                <div style={{ color: 'white', textAlign: 'center', padding: '2rem' }}>
                  Loading discounts...
                </div>
              ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                  {discounts.length === 0 ? (
                    <div style={{ color: 'white', textAlign: 'center', padding: '2rem' }}>
                      No active discounts available at the moment.
                    </div>
                  ) : (
                    discounts.map(discount => (
                      <div 
                        key={discount.id} 
                        onClick={() => handleDiscountClick(discount)}
                        style={{
                          background: 'rgba(0,0,0,0.8)',
                          padding: '1.5rem',
                          borderRadius: '8px',
                          border: '2px solid var(--color-primary)',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          ':hover': {
                            transform: 'translateY(-2px)',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
                          }
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      >
                        <h4 style={{ color: 'white', margin: '0 0 0.5rem 0' }}>
                          {discount.title}
                        </h4>
                        <p style={{ color: '#ccc', margin: '0 0 0.5rem 0' }}>{discount.description}</p>
                        <p style={{ color: '#999', margin: 0, fontSize: '0.9rem' }}>
                          {discount.discountType === 'percentage' ? `${discount.discountValue}%` : `₹${discount.discountValue}`} off
                          {discount.minimumPurchase > 0 && ` • Min ₹${discount.minimumPurchase}`}
                        </p>
                        <p style={{ color: 'var(--color-primary)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                          Click to get discount code →
                        </p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </>
          )}

          {message && (
            <div className="discount-message" role="status">{message}</div>
          )}
        </div>
      </div>
      
      {/* Password Verification Modal */}
      {showPasswordModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '8px',
            width: '90%',
            maxWidth: '400px',
            textAlign: 'center'
          }}>
            <h3 style={{ marginBottom: '1rem', color: '#333' }}>Enter Password</h3>
            <p style={{ marginBottom: '1.5rem', color: '#666' }}>
              Enter the password for <strong>{selectedDiscount?.title}</strong>
            </p>
            
            <form onSubmit={handlePasswordVerification}>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  marginBottom: '1rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
                autoFocus
              />
              
              {passwordError && (
                <div style={{ color: '#dc3545', marginBottom: '1rem', fontSize: '0.9rem' }}>
                  {passwordError}
                </div>
              )}
              
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button
                  type="submit"
                  style={{
                    backgroundColor: 'var(--color-primary)',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '1rem'
                  }}
                >
                  Verify
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowPasswordModal(false);
                    setPassword('');
                    setPasswordError('');
                  }}
                  style={{
                    backgroundColor: '#666',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '1rem'
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* Success Modal */}
      {showSuccessModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '8px',
            width: '90%',
            maxWidth: '400px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
            <h3 style={{ marginBottom: '1rem', color: '#28a745' }}>Discount Activated!</h3>
            <p style={{ marginBottom: '1.5rem', color: '#666' }}>Your discount code is:</p>
            
            <div style={{
              background: '#f8f9fa',
              border: '2px dashed var(--color-primary)',
              padding: '1rem',
              borderRadius: '8px',
              marginBottom: '1.5rem'
            }}>
              <code style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: 'var(--color-primary)'
              }}>
                {discountCodeResult}
              </code>
            </div>
            
            <p style={{ marginBottom: '1.5rem', color: '#666', fontSize: '0.9rem' }}>
              Use this code on the payment page to get your discount!
            </p>
            
            <button
              onClick={() => {
                setShowSuccessModal(false);
                setDiscountCodeResult('');
                // Navigate to payment page or wherever appropriate
                navigate('/movies');
              }}
              style={{
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                border: 'none',
                padding: '0.75rem 2rem',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
            >
              Got it!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Discount;


