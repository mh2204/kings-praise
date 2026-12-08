import React, { useState, useEffect, useMemo } from 'react';
import PublicPage from '../components/PublicPage';
import { fetchContent } from '../apiConfig';
import './Events.css';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function toKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function formatDisplay(date) {
  const d = new Date(date + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
}

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const today = new Date();
  const [viewMonth, setViewMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState(toKey(today));

  useEffect(() => {
    fetchContent('events')
      .then(data => setEvents(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const eventsByDate = useMemo(() => {
    const map = {};
    for (const event of events) {
      const key = event.date || event.eventDate;
      if (!map[key]) map[key] = [];
      map[key].push(event);
    }
    return map;
  }, [events]);

  const selectedEvents = eventsByDate[selectedDate] || [];

  const upcoming = useMemo(() => {
    const todayKey = toKey(new Date());
    return events.filter(e => (e.date || e.eventDate) >= todayKey).slice(0, 6);
  }, [events]);

  const cells = useMemo(() => {
    const firstDay = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1);
    const startOffset = firstDay.getDay();
    const start = new Date(viewMonth);
    start.setDate(1 - startOffset);
    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [viewMonth]);

  const changeMonth = (delta) => {
    setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + delta, 1));
  };

  return (
    <PublicPage
      label="Events"
      eyebrow="Stay Connected"
      title="Church Calendar"
      description="Everything happening at Kings Praise Church. Select a date to see what's on."
    >
      {loading ? (
        <div className="events-loading">
          <div className="events-spinner" />
        </div>
      ) : (
        <div className="events-layout">
          {/* Calendar */}
          <div className="events-calendar-col">
            <div className="events-calendar">
              <div className="events-calendar-nav">
                <button onClick={() => changeMonth(-1)} className="events-calendar-nav-btn" aria-label="Previous month">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <span className="events-calendar-month">
                  {MONTHS[viewMonth.getMonth()]} {viewMonth.getFullYear()}
                </span>
                <button onClick={() => changeMonth(1)} className="events-calendar-nav-btn" aria-label="Next month">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>

              <div className="events-calendar-weekdays">
                {WEEKDAYS.map(day => (
                  <div key={day} className="events-calendar-weekday">{day}</div>
                ))}
              </div>

              <div className="events-calendar-grid">
                {cells.map(date => {
                  const key = toKey(date);
                  const inMonth = date.getMonth() === viewMonth.getMonth();
                  const isSelected = key === selectedDate;
                  const isToday = key === toKey(today);
                  const hasEvents = !!eventsByDate[key];
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        setSelectedDate(key);
                        if (date.getMonth() !== viewMonth.getMonth()) {
                          setViewMonth(new Date(date.getFullYear(), date.getMonth(), 1));
                        }
                      }}
                      className={`events-calendar-day ${inMonth ? '' : 'events-calendar-day--outside'} ${isSelected ? 'events-calendar-day--selected' : ''}`}
                    >
                      <span className={isToday && !isSelected ? 'events-calendar-day-today' : ''}>
                        {date.getDate()}
                      </span>
                      {hasEvents && (
                        <span className={`events-calendar-dot ${isSelected ? 'events-calendar-dot--selected' : ''}`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <h2 className="events-section-title">{formatDisplay(selectedDate)}</h2>
            {selectedEvents.length > 0 ? (
              <div className="events-list">
                {selectedEvents.map(event => (
                  <EventCard key={event.id} event={event} compact />
                ))}
              </div>
            ) : (
              <p className="events-empty">No events scheduled on this day.</p>
            )}
          </div>

          {/* Upcoming events */}
          <div className="events-upcoming-col">
            <h2 className="events-section-title">Upcoming Events</h2>
            {upcoming.length > 0 ? (
              <div className="events-list">
                {upcoming.map(event => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <p className="events-empty">No upcoming events scheduled yet.</p>
            )}
          </div>
        </div>
      )}
    </PublicPage>
  );
};

function EventCard({ event, compact = false }) {
  const eventDate = event.date || event.eventDate;
  const date = new Date(eventDate + 'T00:00:00');
  return (
    <div className="event-card">
      <div className="event-card-date">
        <span className="event-card-day">{date.getDate()}</span>
        <span className="event-card-month">
          {date.toLocaleString('en-US', { month: 'short' })}
        </span>
      </div>
      <div className="event-card-info">
        <h3 className="event-card-title">{event.title}</h3>
        <p className="event-card-meta">
          {event.time && (
            <span className="event-card-time">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
              </svg>
              {event.time}
            </span>
          )}
          {event.location && (
            <span className="event-card-location">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
              </svg>
              {event.location}
            </span>
          )}
        </p>
        {!compact && event.description && (
          <p className="event-card-desc">{event.description}</p>
        )}
      </div>
    </div>
  );
}

export default Events;
