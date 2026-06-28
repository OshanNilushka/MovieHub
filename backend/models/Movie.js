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
  quality: { type: String, default: 'WEB-DL' }, // WEB-DL, BluRay, HD
  cast: [{ type: String }],
  releaseDate: { type: String },
  streamingUrl: { type: String },
  downloadUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.models.Movie || mongoose.model('Movie', MovieSchema);