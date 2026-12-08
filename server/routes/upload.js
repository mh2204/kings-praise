const express = require('express');
const router = express.Router();
const multer = require('multer');
const { randomUUID } = require('crypto');
const { uploadObject } = require('../utils/storage');
const { authenticateToken } = require('../middleware/auth');

const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/gif', 'image/webp']);
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 },
    fileFilter: (req, file, callback) => {
        if (!allowedTypes.has(file.mimetype)) {
            const error = new Error('Only JPEG, PNG, GIF, and WebP images are allowed');
            error.statusCode = 400;
            return callback(error);
        }
        callback(null, true);
    }
});

router.post('/', authenticateToken, upload.single('image'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No image uploaded' });
    }

    const filePath = await uploadObject(
        randomUUID(),
        req.file.buffer,
        req.file.mimetype
    );
    res.json({ filePath });
});

module.exports = router;
