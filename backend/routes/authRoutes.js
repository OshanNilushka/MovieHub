const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Register Route
router.post('/register', async (req, res) => {
  const { username, email, password, role } = req.body;
  try {
    let userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'Email එක දැනටමත් පාවිච්චි කර ඇත! ❌' });

    const newUser = new User({ username, email, password, role: role || 'member' });
    await newUser.save();
    res.status(201).json({ message: 'User registered successfully! 🎉' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login Route
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || user.password !== password) {
      return res.status(400).json({ message: 'Email එක හෝ මුරපදය වැරදියි! ❌' });
    }
    res.status(200).json({
      message: 'Login Successful!',
      user: { id: user._id, username: user.username, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;