const express = require('express');
const router = express.Router();
const { supabase, queryData } = require('../utils/supabaseClient');
const { authenticateToken } = require('../middleware/auth');

// GET all sermons
router.get('/', async (req, res) => {
    const sermons = await queryData(supabase.from('sermons').select('*').order('id'));
    res.json(sermons);
});

// ADD new sermon (Protected)
router.post('/', authenticateToken, async (req, res) => {
    const { title, preacher, date, youtubeId, description } = req.body;
    const newSermon = {
        id: Date.now(),
        title,
        preacher,
        date,
        youtubeId,
        description
    };

    const savedSermon = await queryData(
        supabase.from('sermons').insert(newSermon).select().single()
    );
    res.status(201).json(savedSermon);
});

// DELETE sermon (Protected)
router.delete('/:id', authenticateToken, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id)) {
        return res.status(400).json({ message: 'Invalid sermon id' });
    }

    const deleted = await queryData(
        supabase.from('sermons').delete().eq('id', id).select('id')
    );
    if (!deleted.length) return res.status(404).json({ message: 'Sermon not found' });
    res.json({ message: 'Sermon deleted' });
});

module.exports = router;
