import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section section section--cream">
      <div className="container">
        <div className="about-grid">
          <div className="about-text">
            <span className="section-eyebrow">About Us</span>
            <h2 className="section-title">A Family of Faith, Love &amp; Purpose</h2>
            <p className="about-description">
              Kings Praise Church &amp; Prayer Center is a Spirit-filled community of believers
              united by the love of Christ. Under the leadership of Reverend Njeri Gatama,
              we are passionate about seeing lives transformed through the power of the Word,
              the presence of the Holy Spirit, and authentic relationships.
            </p>
            <p className="about-description">
              Whether you are taking your first steps in faith or seeking deeper communion
              with God, you belong here.
            </p>
            <Link to="/about" className="about-link">
              Meet Our Pastor &rarr;
            </Link>
          </div>
          <div className="about-image-wrapper">
            <img
              src={import.meta.env.BASE_URL + 'pasi.png'}
              alt="Reverend Njeri Gatama"
              className="about-image"
            />
            <span className="about-pastor-name">Reverend Njeri Gatama</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
