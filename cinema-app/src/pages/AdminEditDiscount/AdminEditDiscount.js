// src/pages/AdminEditDiscount/AdminEditDiscount.js
import React, { useState, useEffect } from 'react';
import { discountAPI } from '../../services/apiService';
import './AdminEditDiscount.css';

const AdminEditDiscount = () => {
  const [discounts, setDiscounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingDiscount, setEditingDiscount] = useState(null);
  const [formData, setFormData] = useState({
    description: '',
    discountCode: '',
    discountType: 'PERCENTAGE',
    discountValue: 0,
    minAmount: 0,
    maxDiscount: 0,
    validFrom: '',
    validUntil: '',
    usageLimit: 0,
    password: ''
  });

  useEffect(() => {
    fetchDiscounts();
  }, []);

  const fetchDiscounts = async () => {
    try {
      const response = await discountAPI.getAllDiscounts();
      setDiscounts(response.data);
    } catch (error) {
      console.error('Failed to fetch discounts:', error);
      setError('Failed to fetch discounts from backend');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNumberInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value === '' ? 0 : Number(value)
    }));
  };

  const resetForm = () => {
    setFormData({
      description: '',
      discountCode: '',
      discountType: 'PERCENTAGE',
      discountValue: 0,
      minAmount: 0,
      maxDiscount: 0,
      validFrom: '',
      validUntil: '',
      usageLimit: 0,
      password: ''
    });
    setEditingDiscount(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Validate required fields
      if (!formData.validFrom || !formData.validUntil) {
        setError('Please select both valid from and valid until dates');
        setLoading(false);
        return;
      }

      // Validate dates
      const fromDate = new Date(formData.validFrom);
      const toDate = new Date(formData.validUntil);
      
      if (isNaN(fromDate.getTime()) || isNaN(toDate.getTime())) {
        setError('Invalid date format. Please select valid dates.');
        setLoading(false);
        return;
      }

      if (toDate <= fromDate) {
        setError('Valid until date must be after valid from date');
        setLoading(false);
        return;
      }

      // Validate discount value
      if (formData.discountValue <= 0) {
        setError('Discount value must be greater than 0');
        setLoading(false);
        return;
      }

      // Convert date strings to LocalDateTime format that backend expects
      const formatDateForBackend = (dateString) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        // Format as ISO string and remove timezone info to match LocalDateTime
        return date.toISOString().slice(0, 19);
      };

      const discountData = {
        ...formData,
        discountCode: formData.discountCode.toUpperCase(),
        discountValue: Number(formData.discountValue),
        minAmount: Number(formData.minAmount),
        maxDiscount: formData.maxDiscount > 0 ? Number(formData.maxDiscount) : null,
        usageLimit: formData.usageLimit > 0 ? Number(formData.usageLimit) : null,
        validFrom: formatDateForBackend(formData.validFrom),
        validUntil: formatDateForBackend(formData.validUntil),
        isActive: true
      };

      let response;
      if (editingDiscount) {
        response = await discountAPI.updateDiscount(editingDiscount.id, discountData);
        setDiscounts(discounts.map(d => d.id === editingDiscount.id ? response.data : d));
      } else {
        response = await discountAPI.createDiscount(discountData);
        setDiscounts([response.data, ...discounts]);
      }
      
      resetForm();
      setShowForm(false);
    } catch (error) {
      console.error('Failed to save discount:', error);
      
      // Handle different types of errors
      let errorMessage = 'Failed to save discount';
      
      if (error.message) {
        if (error.message.includes('403')) {
          errorMessage = 'Access denied. Please check your authentication or try logging in again.';
        } else if (error.message.includes('400')) {
          errorMessage = 'Invalid data provided. Please check all fields and try again.';
        } else if (error.message.includes('409')) {
          errorMessage = 'A discount with this code already exists. Please use a different code.';
        } else if (error.message.includes('parse error') || error.message.includes('deserialize')) {
          errorMessage = 'Invalid date format. Please ensure dates are properly selected.';
        } else {
          errorMessage = error.message;
        }
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (discount) => {
    setEditingDiscount(discount);
    setFormData({
      description: discount.description,
      discountCode: discount.discountCode,
      discountType: discount.discountType,
      discountValue: discount.discountValue,
      minAmount: discount.minAmount || 0,
      maxDiscount: discount.maxDiscount || 0,
      validFrom: discount.validFrom.split('T')[0],
      validUntil: discount.validUntil.split('T')[0],
      usageLimit: discount.usageLimit || 0,
      password: discount.password || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (discountId) => {
    if (!window.confirm('Are you sure you want to delete this discount?')) {
      return;
    }

    try {
      await discountAPI.deleteDiscount(discountId);
      setDiscounts(discounts.filter(d => d.id !== discountId));
    } catch (error) {
      console.error('Failed to delete discount:', error);
      
      let errorMessage = 'Failed to delete discount';
      if (error.message) {
        if (error.message.includes('403')) {
          errorMessage = 'Access denied. Please check your authentication.';
        } else if (error.message.includes('404')) {
          errorMessage = 'Discount not found or already deleted.';
        } else {
          errorMessage = error.message;
        }
      }
      
      setError(errorMessage);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isExpired = (dateString) => {
    return new Date(dateString) < new Date();
  };

  if (loading && discounts.length === 0) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="admin-edit-discount">
      <div className="admin-header">
        <h1>Manage Discounts</h1>
        <button 
          className="btn btn-primary"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          Add New Discount
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {showForm && (
        <div className="discount-form-container">
          <h2>{editingDiscount ? 'Edit Discount' : 'Add New Discount'}</h2>
          <form onSubmit={handleSubmit} className="discount-form">
            <div className="form-row">
              <div className="form-group">
                <label>Discount Code *</label>
                <input
                  type="text"
                  name="discountCode"
                  value={formData.discountCode}
                  onChange={handleInputChange}
                  placeholder="DISCOUNT20"
                  required
                />
              </div>
              <div className="form-group">
                <label>Discount Type *</label>
                <select
                  name="discountType"
                  value={formData.discountType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="PERCENTAGE">Percentage (%)</option>
                  <option value="FIXED_AMOUNT">Fixed Amount (₹)</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="3"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Discount Value *</label>
                <input
                  type="number"
                  name="discountValue"
                  value={formData.discountValue}
                  onChange={handleNumberInputChange}
                  min="0"
                  step={formData.discountType === 'PERCENTAGE' ? '1' : '50'}
                  required
                />
              </div>
              <div className="form-group">
                <label>Minimum Amount (₹)</label>
                <input
                  type="number"
                  name="minAmount"
                  value={formData.minAmount}
                  onChange={handleNumberInputChange}
                  min="0"
                  step="50"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Maximum Discount (₹)</label>
                <input
                  type="number"
                  name="maxDiscount"
                  value={formData.maxDiscount}
                  onChange={handleNumberInputChange}
                  min="0"
                  step="50"
                  placeholder="Leave empty for no limit"
                />
              </div>
              <div className="form-group">
                <label>Usage Limit</label>
                <input
                  type="number"
                  name="usageLimit"
                  value={formData.usageLimit}
                  onChange={handleNumberInputChange}
                  min="0"
                  placeholder="Leave empty for unlimited"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Valid From *</label>
                <input
                  type="date"
                  name="validFrom"
                  value={formData.validFrom}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Valid Until *</label>
                <input
                  type="date"
                  name="validUntil"
                  value={formData.validUntil}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Password</label>
                <input
                  type="text"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Password to unlock discount (optional)"
                />
              </div>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Saving...' : (editingDiscount ? 'Update Discount' : 'Add Discount')}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="discounts-list">
        <h2>Current Discounts ({discounts.length})</h2>
        <div className="discounts-grid">
          {discounts.map(discount => (
            <div key={discount.id} className={`discount-card ${isExpired(discount.validUntil) ? 'expired' : ''}`}>
              <div className="discount-header">
                <div className="discount-title">
                  <h3>{discount.discountCode}</h3>
                  <span className={`status-badge ${discount.isActive ? 'active' : 'inactive'}`}>
                    {discount.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              
              <div className="discount-info">
                <p className="description">{discount.description}</p>
                <div className="discount-details">
                  <p>
                    <strong>Type:</strong> {discount.discountType === 'PERCENTAGE' ? 'Percentage' : 'Fixed Amount'}
                  </p>
                  <p>
                    <strong>Value:</strong> 
                    {discount.discountType === 'PERCENTAGE' ? `${discount.discountValue}%` : `₹${discount.discountValue}`}
                  </p>
                  {discount.minAmount > 0 && (
                    <p><strong>Min Amount:</strong> ₹{discount.minAmount}</p>
                  )}
                  {discount.maxDiscount > 0 && (
                    <p><strong>Max Discount:</strong> ₹{discount.maxDiscount}</p>
                  )}
                  <p><strong>Valid:</strong> {formatDate(discount.validFrom)} - {formatDate(discount.validUntil)}</p>
                  {discount.usageLimit > 0 && (
                    <p><strong>Uses:</strong> {discount.usedCount || 0}/{discount.usageLimit}</p>
                  )}
                  {discount.password && (
                    <p><strong>Password:</strong> {discount.password}</p>
                  )}
                </div>
              </div>

              <div className="discount-actions">
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleEdit(discount)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(discount.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminEditDiscount;
