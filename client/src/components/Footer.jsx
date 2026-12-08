import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Ministries', href: '#ministries' },
  { label: 'Sermons', href: '#sermons' },
  { label: 'Give', href: '#give' },
];

const connectLinks = [
  { label: 'Contact', to: '/contact' },
  { label: 'Prayer Request', to: '/prayer' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Events', to: '/events' },
];

const Footer = () => {
  const handleScroll = (e, href) => {
    if (!href.startsWith('#') || href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-grid">
          {/* Column 1 - Church info */}
          <div className="footer-col">
            <div className="footer-logo">
              <img
                src={import.meta.env.BASE_URL + 'vite.svg'}
                alt=""
                className="footer-logo-img"
              />
              <span className="footer-logo-text">Kings Praise Church</span>
            </div>
            <p className="footer-address">Longonot, Kenya</p>
            <p className="footer-contact">kingpraisecenter@yahoo.co.uk</p>
            <p className="footer-contact">+254 721831782</p>

            <div className="footer-social">
              <a href="#" className="footer-social-icon" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" className="footer-social-icon" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="footer-social-icon" aria-label="YouTube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.13C5.12 19.56 12 19.56 12 19.56s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2 - Quick links */}
          <div className="footer-col">
            <span className="footer-col-title">Quick Links</span>
            <ul className="footer-links">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <a href={link.href} onClick={e => handleScroll(e, link.href)} className="footer-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Connect */}
          <div className="footer-col">
            <span className="footer-col-title">Connect</span>
            <ul className="footer-links">
              {connectLinks.map(link => (
                <li key={link.label}>
                  <Link to={link.to} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Kings Praise Church. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
