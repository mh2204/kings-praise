import React from 'react';
import { Link } from 'react-router-dom';
import './ServicesSection.css';

const serviceSchedule = [
  { day: 'Sunday Service', time: '10:00 AM – 2:30 PM', desc: 'Prayer, Praise, Worship, and the Word of God' },
  { day: 'Wednesday', time: '2:00 PM – 4:00 PM', desc: 'Fellowship' },
  { day: 'Thursday', time: 'Varies', desc: 'Home Fellowship / Evangelism' },
  { day: 'Friday', time: '7:00 PM – 9:00 PM', desc: 'Worship Friday' },
  { day: 'Saturday', time: 'Morning', desc: 'Praise & Worship & Choir Practice' },
];

const ServicesSection = () => {
  return (
    <section id="services" className="services-section section section--cream">
      <div className="container">
        <div className="services-grid">
          <div className="services-image-col">
            <img
              src="https://images.unsplash.com/photo-1760367121593-97b9a02bbd65?w=800&h=600&fit=crop&q=80"
              alt="African church congregation gathered for worship"
              className="services-image"
            />
          </div>

          <div className="services-content-col">
            <span className="section-eyebrow">Join Us</span>
            <h2 className="section-title">Weekly Services</h2>

            <div className="services-list">
              {serviceSchedule.map(service => (
                <div key={service.day} className="service-item">
                  <h3 className="service-item-day">{service.day}</h3>
                  <p className="service-item-time">{service.time}</p>
                  <p className="service-item-desc">{service.desc}</p>
                </div>
              ))}
            </div>

            <Link to="/events" className="services-view-all">
              View Full Calendar &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
