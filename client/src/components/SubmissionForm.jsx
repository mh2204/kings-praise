import React, { useState } from 'react';
import { apiPost } from '../apiConfig';
import './SubmissionForm.css';

const SubmissionForm = ({
  type,
  messageLabel,
  messagePlaceholder,
  successMessage,
  showPhone = true,
  showMinistry = false,
  ministryOptions = [],
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [ministry, setMinistry] = useState(ministryOptions[0] || '');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const fullMessage = showMinistry && ministry
        ? `Ministry interest: ${ministry}\n\n${message}`
        : message;
      await apiPost('contact', {
        name,
        email,
        phone: phone || undefined,
        message: fullMessage.trim(),
        type,
      });
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setMinistry(ministryOptions[0] || '');
      setMessage('');
    } catch (err) {
      setError("Sorry, we couldn't send your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="submission-success">
        <div className="submission-success-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none"
            stroke="var(--primary)" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h3 className="submission-success-title">Thank You!</h3>
        <p className="submission-success-text">{successMessage}</p>
        <button
          onClick={() => setSubmitted(false)}
          className="submission-send-another"
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="submission-form">
      <div className="submission-form-row">
        <div className="submission-field">
          <label className="submission-label">Name *</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            className="submission-input"
            placeholder="Your name"
          />
        </div>
        <div className="submission-field">
          <label className="submission-label">Email *</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            className="submission-input"
            placeholder="you@example.com"
          />
        </div>
      </div>

      {showPhone && (
        <div className="submission-field">
          <label className="submission-label">Phone</label>
          <input
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            className="submission-input"
            placeholder="+254 7XX XXX XXX"
          />
        </div>
      )}

      {showMinistry && ministryOptions.length > 0 && (
        <div className="submission-field">
          <label className="submission-label">Ministry Interest *</label>
          <select
            value={ministry}
            onChange={e => setMinistry(e.target.value)}
            className="submission-input submission-select"
          >
            {ministryOptions.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
      )}

      <div className="submission-field">
        <label className="submission-label">{messageLabel} *</label>
        <textarea
          value={message}
          onChange={e => setMessage(e.target.value)}
          required
          rows={5}
          className="submission-input submission-textarea"
          placeholder={messagePlaceholder}
        />
      </div>

      {error && (
        <p className="submission-error">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="submission-submit"
      >
        {submitting && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" className="animate-spin" style={{ marginRight: 8 }}>
            <line x1="12" y1="2" x2="12" y2="6" />
            <line x1="12" y1="18" x2="12" y2="22" />
            <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
            <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
            <line x1="2" y1="12" x2="6" y2="12" />
            <line x1="18" y1="12" x2="22" y2="12" />
            <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
            <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
          </svg>
        )}
        Submit
      </button>
    </form>
  );
};

export default SubmissionForm;
