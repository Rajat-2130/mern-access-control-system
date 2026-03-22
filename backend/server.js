const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
require('dotenv').config();
const dns =require("dns");
dns.setServers(["1.1.1.1"])

const authRoutes      = require('./routes/auth');
const protectedRoutes = require('./routes/protected');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api',      protectedRoutes);

app.get('/', (req, res) => res.json({ message: 'MERN Auth RBAC API running ✓' }));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong', error: err.message });
});

// ── Seed first admin from .env ───────────────────────────────
const seedAdmin = async () => {
  const User = require('./models/User');

  const exists = await User.findOne({ email: process.env.ADMIN_EMAIL });
  if (exists) {
    console.log('✅ Admin already exists, skipping seed.');
    return;
  }

  await User.create({
    name:     process.env.ADMIN_NAME,
    email:    process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,  // model hashes it automatically
    role:     'admin',
  });

  console.log(`👑 Admin created: ${process.env.ADMIN_EMAIL}`);
};

// ── Connect DB & start ───────────────────────────────────────
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('✅ MongoDB connected');
    await seedAdmin();   // ← runs once, skips if admin already exists
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });