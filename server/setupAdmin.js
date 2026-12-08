require('dotenv').config();
const bcrypt = require('bcryptjs');
const { supabase, queryData } = require('./utils/supabaseClient');

const setupAdmin = async () => {
    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;
    if (!username || !password) {
        throw new Error('ADMIN_USERNAME and ADMIN_PASSWORD must be configured');
    }

    const admins = await queryData(
        supabase.from('users').select('id').eq('role', 'admin').limit(1)
    );
    if (admins.length) {
        throw new Error('An admin account already exists');
    }

    const passwordHash = await bcrypt.hash(password, 12);
    await queryData(
        supabase.from('users').insert({
            id: Date.now(),
            username,
            password: passwordHash,
            role: 'admin'
        }).select('id').single()
    );
    console.log('Admin account created.');
};

setupAdmin().catch(error => {
    console.error('Unable to create admin account:', error.message);
    process.exitCode = 1;
});
