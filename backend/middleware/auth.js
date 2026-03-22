const jwt  = require('jsonwebtoken');
const User = require('../models/User');

/**
 * verifyToken
 * Checks the Authorization header for a valid Bearer JWT.
 * If valid, attaches decoded payload to req.user and calls next().
 */
const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    const token   = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch fresh user so role changes take effect immediately
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ message: 'User no longer exists.' });

    req.user = user; // full Mongoose document (password stripped via toJSON)
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token has expired. Please log in again.' });
    }
    res.status(403).json({ message: 'Invalid token.' });
  }
};

/**
 * authorizeRole(...roles)
 * Factory that returns a middleware allowing only the specified roles.
 *
 * Usage:
 *   router.get('/admin', verifyToken, authorizeRole('admin'), handler)
 *   router.get('/any',   verifyToken, authorizeRole('user', 'admin'), handler)
 */
const authorizeRole = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Required role(s): ${roles.join(', ')}. Your role: ${req.user.role}`,
      });
    }
    next();
  };
};

module.exports = { verifyToken, authorizeRole };
