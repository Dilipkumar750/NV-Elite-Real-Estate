require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const { errorHandler, notFound } = require('./middleware/errorMiddleware');

// Route imports
const authRoutes       = require('./routes/authRoutes');
const propertyRoutes   = require('./routes/propertyRoutes');
const testimonialRoutes = require('./routes/testimonialRoutes');
const galleryRoutes    = require('./routes/galleryRoutes');
const uploadRoutes     = require('./routes/uploadRoutes');

// Models
const Admin         = require('./models/Admin');
const Property      = require('./models/Property');
const GalleryItem   = require('./models/GalleryItem');
const Testimonial   = require('./models/Testimonial');
const Media         = require('./models/Media');

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({
  origin: true, // Allow all origins in development
  credentials: true,
}));

app.use(express.json({ limit: '10mb', type: ['application/json', 'text/plain', '*/*+json'] }));
app.use(express.urlencoded({ extended: true }));

// Ensure req.body is parsed object even if sent as string or non-standard Content-Type
app.use((req, res, next) => {
  if (typeof req.body === 'string' && req.body.trim().startsWith('{')) {
    try {
      req.body = JSON.parse(req.body);
    } catch (e) {
      // continue
    }
  }
  next();
});

// Serve uploaded files (both local and Vercel /tmp)
if (process.env.VERCEL) {
  app.use('/uploads', express.static(path.join('/tmp', 'uploads')));
}
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Helper to ensure default admin exists
const ensureDefaultAdmin = async () => {
  try {
    const existing = await Admin.findOne({ email: 'nvelite1999@gmail.com' });
    if (!existing) {
      await Admin.create({
        name: 'NV Elite Admin',
        email: 'nvelite1999@gmail.com',
        password: 'admin@123',
        role: 'admin',
      });
      console.log('✅ Default admin created → nvelite1999@gmail.com / admin@123');
    }
  } catch (err) {
    // Admin check non-blocking
  }
};

// Ensure database is connected and admin exists before processing requests (required for Vercel serverless)
app.use(async (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    try {
      const conn = await connectDB();
      if (conn) {
        await ensureDefaultAdmin();
      }
    } catch (err) {
      // Non-blocking: resilient controllers fallback gracefully to initialData
    }
  }
  next();
});

// ─── Root & Health Routes ────────────────────────────────────────────────────
app.get('/', (req, res) => {
  const isDbConnected = mongoose.connection.readyState === 1;
  res.status(200).json({
    success: true,
    message: '🚀 NV Elite API is active and running.',
    database: isDbConnected ? 'connected' : 'connecting / disconnected',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      properties: '/api/properties',
      gallery: '/api/gallery',
      testimonials: '/api/testimonials',
      auth: '/api/auth/login',
    },
  });
});

// ─── API Routes ──────────────────────────────────────────────────────────────
app.use('/api/auth',         authRoutes);
app.use('/api/properties',   propertyRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/gallery',      galleryRoutes);
app.use('/api/upload',       uploadRoutes);

// Serve uploaded images persisted in MongoDB (fallback when not on local disk / Vercel /tmp)
app.get('/uploads/:filename', async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return next();
    }
    const media = await Media.findOne({ filename: req.params.filename });
    if (!media || !media.data) {
      return next();
    }
    res.set('Content-Type', media.mimetype || 'image/jpeg');
    res.set('Cache-Control', 'public, max-age=31536000, immutable');
    return res.send(media.data);
  } catch (err) {
    return next(err);
  }
});

// Health check with DB status
app.get('/api/health', (req, res) => {
  const isDbConnected = mongoose.connection.readyState === 1;
  res.json({
    success: true,
    message: 'NV Elite API is running.',
    database: isDbConnected ? 'connected' : 'connecting / disconnected',
    note: isDbConnected
      ? 'MongoDB Atlas is active.'
      : 'To enable full database connectivity on Vercel, allow access from anywhere (0.0.0.0/0) in MongoDB Atlas -> Network Access.',
    env: process.env.NODE_ENV,
  });
});

// ─── 404 & Error handler ─────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Start server ─────────────────────────────────────────────────────────────
const PORT = parseInt(process.env.PORT, 10) || 5000;

const startServer = async () => {
  try {
    const conn = await connectDB();

    if (conn) {
      await ensureDefaultAdmin();

      // Note: Auto-seeding disabled to respect user additions and allow clean collections.
    } else {
      console.warn('⚠️  Server running in offline DB mode until Atlas IP is whitelisted.');
    }

    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 NV Elite API running on http://localhost:${PORT}`);
      console.log(`   Health Check : http://localhost:${PORT}/api/health`);
    });

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`\n❌ PORT ${PORT} IS ALREADY IN USE!`);
        console.error(`👉 Close the process currently using port ${PORT} or run: Get-Process node | Stop-Process -Force\n`);
      } else {
        console.error('Server error:', err);
      }
    });

    // Graceful nodemon / process shutdown to prevent EADDRINUSE
    const shutdown = () => {
      server.close(() => {
        process.exit(0);
      });
    };

    process.on('SIGTERM', shutdown);
    process.on('SIGINT', shutdown);
    process.once('SIGUSR2', () => {
      server.close(() => {
        process.kill(process.pid, 'SIGUSR2');
      });
    });
  } catch (err) {
    console.error('Fatal server start error:', err);
    process.exit(1);
  }
};

startServer();

module.exports = app;
