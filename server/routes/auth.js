const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { supabase, queryData } = require('../utils/supabaseClient');
const { SECRET_KEY } = require('../middleware/auth');

router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    if (typeof username !== 'string' || typeof password !== 'string') {
        return res.status(400).json({ message: 'Username and password are required' });
    }

    const user = await queryData(
        supabase.from('users')
            .select('id,username,password,role')
            .eq('username', username)
            .maybeSingle()
    );
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: 'Invalid username or password' });
    }

    const token = jwt.sign({ username: user.username, role: user.role }, SECRET_KEY);
    res.json({ token, role: user.role });
});

module.exports = router;
