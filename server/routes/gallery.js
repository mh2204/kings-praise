const express = require('express');
const router = express.Router();
const { supabase, queryData } = require('../utils/supabaseClient');
const { deleteObject, getObjectPath } = require('../utils/storage');
const { authenticateToken } = require('../middleware/auth');

// GET all gallery items
router.get('/', async (req, res) => {
    const gallery = await queryData(supabase.from('gallery').select('*').order('id'));
    res.json(gallery);
});

// ADD new photo (Protected)
router.post('/', authenticateToken, async (req, res) => {
    const { title, date, imageUrl, description, category } = req.body;
    const newItem = {
        id: Date.now(),
        title,
        date,
        imageUrl,
        description,
        category: category || null
    };

    const savedItem = await queryData(
        supabase.from('gallery').insert(newItem).select().single()
    );
    res.status(201).json(savedItem);
});

// DELETE photo (Protected)
router.delete('/:id', authenticateToken, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id)) {
        return res.status(400).json({ message: 'Invalid gallery item id' });
    }

    const deleted = await queryData(
        supabase.from('gallery').delete().eq('id', id).select('id,imageUrl').maybeSingle()
    );
    if (!deleted) return res.status(404).json({ message: 'Item not found' });
    const objectPath = getObjectPath(deleted.imageUrl);
    if (objectPath) await deleteObject(objectPath);
    res.json({ message: 'Item deleted' });
});

module.exports = router;
