const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const { protect, admin } = require('../middleware/authMiddleware');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 1. Get All Registered Users (Admin Only)
router.get('/', protect, admin, async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Get Single User Details (Admin Only)
router.get('/:id', protect, admin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found! ❌' });
    }
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Add New User (Admin Only)
router.post('/add', protect, admin, async (req, res) => {
  const { username, email, password, role } = req.body;

  if (!username || !email || !password || !role) {
    return res.status(400).json({ message: 'සියලුම ක්ෂේත්‍ර පුරවන්න! ❌ (All fields are required!)' });
  }

  const trimmedUsername = username.trim();
  if (trimmedUsername.length < 3) {
    return res.status(400).json({ message: 'Username එකට අවම වශයෙන් අකුරු 3ක් තිබිය යුතුය! ❌' });
  }

  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'වලංගු Email ලිපිනයක් ඇතුළත් කරන්න! ❌' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'මුරපදයට අවම වශයෙන් අකුරු/ඉලක්කම් 6ක් තිබිය යුතුය! ❌' });
  }

  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'මෙම Email එක දැනටමත් ලියාපදිංචි වී ඇත! ❌' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      username: trimmedUsername,
      email,
      password: hashedPassword,
      role
    });

    await newUser.save();
    const savedUser = await User.findById(newUser._id).select('-password');
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Update User Details (Admin Only)
router.put('/update/:id', protect, admin, async (req, res) => {
  const { username, email, password, role } = req.body;

  if (!username || !email || !role) {
    return res.status(400).json({ message: 'Username, Email සහ Role අනිවාර්ය වේ! ❌' });
  }

  const trimmedUsername = username.trim();
  if (trimmedUsername.length < 3) {
    return res.status(400).json({ message: 'Username එකට අවම වශයෙන් අකුරු 3ක් තිබිය යුතුය! ❌' });
  }

  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'වලංගු Email ලිපිනයක් ඇතුළත් කරන්න! ❌' });
  }

  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User හමු නොවීය! ❌' });
    }

    const emailInUse = await User.findOne({ email, _id: { $ne: req.params.id } });
    if (emailInUse) {
      return res.status(400).json({ message: 'මෙම Email එක දැනටමත් වෙනත් අයෙකු විසින් භාවිතා කරයි! ❌' });
    }

    user.username = trimmedUsername;
    user.email = email;
    user.role = role;

    if (password && password.trim() !== '') {
      if (password.length < 6) {
        return res.status(400).json({ message: 'මුරපදයට අවම වශයෙන් අකුරු/ඉලක්කම් 6ක් තිබිය යුතුය! ❌' });
      }
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    await user.save();
    const updatedUser = await User.findById(user._id).select('-password');
    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Delete User (Admin Only - Self Deletion Protected)
router.delete('/delete/:id', protect, admin, async (req, res) => {
  if (req.params.id === req.user._id.toString()) {
    return res.status(400).json({ message: 'ඔබේම Admin ගිණුම මැකීමට නොහැක! ❌ (Self deletion is blocked!)' });
  }

  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User හමු නොවීය! ❌' });
    }

    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'User deleted successfully! 🗑️' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
