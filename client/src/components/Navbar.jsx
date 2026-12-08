import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';

const navLinks = [
  { label: 'About', section: 'about' },
  { label: 'Ministries', section: 'ministries' },
  { label: 'Services', section: 'services' },
  { label: 'Sermons', path: '/sermons' },
  { label: 'Events', path: '/events' },
  { label: 'Give', section: 'give' },
];

const moreLinks = [
  { label: 'Gallery', path: '/gallery' },
  { label: 'Prayer Request', path: '/prayer' },
  { label: 'Contact', path: '/contact' },
];

const allLinks = [...navLinks, ...moreLinks];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    const onClick = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const closeAll = () => {
    setMobileOpen(false);
    setMoreOpen(false);
  };

  const goToSection = (section) => {
    closeAll();
    if (isHome) {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/', { state: { scrollTo: section } });
    }
  };

  const goHome = () => {
    closeAll();
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  const linkClass = 'navbar-link';

  return (
    <>
      <nav
        className="navbar"
        style={{
          boxShadow: !isHome || scrolled ? '0 1px 20px rgba(0,0,0,0.2)' : 'none',
        }}
      >
        <div className="navbar-container">
          <button onClick={goHome} className="navbar-logo">
            <img
              src={import.meta.env.BASE_URL + 'vite.svg'}
              alt="Kings Praise Church logo"
              className="navbar-logo-img"
            />
            <span className="navbar-logo-text">Kings Praise Church</span>
          </button>

          {/* Desktop links */}
          <div className="navbar-desktop">
            {navLinks.map((link) => (
              link.path ? (
                <Link
                  key={link.label}
                  to={link.path}
                  onClick={closeAll}
                  className={linkClass}
                >
                  {link.label}
                </Link>
              ) : (
                <button
                  key={link.label}
                  onClick={() => goToSection(link.section)}
                  className={linkClass}
                >
                  {link.label}
                </button>
              )
            ))}

            {/* More dropdown */}
            <div ref={moreRef} className="navbar-more">
              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className={`navbar-link navbar-more-btn ${moreOpen ? 'navbar-link--active' : ''}`}
                aria-expanded={moreOpen}
                aria-haspopup="true"
              >
                More
                <svg
                  className={`navbar-chevron ${moreOpen ? 'navbar-chevron--open' : ''}`}
                  width="13" height="13" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {moreOpen && (
                <div className="navbar-dropdown">
                  {moreLinks.map((link) => (
                    <Link
                      key={link.label}
                      to={link.path}
                      onClick={closeAll}
                      className="navbar-dropdown-item"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/login" className="navbar-login-link" onClick={closeAll}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" />
              </svg>
              Admin
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="navbar-hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className={`hamburger-line ${mobileOpen ? 'hamburger-line--open' : ''}`} />
            <span className={`hamburger-line ${mobileOpen ? 'hamburger-line--hide' : ''}`} />
            <span className={`hamburger-line ${mobileOpen ? 'hamburger-line--close' : ''}`} />
          </button>
        </div>
      </nav>          {/* Mobile overlay */}
          {mobileOpen && (
            <div className="navbar-mobile-overlay">
              {allLinks.map((link, i) => (
                link.path ? (
                  <Link
                    key={link.label}
                    to={link.path}
                    onClick={closeAll}
                    className="navbar-mobile-link"
                    style={{ animation: `fadeInUp 0.4s ease ${i * 0.06}s both` }}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <button
                    key={link.label}
                    onClick={() => goToSection(link.section)}
                    className="navbar-mobile-link"
                    style={{ animation: `fadeInUp 0.4s ease ${i * 0.06}s both` }}
                  >
                    {link.label}
                  </button>
                )
              ))}
          <Link
            to="/login"
            onClick={closeAll}
            className="navbar-mobile-link navbar-mobile-link--accent"
            style={{ animation: `fadeInUp 0.4s ease ${allLinks.length * 0.06}s both` }}
          >
            Admin
          </Link>
        </div>
      )}
    </>
  );
};

export default Navbar;
