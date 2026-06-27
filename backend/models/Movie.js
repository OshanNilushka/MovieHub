const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    posterUrl: {
        type: String,
        required: true // Movie poster එකේ image link එක
    },
    trailerUrl: {
        type: String // Youtube trailer link එකක් දාන්න
    },
    genre: {
        type: [String], // Eg: ['Action', 'Sci-Fi']
        required: true
    },
    rating: {
        type: Number,
        default: 0
    },
    releaseYear: {
        type: Number,
        required: true
    }
}, { timestamps: true }); // Meken autoම movie එක add කරපු වෙලාව (createdAt) හැදෙනවා

module.exports = mongoose.model('Movie', MovieSchema);