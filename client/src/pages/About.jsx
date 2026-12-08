import React from 'react';
import { Link } from 'react-router-dom';
import PublicPage from '../components/PublicPage';
import './About.css';

const About = () => {
  return (
    <PublicPage
      label="About"
      eyebrow="Who We Are"
      title="About Kings Praise Church"
      description="Discover who we are and what we believe."
    >
      <div className="about-page-content">
        <div className="about-page-section">
          <h2 className="about-page-heading">Our Vision</h2>
          <p className="about-page-text">
            To be a holistic centre for spiritual, physical and social empowerment.
          </p>
          <p className="about-page-verse">
            &ldquo;May God himself, the God of peace, sanctify you through and through.
            May your whole spirit, soul and body be kept blameless at the coming of our
            LORD Jesus Christ.&rdquo;
            <span className="about-page-verse-ref"> — 1 Thessalonians 5:23</span>
          </p>
        </div>

        <div className="about-page-section">
          <h2 className="about-page-heading">Our Mission</h2>
          <p className="about-page-text">
            Making disciples of all nations and mobilizing both human and material resources
            towards achieving set goals in line with the vision.
          </p>
          <p className="about-page-verse">
            &ldquo;He said to them, 'Go into all the world and preach the good news to all creation.'&rdquo;
            <span className="about-page-verse-ref"> — Mark 16:15</span>
          </p>
        </div>

        <div className="about-page-beliefs">
          <h2 className="about-page-heading text-center">Our Beliefs</h2>
          <div className="about-page-beliefs-grid">
            <div className="about-page-belief-card">
              <h3>The Bible</h3>
              <p>We believe the Bible is the inspired and authoritative Word of God.</p>
            </div>
            <div className="about-page-belief-card">
              <h3>Salvation</h3>
              <p>We believe salvation is a gift of God's grace through faith in Jesus Christ.</p>
            </div>
            <div className="about-page-belief-card">
              <h3>Community</h3>
              <p>We believe in the power of fellowship and serving one another in love.</p>
            </div>
          </div>
        </div>

        <div className="about-page-pastor text-center">
          <h2 className="about-page-heading">Pastoral Leadership</h2>
          <div className="about-page-pastor-card">
            <img
              src={import.meta.env.BASE_URL + 'pasi.png'}
              alt="Reverend Njeri Gatama"
              className="about-page-pastor-img"
            />
            <h3>Reverend Njeri Gatama</h3>
            <p className="about-page-pastor-role">Senior Pastor</p>
            <p className="about-page-pastor-quote">
              &ldquo;Welcome to our family. We are excited to journey with you.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </PublicPage>
  );
};

export default About;
