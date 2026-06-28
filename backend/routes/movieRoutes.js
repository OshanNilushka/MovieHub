const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');
const { protect, admin } = require('../middleware/authMiddleware');

// 1. Get All Movies
router.get('/', async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 }); // අලුත්ම ඒවා උඩට එනවා
    res.status(200).json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Input Validation Helper for Movie operations
const validateMovieInputs = (data) => {
  const errors = [];
  const { title, description, posterUrl, releaseYear, rating, trailerUrl, streamingUrl, downloadUrl } = data;

  if (!title || title.trim() === '') {
    errors.push("Movie Title is required! ❌");
  }
  if (!description || description.trim() === '') {
    errors.push("Movie Description is required! ❌");
  }
  
  if (!posterUrl || posterUrl.trim() === '') {
    errors.push("Poster URL is required! ❌");
  } else {
    try {
      new URL(posterUrl);
    } catch (_) {
      errors.push("Poster URL is invalid! ❌");
    }
  }

  const yearNum = Number(releaseYear);
  if (isNaN(yearNum) || yearNum < 1880 || yearNum > 2100) {
    errors.push("Release Year must be a number between 1880 and 2100! ❌");
  }

  const ratingNum = Number(rating);
  if (isNaN(ratingNum) || ratingNum < 0 || ratingNum > 10) {
    errors.push("IMDb Rating must be a number between 0.0 and 10.0! ❌");
  }

  const validateOptionalUrl = (urlVal, label) => {
    if (urlVal && urlVal.trim() !== '') {
      try {
        new URL(urlVal);
      } catch (_) {
        errors.push(`${label} is invalid! ❌`);
      }
    }
  };

  validateOptionalUrl(trailerUrl, "Trailer URL");
  validateOptionalUrl(streamingUrl, "Streaming URL");
  validateOptionalUrl(downloadUrl, "Download URL");

  return errors;
};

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

// 2. Add New Movie (Admin Only)
router.post('/add', protect, admin, async (req, res) => {
  const errors = validateMovieInputs(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ message: errors.join(' ') });
  }

  try {
    const newMovie = new Movie(req.body);
    const savedMovie = await newMovie.save();
    res.status(201).json(savedMovie);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 3. Update Movie Details (Admin Only)
router.put('/update/:id', protect, admin, async (req, res) => {
  const errors = validateMovieInputs(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ message: errors.join(' ') });
  }

  try {
    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updatedMovie) {
      return res.status(404).json({ message: "Movie not found! ❌" });
    }
    res.status(200).json(updatedMovie);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 4. Delete Movie (Admin Only)
router.delete('/delete/:id', protect, admin, async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: "Movie not found! ❌" });
    }
    await Movie.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Movie deleted successfully! 🗑️' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;