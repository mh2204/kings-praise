const express = require('express');
const router = express.Router();
const { supabase, queryData } = require('../utils/supabaseClient');
const { authenticateToken } = require('../middleware/auth');

router.get('/', authenticateToken, async (req, res) => {
    const prayers = await queryData(
        supabase.from('prayer_requests').select('*').order('id')
    );
    res.json(prayers);
});

router.post('/', async (req, res) => {
    const { name, request, anonymous } = req.body;
    if (typeof request !== 'string' || !request.trim()) {
        return res.status(400).json({ error: 'Prayer request is required' });
    }

    const newRequest = {
        id: Date.now(),
        name: anonymous ? 'Anonymous' : (name || 'Anonymous'),
        request: request.trim(),
        anonymous: !!anonymous,
        date: new Date().toISOString(),
        prayed: 0,
        status: 'new'
    };
    const savedRequest = await queryData(
        supabase.from('prayer_requests').insert(newRequest).select().single()
    );
    res.status(201).json(savedRequest);
});

router.patch('/:id', authenticateToken, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id)) {
        return res.status(400).json({ error: 'Invalid prayer request id' });
    }

    const { status } = req.body;
    if (!['new', 'praying', 'resolved'].includes(status)) {
        return res.status(400).json({ error: 'Invalid prayer request status' });
    }

    const updated = await queryData(
        supabase.from('prayer_requests')
            .update({ status, updatedAt: new Date().toISOString() })
            .eq('id', id)
            .select()
            .maybeSingle()
    );
    if (!updated) return res.status(404).json({ error: 'Prayer request not found' });
    res.json(updated);
});

router.delete('/:id', authenticateToken, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id)) {
        return res.status(400).json({ error: 'Invalid prayer request id' });
    }

    const deleted = await queryData(
        supabase.from('prayer_requests').delete().eq('id', id).select('id')
    );
    if (!deleted.length) return res.status(404).json({ error: 'Prayer request not found' });
    res.json({ message: 'Prayer request deleted' });
});

module.exports = router;
