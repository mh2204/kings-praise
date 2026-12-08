require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

const eventsRouter = require('./routes/events');
const sermonsRouter = require('./routes/sermons');

const authRouter = require('./routes/auth');
const uploadRouter = require('./routes/upload');
const galleryRouter = require('./routes/gallery');
const contactRouter = require('./routes/contact');
const prayersRouter = require('./routes/prayers');

// Basic Route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to Kings Praise Church API' });
});

app.use('/api/events', eventsRouter);
app.use('/api/sermons', sermonsRouter);
app.use('/api/auth', authRouter);
app.use('/api/upload', uploadRouter);
app.use('/api/gallery', galleryRouter);
app.use('/api/contact', contactRouter);
app.use('/api/prayers', prayersRouter);

app.use((error, req, res, next) => {
    console.error(error);
    if (res.headersSent) return next(error);

    const status = error instanceof multer.MulterError
        ? (error.code === 'LIMIT_FILE_SIZE' ? 413 : 400)
        : (Number.isInteger(error.statusCode) ? error.statusCode : 500);
    res.status(status).json({
        error: status === 500 ? 'Internal server error' : error.message
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
