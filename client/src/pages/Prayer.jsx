import React from 'react';
import PublicPage from '../components/PublicPage';
import SubmissionForm from '../components/SubmissionForm';
import './Prayer.css';

const Prayer = () => {
  return (
    <PublicPage
      label="Prayer"
      eyebrow="We're Here for You"
      title="Prayer Request"
      description="Share your prayer request with us. Our pastoral team prays over every request that comes in."
    >
      <div className="prayer-form-wrapper">
        <div className="prayer-confidential-notice">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <p className="prayer-confidential-text">
            Your request is <span className="prayer-confidential-highlight">confidential</span> —
            it is shared only with the pastoral team for prayer.
          </p>
        </div>

        <SubmissionForm
          type="prayer"
          messageLabel="Prayer Request"
          messagePlaceholder="Write your prayer request here..."
          successMessage="Your prayer request has been received. Our team is praying for you — you are not alone."
          showPhone={false}
        />
      </div>
    </PublicPage>
  );
};

export default Prayer;
