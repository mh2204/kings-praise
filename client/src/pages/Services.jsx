import React, { useState, useEffect } from 'react';
import { fetchContent } from '../apiConfig';
import LoadingSpinner from '../components/LoadingSpinner';

const Services = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchContent('events')
            .then(data => setEvents(data))
            .catch(err => {
                console.error('Error fetching events:', err);
                setError('Failed to load events. Please try again later.');
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="page-container">
            <div className="page-header text-center">
                <h1>Services & Events</h1>
                <p>Join us for worship and fellowship.</p>
            </div>

            <section className="section container">
                <div className="services-schedule text-center">
                    <h2>Order of Service</h2>
                    <div className="service-grid" style={{ alignItems: 'flex-start' }}>
                        <div className="service-card" style={{ textAlign: 'left' }}>
                            <h3 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Sunday Service</h3>
                            <ul style={{ listStyleType: 'none', padding: 0, margin: 0, lineHeight: '1.8' }}>
                                <li><strong>10:00 AM – 11:00 AM:</strong> Prayer & Intercession</li>
                                <li><strong>11:00 AM – 11:15 AM:</strong> Praise</li>
                                <li><strong>11:15 AM – 12:00 PM:</strong> Bible Study</li>
                                <li><strong>12:00 PM – 12:50 PM:</strong> Praise & Worship</li>
                                <li><strong>12:50 PM – 1:30 PM:</strong> Presentations, Announcements, Testimonies & Welcoming of Visitors</li>
                                <li><strong>1:30 PM – 2:30 PM:</strong> The Word of GOD</li>
                            </ul>
                        </div>
                        <div className="service-card" style={{ textAlign: 'left' }}>
                            <h3 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Weekly Service</h3>
                            <ul style={{ listStyleType: 'none', padding: 0, margin: 0, lineHeight: '1.8' }}>
                                <li><strong>Wednesday:</strong> Fellowship (2:00 PM – 4:00 PM)</li>
                                <li><strong>Thursday:</strong> Home Fellowship / Evangelism</li>
                                <li><strong>Friday:</strong> Worship Friday (7:00 PM – 9:00 PM)</li>
                                <li><strong>Saturday:</strong> Praise & Worship & Choir Practice</li>
                            </ul>
                            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                                <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>KESHA</h3>
                                <p style={{ fontWeight: '500' }}>
                                    On Friday and Saturday of Every third week of the Month.<br/>
                                    <strong>Welcome!</strong>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="events-section mt-4">
                    <h2 className="text-center">Upcoming Events</h2>
                    {loading ? (
                        <LoadingSpinner message="Loading events..." />
                    ) : error ? (
                        <div className="text-center" style={{ padding: '2rem', color: '#dc3545' }}>
                            <p>{error}</p>
                        </div>
                    ) : (
                        <div className="highlights-grid">
                            {events.length > 0 ? (
                                events.map(event => (
                                    <div key={event.id} className="highlight-card">
                                        <div className="event-date">
                                            <span className="date-icon">{new Date(event.date).getDate()}</span>
                                            <span className="month-icon">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                                        </div>
                                        <h3>{event.title}</h3>
                                        <p className="event-time">{event.time}</p>
                                        <p>{event.description}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center">No upcoming events at the moment.</p>
                            )}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Services;
