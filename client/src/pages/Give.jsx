import React, { useState } from 'react';
import PublicPage from '../components/PublicPage';
import './Give.css';

const Give = () => {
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
    <PublicPage
      label="Give"
      eyebrow="Generosity"
      title="Partner With Us"
      description="Your generous giving helps us spread the Gospel and transform lives."
    >
      <div className="give-page-content">
        <p className="give-page-verse">
          &ldquo;Each of you should give what you have decided in your heart to give,
          not reluctantly or under compulsion, for God loves a cheerful giver.&rdquo;
          <br />
          <span className="give-page-verse-ref">&mdash; 2 Corinthians 9:7</span>
        </p>

        <div className="give-page-card">
          <h2 className="give-page-card-title">M-Pesa Buy Goods</h2>

          <div className="give-page-mpesa">
            <p className="give-page-mpesa-label">Till Number:</p>
            <h3 className="give-page-mpesa-number">{tillNumber}</h3>
            <p className="give-page-mpesa-name">Kings Praise Church</p>
          </div>

          <button
            onClick={handleCopy}
            className={`give-page-copy ${copied ? 'give-page-copy--copied' : ''}`}
          >
            {copied ? 'Copied!' : 'Copy Till Number'}
          </button>

          <div className="give-page-steps">
            <p>1. Go to M-Pesa &gt; Lipa na M-Pesa &gt; Buy Goods and Services</p>
            <p>2. Enter Till Number: <strong>{tillNumber}</strong></p>
            <p>3. Enter Amount and PIN</p>
          </div>

          <p className="give-page-thankyou">
            Thank you for supporting the ministry work.
          </p>
        </div>
      </div>
    </PublicPage>
  );
};

export default Give;
