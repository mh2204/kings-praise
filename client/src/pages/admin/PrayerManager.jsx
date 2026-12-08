import React, { useState, useEffect } from 'react';
import { apiGet, apiDelete } from '../../apiConfig';

const STATUS_OPTIONS = [
    { key: 'new', label: 'New' },
    { key: 'praying', label: 'Praying' },
    { key: 'resolved', label: 'Resolved' },
];

const STATUS_COLORS = {
    new: '#C8923A',
    praying: '#4A90D9',
    resolved: '#28A745',
};

const PrayerManager = () => {
    const [prayers, setPrayers] = useState([]);
    const [filter, setFilter] = useState('all');

    const fetchPrayers = async () => {
        const data = await apiGet('prayers');
        setPrayers(data);
    };

    useEffect(() => { fetchPrayers(); }, []);

    const handleDelete = async (id) => {
        if (!confirm('Delete this prayer request?')) return;
        await apiDelete(`prayers/${id}`);
        fetchPrayers();
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            const token = localStorage.getItem('token');
            await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/prayers/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({ status: newStatus }),
            });
            fetchPrayers();
        } catch (err) {
            console.error('Failed to update status:', err);
        }
    };

    const filtered = filter === 'all'
        ? prayers
        : prayers.filter(p => (p.status || 'new') === filter);

    const counts = {
        all: prayers.length,
        new: prayers.filter(p => (p.status || 'new') === 'new').length,
        praying: prayers.filter(p => p.status === 'praying').length,
        resolved: prayers.filter(p => p.status === 'resolved').length,
    };

    return (
        <div className="manager-container">
            <h3>Prayer Requests</h3>

            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                {STATUS_OPTIONS.map(s => (
                    <button
                        key={s.key}
                        onClick={() => setFilter(s.key)}
                        style={{
                            padding: '6px 14px',
                            borderRadius: '20px',
                            border: filter === s.key ? 'none' : '1px solid #ddd',
                            background: filter === s.key ? STATUS_COLORS[s.key] : '#f5f5f5',
                            color: filter === s.key ? 'white' : '#666',
                            cursor: 'pointer',
                            fontSize: '0.85rem',
                            fontWeight: '500',
                            transition: 'all 0.2s',
                        }}
                    >
                        {s.label} ({counts[s.key]})
                    </button>
                ))}
            </div>

            <div className="manager-list">
                {filtered.length > 0 ? filtered.map(p => (
                    <div key={p.id} className="manager-item" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'flex-start' }}>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                    <strong>{p.name || 'Anonymous'}</strong>
                                    <span style={{
                                        fontSize: '0.75rem',
                                        padding: '2px 8px',
                                        borderRadius: '12px',
                                        background: STATUS_COLORS[p.status || 'new'] + '20',
                                        color: STATUS_COLORS[p.status || 'new'],
                                        fontWeight: '600',
                                    }}>
                                        {p.status || 'new'}
                                    </span>
                                </div>
                                <div className="text-muted small">
                                    {new Date(p.date).toLocaleDateString()}
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                                <select
                                    value={p.status || 'new'}
                                    onChange={(e) => handleStatusChange(p.id, e.target.value)}
                                    style={{
                                        padding: '4px 8px',
                                        borderRadius: '6px',
                                        border: '1px solid #ddd',
                                        fontSize: '0.8rem',
                                        cursor: 'pointer',
                                    }}
                                >
                                    {STATUS_OPTIONS.map(s => (
                                        <option key={s.key} value={s.key}>{s.label}</option>
                                    ))}
                                </select>
                                <button onClick={() => handleDelete(p.id)} className="btn btn-danger btn-sm">Delete</button>
                            </div>
                        </div>
                        <p style={{ margin: '0.75rem 0 0', color: '#555', lineHeight: '1.6', width: '100%' }}>{p.request}</p>
                    </div>
                )) : (
                    <p className="text-muted">No prayer requests{filter !== 'all' ? ` with status "${filter}"` : ''}.</p>
                )}
            </div>
        </div>
    );
};

export default PrayerManager;
