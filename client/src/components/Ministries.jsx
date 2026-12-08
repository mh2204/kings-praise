import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Ministries.css';

const ministries = [
  {
    title: 'Youth Ministry',
    description: 'Empowering the next generation to discover their identity in Christ and walk boldly in their purpose.',
    verse: "Don't let anyone look down on you because you are young, but set an example for the believers in speech, in conduct, in love, in faith and in purity.",
    reference: '1 Timothy 4:12',
    meeting: 'Fridays at 6:00 PM — Youth Hall',
  },
  {
    title: 'Women of Grace',
    description: 'A sisterhood of women growing in faith, supporting one another, and becoming vessels of God\'s love.',
    verse: 'She is clothed with strength and dignity; she can laugh at the days to come.',
    reference: 'Proverbs 31:25',
    meeting: '1st & 3rd Saturdays at 9:00 AM',
  },
  {
    title: 'Men of Valor',
    description: 'Building godly men of integrity, courage, and spiritual leadership in their homes and community.',
    verse: 'Be on your guard; stand firm in the faith; be courageous; be strong.',
    reference: '1 Corinthians 16:13',
    meeting: 'Saturdays at 7:00 AM',
  },
];

const Ministries = () => {
  const [expanded, setExpanded] = useState(null);

  return (
    <section id="ministries" className="ministries-section section section--alt">
      <div className="container">
        <div className="text-center">
          <span className="section-eyebrow">Ministries</span>
          <h2 className="section-title">Growing Together in Christ</h2>
        </div>

        <div className="ministries-grid">
          {ministries.map((ministry, index) => {
            const isOpen = expanded === index;
            return (
              <div key={ministry.title} className="ministry-card">
                <div className="ministry-card-body">
                  <h3 className="ministry-card-title">{ministry.title}</h3>
                  <p className="ministry-card-desc">{ministry.description}</p>

                  <div
                    className="ministry-expand"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                    aria-hidden={!isOpen}
                  >
                    <div className="ministry-expand-inner">
                      <div className="ministry-detail">
                        <p className="ministry-verse">&ldquo;{ministry.verse}&rdquo;</p>
                        <p className="ministry-verse-ref">&mdash; {ministry.reference}</p>
                        <p className="ministry-meeting">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2" className="ministry-meeting-icon">
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                          </svg>
                          {ministry.meeting}
                        </p>
                        <Link to="/contact" className="ministry-join-btn">
                          Join this Ministry
                        </Link>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setExpanded(isOpen ? null : index)}
                    className="ministry-toggle"
                  >
                    {isOpen ? 'Show Less' : 'Learn More'}
                    <svg
                      width="14" height="14" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2"
                      className={`ministry-chevron ${isOpen ? 'ministry-chevron--open' : ''}`}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Ministries;
