const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const { protect } = require('../middleware/authMiddleware');

// 1. Get all comments for a movie
router.get('/movie/:movieId', async (req, res) => {
  try {
    const comments = await Comment.find({ movie: req.params.movieId }).sort({ createdAt: -1 });
    res.status(200).json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Add a comment to a movie (Authenticated)
router.post('/movie/:movieId', protect, async (req, res) => {
  const { content } = req.body;
  
  if (!content || content.trim() === '') {
    return res.status(400).json({ message: 'Comment content cannot be empty! ❌' });
  }

  try {
    const newComment = new Comment({
      movie: req.params.movieId,
      user: req.user._id,
      username: req.user.username,
      content: content.trim()
    });
    const savedComment = await newComment.save();
    res.status(201).json(savedComment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 3. Edit a comment (Authenticated & Owner Only)
router.put('/:commentId', protect, async (req, res) => {
  const { content } = req.body;

  if (!content || content.trim() === '') {
    return res.status(400).json({ message: 'Comment content cannot be empty! ❌' });
  }

  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found! ❌' });
    }

    // Verify ownership
    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access Denied! You can only edit your own comments. ❌' });
    }

    comment.content = content.trim();
    const updatedComment = await comment.save();
    res.status(200).json(updatedComment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Delete a comment (Authenticated & Owner Only)
router.delete('/:commentId', protect, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found! ❌' });
    }

    // Verify ownership
    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access Denied! You can only delete your own comments. ❌' });
    }

    await Comment.findByIdAndDelete(req.params.commentId);
    res.status(200).json({ message: 'Comment deleted successfully! 🗑️' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
