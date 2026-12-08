import React from 'react';
import './LiveStream.css';

const LiveStream = () => {
  return (
    <section id="live" className="livestream-section">
      <div className="container">
        <div className="text-center">
          <span className="section-eyebrow">Live Stream</span>
          <h2 className="livestream-title">Join Us Online</h2>
        </div>

        <div className="livestream-player">
          <div className="livestream-placeholder">
            <div className="livestream-play-btn">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--primary)">
                <polygon points="8,5 8,19 20,12" />
              </svg>
            </div>
            <p className="livestream-placeholder-text">
              Join us for our next live stream
            </p>
          </div>
        </div>

        <p className="livestream-schedule">
          We stream every Sunday at 12:00 PM. Check back to join us live!
        </p>
      </div>
    </section>
  );
};

export default LiveStream;
