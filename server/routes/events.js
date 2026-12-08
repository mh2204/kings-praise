const express = require('express');
const router = express.Router();
const { supabase, queryData } = require('../utils/supabaseClient');
const { authenticateToken } = require('../middleware/auth');

// GET all events
router.get('/', async (req, res) => {
    const events = await queryData(supabase.from('events').select('*').order('id'));
    res.json(events);
});

// ADD new event (Protected)
router.post('/', authenticateToken, async (req, res) => {
    const { title, date, time, description } = req.body;
    const newEvent = {
        id: Date.now(),
        title,
        date,
        time,
        description
    };

    const savedEvent = await queryData(
        supabase.from('events').insert(newEvent).select().single()
    );
    res.status(201).json(savedEvent);
});

// DELETE event (Protected)
router.delete('/:id', authenticateToken, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id)) {
        return res.status(400).json({ message: 'Invalid event id' });
    }

    const deleted = await queryData(
        supabase.from('events').delete().eq('id', id).select('id')
    );
    if (!deleted.length) return res.status(404).json({ message: 'Event not found' });
    res.json({ message: 'Event deleted' });
});

module.exports = router;
