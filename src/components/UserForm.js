import React, { useEffect, useState } from 'react';

const defaultValues = {
  name: '',
  email: '',
  role: 'intern',
};

const validateField = (name, value) => {
  if (name === 'name') {
    if (!value.trim()) return 'Name is required';
    if (value.trim().length < 2) return 'Name must be at least 2 characters';
    if (value.trim().length > 100) return 'Name must be 100 characters or less';
    return '';
  }

  if (name === 'email') {
    if (!value.trim()) return 'Email is required';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) return 'Email format is invalid';
    return '';
  }

  return '';
};

const validateForm = (values) => {
  const nextErrors = {};
  const nameError = validateField('name', values.name);
  const emailError = validateField('email', values.email);
  if (nameError) nextErrors.name = nameError;
  if (emailError) nextErrors.email = emailError;
  return nextErrors;
};

const UserForm = ({ initialData, onSubmit, isLoading = false }) => {
  const [formData, setFormData] = useState(initialData || defaultValues);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(initialData || defaultValues);
    setErrors({});
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    const error = validateField(name, value);
    setErrors((prev) => {
      if (error) {
        return { ...prev, [name]: error };
      }
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateForm(formData);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
          Name *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="Jane Doe"
          className={`input-base ${errors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
          disabled={isLoading}
        />
        {errors.name && (
          <p className="text-red-600 text-xs mt-1">{errors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
          Email *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="jane@example.com"
          className={`input-base ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
          disabled={isLoading}
        />
        {errors.email && (
          <p className="text-red-600 text-xs mt-1">{errors.email}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div>
          <label htmlFor="role" className="block text-sm font-medium text-slate-700 mb-1.5">
            Role
          </label>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="input-base"
            disabled={isLoading}
          >
            <option value="intern">Intern</option>
            <option value="member">Member</option>
            <option value="manager">Manager</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <button type="submit" disabled={isLoading} className="btn btn-primary">
          {isLoading ? 'Saving...' : 'Save User'}
        </button>
      </div>
    </form>
  );
};

export default UserForm;
