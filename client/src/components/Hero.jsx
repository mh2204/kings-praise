import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    // Staggered entrance animation
    const els = [labelRef.current, titleRef.current, subtitleRef.current, ctaRef.current];
    const timeouts = els.map((el, i) => {
      if (!el) return null;
      return setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 200 + i * 250);
    });
    return () => timeouts.forEach(t => t && clearTimeout(t));
  }, []);

  return (
    <section className="hero" id="hero">
      {/* Background image */}
      <div className="hero-bg" />

      {/* Gradient overlay */}
      <div className="hero-overlay" />

      <div className="hero-content text-center">
        <span ref={labelRef} className="hero-eyebrow">
          Welcome to
        </span>

        <h1 ref={titleRef} className="hero-title">
          Kings Praise
          <br />
          Church
        </h1>

        <p ref={subtitleRef} className="hero-subtitle">
          A Place of Joyful Worship and Grace
        </p>

        <a
          ref={ctaRef}
          href="#services"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="hero-cta"
        >
          Join Us This Sunday
        </a>
      </div>
    </section>
  );
};

export default Hero;
