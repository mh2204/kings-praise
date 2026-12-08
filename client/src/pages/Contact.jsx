import React from 'react';
import PublicPage from '../components/PublicPage';
import SubmissionForm from '../components/SubmissionForm';
import './Contact.css';

const Contact = () => {
  return (
    <PublicPage
      label="Contact"
      eyebrow="Reach Out"
      title="Contact Us"
      description="We'd love to hear from you. Send us a message and our team will get back to you."
    >
      <div className="contact-layout">
        <div className="contact-info-col">
          <div className="contact-info-list">
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div>
                <span className="contact-info-label">Email</span>
                <a href="mailto:kingpraisecenter@yahoo.co.uk" className="contact-info-value">
                  kingpraisecenter@yahoo.co.uk
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <span className="contact-info-label">Phone</span>
                <a href="tel:+254721831782" className="contact-info-value">
                  +254 721831782
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <span className="contact-info-label">Address</span>
                <p className="contact-info-value">Longonot, Kenya</p>
              </div>
            </div>
          </div>

          <div className="contact-map">
            <iframe
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              src="https://maps.google.com/maps?q=-0.838366,36.462262&hl=es;z=14&output=embed"
              allowFullScreen
              title="Church Location"
            />
          </div>
        </div>

        <div className="contact-form-col">
          <SubmissionForm
            type="contact"
            messageLabel="Message"
            messagePlaceholder="How can we help you?"
            successMessage="Your message has been sent. Our team will get back to you as soon as possible."
          />
        </div>
      </div>
    </PublicPage>
  );
};

export default Contact;
