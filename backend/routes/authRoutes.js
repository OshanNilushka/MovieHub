const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Email Regex pattern
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Generate JWT Helper
const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET || 'MovieHubJWTSecret2026_Secure',
    { expiresIn: '30d' }
  );
};

// Register Route
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;
  try {
    // 1. Basic empty field validation
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'සියලුම ක්ෂේත්‍ර පුරවන්න! ❌ (All fields are required!)' });
    }

    const trimmedUsername = username.trim();
    
    // 2. Validate username length
    if (trimmedUsername.length < 3) {
      return res.status(400).json({ message: 'Username එකට අවම වශයෙන් අකුරු 3ක් තිබිය යුතුය! ❌' });
    }

    // 3. Validate email format
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'වලංගු Email ලිපිනයක් ඇතුළත් කරන්න! ❌' });
    }

    // 4. Validate password length
    if (password.length < 6) {
      return res.status(400).json({ message: 'මුරපදයට අවම වශයෙන් අකුරු/ඉලක්කම් 6ක් තිබිය යුතුය! ❌' });
    }

    let userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'Email එක දැනටමත් පාවිච්චි කර ඇත! ❌' });

    // Hash password before saving
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Force role: 'member' to ensure security
    const newUser = new User({ 
      username: trimmedUsername, 
      email, 
      password: hashedPassword, 
      role: 'member' 
    });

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
    // 1. Empty field checks
    if (!email || !password) {
      return res.status(400).json({ message: 'Email එක සහ මුරපදය ඇතුළත් කරන්න! ❌' });
    }

    // 2. Validate email format
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'වලංගු Email ලිපිනයක් ඇතුළත් කරන්න! ❌' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Email එක හෝ මුරපදය වැරදියි! ❌' });
    }

    // Support bcrypt check or plain-text fallback (for seeded or existing accounts)
    let isMatch = false;
    if (user.password.startsWith('$2a$') || user.password.startsWith('$2b$')) {
      isMatch = await bcrypt.compare(password, user.password);
    } else {
      isMatch = user.password === password;
    }

    if (!isMatch) {
      return res.status(400).json({ message: 'Email එක හෝ මුරපදය වැරදියි! ❌' });
    }

    res.status(200).json({
      message: 'Login Successful!',
      token: generateToken(user._id, user.role),
      user: { id: user._id, username: user.username, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;