import React, { useState } from 'react';

interface SettingsFormData {
  username: string;
  email: string;
}

interface FormErrors {
  username?: string;
  email?: string;
  general?: string;
}

export default function SettingsForm() {
  const [formData, setFormData] = useState<SettingsFormData>({ username: '', email: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address format.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccessMessage('');
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          Math.random() > 0.1 ? resolve(true) : reject(new Error('Network error'));
        }, 1000);
      });
      setSuccessMessage('Settings updated successfully.');
      setErrors({});
    } catch (err) {
      setErrors({ general: 'Failed to save settings. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '400px' }}>
      <h2>Account Settings</h2>
      {errors.general && (
        <div role="alert" style={{ color: 'red', marginBottom: '1rem' }}>
          {errors.general}
        </div>
      )}
      {successMessage && (
        <div role="status" style={{ color: 'green', marginBottom: '1rem' }}>
          {successMessage}
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="username">Username</label><br />
          <input
            id="username"
            name="username"
            type="text"
            value={formData.username}
            onChange={handleChange}
            aria-invalid={!!errors.username}
            aria-describedby="username-error"
          />
          {errors.username && (
            <span id="username-error" style={{ color: 'red', fontSize: '0.85rem' }}>
              {errors.username}
            </span>
          )}
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="email">Email</label><br />
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            aria-describedby="email-error"
          />
          {errors.email && (
            <span id="email-error" style={{ color: 'red', fontSize: '0.85rem' }}>
              {errors.email}
            </span>
          )}
        </div>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
