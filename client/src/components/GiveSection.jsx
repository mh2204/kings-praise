import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './GiveSection.css';

const GiveSection = () => {
  const [copied, setCopied] = useState(false);
  const tillNumber = '8860514';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(tillNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Church Till Number:', tillNumber);
    }
  };

  return (
    <section id="give" className="give-section section section--cream">
      <div className="container">
        <div className="give-grid">
          <div className="give-text">
            <span className="section-eyebrow">Give</span>
            <h2 className="section-title">Partner With Us</h2>
            <p className="give-description">
              Your generous giving helps us spread the Gospel, support our
              community outreach programs, and build a place where lives are
              transformed by the love of Christ.
            </p>
            <p className="give-verse">
              &ldquo;Give, and it will be given to you. A good measure,
              pressed down, shaken together and running over, will be poured
              into your lap.&rdquo;
              <br />
              <span className="give-verse-ref">&mdash; Luke 6:38</span>
            </p>
          </div>

          <div className="give-card">
            <h3 className="give-card-title">Ways to Give</h3>

            <div className="give-option">
              <div className="give-option-header">
                <div className="give-option-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                  </svg>
                </div>
                <span className="give-option-label">M-Pesa Buy Goods</span>
                <button
                  onClick={handleCopy}
                  className={`give-copy-btn ${copied ? 'give-copy-btn--copied' : ''}`}
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="give-option-details">
                <p>
                  Till Number:{' '}
                  <span className="give-till-number">{tillNumber}</span>
                </p>
                <p className="give-option-steps">
                  1. Go to M-Pesa &gt; Lipa na M-Pesa &gt; Buy Goods<br />
                  2. Enter Till: <strong>{tillNumber}</strong><br />
                  3. Enter Amount and PIN
                </p>
              </div>
            </div>

            <div className="give-option">
              <div className="give-option-header">
                <div className="give-option-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <span className="give-option-label">In Person</span>
              </div>
              <p className="give-option-details">
                Give during our Sunday and midweek services. Offering
                baskets and tithing envelopes are available at the door.
              </p>
            </div>

            <p className="give-footer-text">
              Thank you for sowing into the Kingdom.{' '}
              <Link to="/contact" className="give-contact-link">Contact us</Link>{' '}
              if you have any questions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GiveSection;
