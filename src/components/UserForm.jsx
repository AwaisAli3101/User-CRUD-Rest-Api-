// UserForm.js
import React, { useState, useEffect } from 'react';

const UserForm = ({ onCreateUser, onUpdateUser, editingUser, setEditingUser }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    company: { name: '' }
  });

  const [errors, setErrors] = useState({});

  // Reset form when editingUser changes
  useEffect(() => {
    if (editingUser) {
      setFormData({
        name: editingUser.name || '',
        email: editingUser.email || '',
        phone: editingUser.phone || '',
        website: editingUser.website || '',
        company: { name: editingUser.company?.name || '' }
      });
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        website: '',
        company: { name: '' }
      });
    }
    setErrors({});
  }, [editingUser]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'companyName') {
      setFormData({
        ...formData,
        company: { name: value }
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    if (editingUser) {
      onUpdateUser({ ...formData, id: editingUser.id });
    } else {
      onCreateUser(formData);
    }
    
    setFormData({
      name: '',
      email: '',
      phone: '',
      website: '',
      company: { name: '' }
    });
  };

  const handleCancel = () => {
    setEditingUser(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      website: '',
      company: { name: '' }
    });
    setErrors({});
  };

  return (
    <div className="user-form">
      <div className="form-header">
        <h2>{editingUser ? 'Edit User' : 'Add New User'}</h2>
        <p>{editingUser ? 'Update user information' : 'Create a new user account'}</p>
      </div>
      
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
            placeholder="Enter full name"
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
            placeholder="Enter email address"
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            type="text"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />
        </div>

        <div className="form-group">
          <label htmlFor="website">Website</label>
          <input
            type="text"
            id="website"
            name="website"
            value={formData.website}
            onChange={handleChange}
            placeholder="Enter website URL"
          />
        </div>

        <div className="form-group">
          <label htmlFor="companyName">Company</label>
          <input
            type="text"
            id="companyName"
            name="companyName"
            value={formData.company.name}
            onChange={handleChange}
            placeholder="Enter company name"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingUser ? 'Update User' : 'Add User'}
          </button>
          
          {editingUser && (
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default UserForm;