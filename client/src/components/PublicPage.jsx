import React from 'react';
import { Link } from 'react-router-dom';
import './PublicPage.css';

const PublicPage = ({ label, eyebrow, title, description, children, backTo = '' }) => {
  return (
    <div className="public-page">
      <div className="public-page-header">
        <Link
          to="/"
          state={backTo ? { scrollTo: backTo } : undefined}
          className="public-page-back"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Home
        </Link>
        <span className="public-page-label">{label}</span>
      </div>

      <div className="public-page-content">
        <div className="text-center">
          <span className="section-eyebrow">{eyebrow}</span>
          <h1 className="public-page-title">{title}</h1>
          {description && (
            <p className="public-page-desc">{description}</p>
          )}
        </div>
        {children}
      </div>
    </div>
  );
};

export default PublicPage;
