require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { supabase, queryData } = require('../utils/supabaseClient');

const dataPath = path.join(__dirname, '..', 'data', 'db.json');
const uploadsDirectory = path.join(__dirname, '..', 'uploads');
const bucketName = process.env.SUPABASE_STORAGE_BUCKET || 'gallery';

const detectImageType = (filename, buffer) => {
    const extension = path.extname(filename).toLowerCase();
    const extensionTypes = {
        '.gif': 'image/gif',
        '.jpeg': 'image/jpeg',
        '.jpg': 'image/jpeg',
        '.png': 'image/png',
        '.webp': 'image/webp'
    };
    if (extensionTypes[extension]) return extensionTypes[extension];
    if (buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
        return 'image/png';
    }
    if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
        return 'image/jpeg';
    }
    if (buffer.toString('ascii', 0, 4) === 'RIFF' &&
        buffer.toString('ascii', 8, 12) === 'WEBP') {
        return 'image/webp';
    }
    if (buffer.toString('ascii', 0, 3) === 'GIF') return 'image/gif';
    throw new Error(`Could not detect image type for ${filename}`);
};

const migrateImage = async (imageUrl) => {
    const match = typeof imageUrl === 'string' && imageUrl.match(/^\/?uploads\/([^/]+)$/);
    if (!match) return imageUrl;

    const filename = path.basename(decodeURIComponent(match[1]));
    const filePath = path.join(uploadsDirectory, filename);
    if (!fs.existsSync(filePath)) {
        throw new Error(`Gallery image is missing from server/uploads: ${filename}`);
    }

    const file = fs.readFileSync(filePath);
    const { error } = await supabase.storage.from(bucketName).upload(filename, file, {
        contentType: detectImageType(filename, file),
        upsert: true
    });
    if (error) throw error;

    return supabase.storage.from(bucketName).getPublicUrl(filename).data.publicUrl;
};

const migrateTable = async (table, rows) => {
    if (!rows.length) return;
    await queryData(supabase.from(table).upsert(rows, { onConflict: 'id' }));
    console.log(`Migrated ${rows.length} ${table} row(s).`);
};

const migrate = async () => {
    const oldData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    const gallery = await Promise.all(
        (oldData.gallery || []).map(async item => ({
            ...item,
            imageUrl: await migrateImage(item.imageUrl)
        }))
    );

    await migrateTable('events', oldData.events || []);
    await migrateTable('sermons', oldData.sermons || []);
    await migrateTable('gallery', gallery);
    await migrateTable('prayer_requests', oldData.prayerRequests || []);
    await migrateTable('messages', oldData.messages || []);
    await migrateTable('users', oldData.users || []);
    console.log('Supabase migration complete.');
};

migrate().catch(error => {
    console.error('Supabase migration failed:', error.message);
    process.exitCode = 1;
});
