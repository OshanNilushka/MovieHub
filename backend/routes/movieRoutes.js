const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');

// 1. Get All Movies
router.get('/', async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 }); // අලුත්ම ඒවා උඩට එනවා
    res.status(200).json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 1.5. Get Single Movie by ID
router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: "Movie not found! ❌" });
    }
    res.status(200).json(movie);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Add New Movie (Admin විතරයි)
router.post('/add', async (req, res) => {
  const { adminKey } = req.body;
  if (adminKey !== 'SuddasMovieHub2026') {
    return res.status(403).json({ message: "Access Denied! ❌" });
  }
  try {
    const newMovie = new Movie(req.body);
    const savedMovie = await newMovie.save();
    res.status(201).json(savedMovie);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 3. Delete Movie (Dashboard එකෙන් ලේසියෙන්ම මකන්න)
router.delete('/delete/:id', async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Movie deleted successfully! 🗑️' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;