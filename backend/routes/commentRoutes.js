const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');

// 1. Get all comments for a movie
router.get('/movie/:movieId', async (req, res) => {
  try {
    const comments = await Comment.find({ movie: req.params.movieId }).sort({ createdAt: -1 });
    res.status(200).json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Add a comment to a movie
router.post('/movie/:movieId', async (req, res) => {
  const { content, userId, username } = req.body;
  if (!content || !userId || !username) {
    return res.status(400).json({ message: 'Content, userId, and username are required! ❌' });
  }

  try {
    const newComment = new Comment({
      movie: req.params.movieId,
      user: userId,
      username,
      content
    });
    const savedComment = await newComment.save();
    res.status(201).json(savedComment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 3. Edit a comment
router.put('/:commentId', async (req, res) => {
  const { content, userId } = req.body;
  if (!content || !userId) {
    return res.status(400).json({ message: 'Content and userId are required! ❌' });
  }

  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found! ❌' });
    }

    // Verify ownership
    if (comment.user.toString() !== userId) {
      return res.status(403).json({ message: 'Access Denied! You can only edit your own comments. ❌' });
    }

    comment.content = content;
    const updatedComment = await comment.save();
    res.status(200).json(updatedComment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Delete a comment
router.delete('/:commentId', async (req, res) => {
  const { userId } = req.body; // Expect userId to be passed in request body
  if (!userId) {
    return res.status(400).json({ message: 'userId is required to delete comment! ❌' });
  }

  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found! ❌' });
    }

    // Verify ownership
    if (comment.user.toString() !== userId) {
      return res.status(403).json({ message: 'Access Denied! You can only delete your own comments. ❌' });
    }

    await Comment.findByIdAndDelete(req.params.commentId);
    res.status(200).json({ message: 'Comment deleted successfully! 🗑️' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
