const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie'); // අපි කලින් හදපු Movie Model එක

// 1. GET ALL MOVIES (Database එකේ තියෙන ඔක්කොම movies ටික ගන්න)
router.get('/', async (req, res) => {
    try {
        const movies = await Movie.find();
        res.status(200).json(movies);
    } catch (err) {
        res.status(500).json({ message: 'Server Error', error: err.message });
    }
});

// 2. ADD A NEW MOVIE (Database එකට අලුත් movie එකක් ඇතුල් කරන්න)
router.post('/add', async (req, res) => {
    const { title, description, posterUrl, trailerUrl, genre, releaseYear } = req.body;

    try {
        const newMovie = new Movie({
            title,
            description,
            posterUrl,
            trailerUrl,
            genre,
            releaseYear
        });

        const savedMovie = await newMovie.save();
        res.status(201).json({ message: 'Movie added successfully! 🎬', movie: savedMovie });
    } catch (err) {
        res.status(400).json({ message: 'Error adding movie', error: err.message });
    }
});

module.exports = router;