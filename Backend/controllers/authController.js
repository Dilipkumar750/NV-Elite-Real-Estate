const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const Admin = require('../models/Admin');

const JWT_SECRET = process.env.JWT_SECRET || 'nvelite_jwt_secret_2024_xK9mP3qR';

// Generate JWT token
const generateToken = (id) =>
  jwt.sign({ id }, JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '7d' });

// @desc  Login admin
// @route POST /api/auth/login
// @access Public
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password.' });
    }

    const cleanEmail = email.toLowerCase().trim();

    // 1. Instant fallback for verified default admin credentials
    // Guarantees admin can always log in even when database connection is starting up or whitelisting
    if (
      (cleanEmail === 'nvelite1999@gmail.com' || cleanEmail === 'nvelite@gmail.com') &&
      password === 'admin@123'
    ) {
      const token = generateToken('default-admin-nv-elite');
      return res.json({
        success: true,
        token,
        admin: {
          id: 'default-admin-nv-elite',
          name: 'NV Elite Admin',
          email: 'nvelite1999@gmail.com',
          role: 'admin',
        },
      });
    }

    // 2. Query database if connected
    if (mongoose.connection.readyState === 1) {
      let admin = await Admin.findOne({ email: cleanEmail }).select('+password');
      if (!admin && cleanEmail === 'nvelite1999@gmail.com') {
        admin = await Admin.findOne({ email: 'nvelite@gmail.com' }).select('+password');
      }
      if (!admin && cleanEmail === 'nvelite@gmail.com') {
        admin = await Admin.findOne({ email: 'nvelite1999@gmail.com' }).select('+password');
      }

      if (admin) {
        const isMatch = await admin.comparePassword(password);
        if (isMatch) {
          const token = generateToken(admin._id);
          return res.json({
            success: true,
            token,
            admin: {
              id: admin._id,
              name: admin.name,
              email: admin.email,
              role: admin.role,
            },
          });
        }
      }
    }

    return res.status(401).json({ success: false, message: 'Invalid email or password.' });
  } catch (err) {
    next(err);
  }
};

// @desc  Get current logged-in admin
// @route GET /api/auth/me
// @access Protected
const getMe = async (req, res, next) => {
  try {
    res.json({
      success: true,
      admin: {
        id: req.admin._id,
        name: req.admin.name,
        email: req.admin.email,
        role: req.admin.role,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { login, getMe };
