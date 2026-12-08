const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../utils/fileHandler');
const { authenticateToken } = require('../middleware/auth');

// GET all prayer requests (admin only)
router.get('/', authenticateToken, (req, res) => {
    const data = readData();
    res.json(data.prayerRequests || []);
});

// POST new prayer request (public — anyone can submit)
router.post('/', (req, res) => {
    const { name, request, anonymous } = req.body;

    if (!request) {
        return res.status(400).json({ error: 'Prayer request is required' });
    }

    const db = readData();
    if (!db.prayerRequests) {
        db.prayerRequests = [];
    }

    const newRequest = {
        id: Date.now(),
        name: anonymous ? 'Anonymous' : (name || 'Anonymous'),
        request,
        anonymous: !!anonymous,
        date: new Date().toISOString(),
        prayed: 0
    };

    db.prayerRequests.push(newRequest);
    if (writeData(db)) {
        res.status(201).json(newRequest);
    } else {
        res.status(500).json({ error: 'Error saving prayer request' });
    }
});



// PATCH update prayer request status (admin only)
router.patch('/:id', authenticateToken, (req, res) => {
    const db = readData();
    if (!db.prayerRequests) {
        return res.status(404).json({ error: 'No prayer requests found' });
    }

    const id = parseInt(req.params.id);
    const prayer = db.prayerRequests.find(p => p.id === id);

    if (!prayer) {
        return res.status(404).json({ error: 'Prayer request not found' });
    }

    const { status } = req.body;
    if (status) prayer.status = status;
    prayer.updatedAt = new Date().toISOString();

    if (writeData(db)) {
        res.json(prayer);
    } else {
        res.status(500).json({ error: 'Error updating prayer request' });
    }
});

// DELETE prayer request (protected — admin only)
router.delete('/:id', authenticateToken, (req, res) => {
    const db = readData();
    if (!db.prayerRequests) {
        return res.status(404).json({ error: 'No prayer requests found' });
    }

    const id = parseInt(req.params.id);
    const initialLength = db.prayerRequests.length;
    db.prayerRequests = db.prayerRequests.filter(p => p.id !== id);

    if (db.prayerRequests.length < initialLength) {
        writeData(db);
        res.json({ message: 'Prayer request deleted' });
    } else {
        res.status(404).json({ error: 'Prayer request not found' });
    }
});

module.exports = router;
