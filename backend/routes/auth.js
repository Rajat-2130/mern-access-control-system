const router = require('express').Router();
const jwt    = require('jsonwebtoken');
const User   = require('../models/User');

// ── POST /api/auth/register ──────────────────────────────────
// routes/auth.js — register route
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body; // ← remove 'role' from here

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required.' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Email is already registered.' });
    }

    // ← Always 'user' — role can never be set from registration
    const user = await User.create({ name, email, password, role: 'user' });

    res.status(201).json({ message: 'Registration successful!', user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── POST /api/auth/login ─────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'No account found with this email.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Incorrect password.' });
    }

    // Sign token — embed id & role so middleware can decode without a DB call
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    );

    res.json({
      message: 'Login successful!',
      token,
      user,  // password stripped via toJSON()
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/auth/me  (get current user from token) ──────────
const { verifyToken } = require('../middleware/auth');

router.get('/me', verifyToken, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
