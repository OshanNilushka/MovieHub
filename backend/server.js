const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes Connection
app.use('/api/movies', require('./routes/movieRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/comments', require('./routes/commentRoutes'));

// Test Route
app.get('/', (req, res) => {
    res.send('MovieHub API is running successfully! 🚀');
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully! ✅');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT} 🚀`);
        });
    })
    .catch((err) => {
        console.log('Database Connection Error: ❌', err);
    });