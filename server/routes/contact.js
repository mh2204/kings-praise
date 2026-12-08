const express = require('express');
const router = express.Router();
const { supabase, queryData } = require('../utils/supabaseClient');

router.post('/', async (req, res) => {
    const { name, email, phone, message, type } = req.body;
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Please provide all fields' });
    }

    const newMessage = {
        id: Date.now(),
        name,
        email,
        phone: phone || null,
        message,
        type: type || 'contact',
        date: new Date().toISOString()
    };
    await queryData(supabase.from('messages').insert(newMessage).select('id').single());
    res.status(201).json({ success: true, message: 'Message sent successfully!' });
});

module.exports = router;
