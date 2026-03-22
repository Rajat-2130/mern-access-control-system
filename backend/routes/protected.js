const router = require('express').Router();
const User   = require('../models/User');
const { verifyToken, authorizeRole } = require('../middleware/auth');

// ── GET /api/dashboard ──────────────────────────────────────
// Accessible by BOTH user and admin
router.get('/dashboard', verifyToken, (req, res) => {
  res.json({
    message: `Welcome to your dashboard, ${req.user.name}!`,
    role: req.user.role,
    email: req.user.email,
  });
});

// ── GET /api/profile ────────────────────────────────────────
// Accessible by BOTH user and admin (own profile data)
router.get('/profile', verifyToken, (req, res) => {
  res.json({ user: req.user });
});

// ── GET /api/admin ──────────────────────────────────────────
// ADMIN ONLY
router.get('/admin', verifyToken, authorizeRole('admin'), (req, res) => {
  res.json({
    message: 'Welcome to the Admin Panel!',
    admin: req.user.name,
  });
});

// ── GET /api/admin/users ─────────────────────────────────────
// ADMIN ONLY — list all users
router.get('/admin/users', verifyToken, authorizeRole('admin'), async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ count: users.length, users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── PATCH /api/admin/users/:id/role ──────────────────────────
// ADMIN ONLY — change a user's role
router.patch('/admin/users/:id/role', verifyToken, authorizeRole('admin'), async (req, res) => {
  try {
    const { role } = req.body;

    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Role must be "user" or "admin".' });
    }

    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password');

    if (!updated) return res.status(404).json({ message: 'User not found.' });

    res.json({ message: `Role updated to "${role}".`, user: updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── DELETE /api/admin/users/:id ──────────────────────────────
// ADMIN ONLY — delete a user
router.delete('/admin/users/:id', verifyToken, authorizeRole('admin'), async (req, res) => {
  try {
    // Prevent admin from deleting themselves
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot delete your own account.' });
    }

    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'User not found.' });

    res.json({ message: 'User deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
