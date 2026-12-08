import React, { useState, useEffect } from 'react';
import { apiGet, apiPost, apiDelete } from '../../apiConfig';

const EventManager = () => {
    const [events, setEvents] = useState([]);
    const [form, setForm] = useState({ title: '', date: '', time: '', description: '' });

    const fetchEvents = async () => {
        const data = await apiGet('events');
        setEvents(data);
    };

    useEffect(() => { fetchEvents(); }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await apiPost('events', form);
            setForm({ title: '', date: '', time: '', description: '' });
            fetchEvents();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this event?')) return;
        await apiDelete(`events/${id}`);
        fetchEvents();
    };

    return (
        <div className="manager-container">
            <h3>Event Manager</h3>

            <div className="add-form">
                <h4>Add New Event</h4>
                <form onSubmit={handleSubmit}>
                    <input name="title" placeholder="Event Title" value={form.title} onChange={handleChange} required />
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <input name="date" type="date" value={form.date} onChange={handleChange} required style={{ flex: 1 }} />
                        <input name="time" type="time" value={form.time} onChange={handleChange} required style={{ flex: 1 }} />
                    </div>
                    <textarea name="description" placeholder="Description/Details" value={form.description} onChange={handleChange} rows="3"></textarea>
                    <button type="submit" className="btn btn-primary">Add Event</button>
                </form>
            </div>

            <div className="manager-list">
                {events.map(e => (
                    <div key={e.id} className="manager-item">
                        <div style={{ flexGrow: 1 }}>
                            <strong>{e.title}</strong>
                            <div className="text-muted small">{e.date} at {e.time}</div>
                        </div>
                        <button onClick={() => handleDelete(e.id)} className="btn btn-danger btn-sm">Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EventManager;
