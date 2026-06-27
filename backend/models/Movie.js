const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  posterUrl: { type: String, required: true },
  trailerUrl: { type: String },
  genre: [{ type: String }], // Array of genres (e.g., ['Action', 'Thriller'])
  releaseYear: { type: Number, required: true },
  rating: { type: Number, default: 0 }, // IMDB Rating එක (e.g., 5.8)
  language: { type: String, default: 'English' }, // Sinhala, English, Tamil
  quality: { type: String, default: 'WEB-DL' } // WEB-DL, BluRay, HD
}, { timestamps: true });

module.exports = mongoose.Schema.apps?.Movie || mongoose.model('Movie', MovieSchema);