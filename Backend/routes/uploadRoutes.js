const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const Media = require('../models/Media');

// Local uploads directory (used as local disk storage/cache)
const uploadDir = process.env.VERCEL
  ? path.join('/tmp', 'uploads')
  : path.join(__dirname, '../uploads');

if (!fs.existsSync(uploadDir)) {
  try {
    fs.mkdirSync(uploadDir, { recursive: true });
  } catch (e) {
    // ignore if already created
  }
}

// Use memory storage so we can persist to MongoDB (works across Vercel serverless instances)
// and also write to local disk when available
const storage = multer.memoryStorage();

const buildFilename = (originalname) => {
  const ext = path.extname(originalname).toLowerCase() || '.jpg';
  const cleanName = path.basename(originalname, ext).replace(/[^a-zA-Z0-9]/g, '_') || 'image';
  const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e6);
  return `${cleanName}-${uniqueSuffix}${ext}`;
};

// File validation
const fileFilter = (req, file, cb) => {
  const allowedExts = /\.(jpeg|jpg|png|webp|gif|svg|jfif|avif|bmp)$/i;
  const isImageExt = allowedExts.test(file.originalname);
  const isImageMime =
    file.mimetype.toLowerCase().startsWith('image/') ||
    file.mimetype === 'application/octet-stream';

  if (isImageExt || isImageMime) {
    cb(null, true);
  } else {
    cb(new Error('Only image files (JPG, PNG, WebP, GIF, SVG, AVIF) are allowed.'), false);
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 }, // 15MB limit
  fileFilter,
});

const persistUploadedFile = async (file) => {
  const filename = buildFilename(file.originalname);

  // 1. Save to MongoDB Media collection so Vercel serverless /uploads/:filename always works
  let savedToDb = false;
  if (mongoose.connection.readyState === 1) {
    await Media.create({
      filename,
      mimetype: file.mimetype || 'image/jpeg',
      size: file.size || file.buffer.length,
      data: file.buffer,
    });
    savedToDb = true;
  }

  // 2. Also write to local disk (fast path on local dev, fallback if DB offline locally)
  try {
    await fs.promises.writeFile(path.join(uploadDir, filename), file.buffer);
  } catch (err) {
    if (!savedToDb) {
      throw err;
    }
  }

  return {
    filename,
    size: file.size,
    mimetype: file.mimetype,
    url: `/uploads/${filename}`,
  };
};

// @route   POST /api/upload
// @desc    Upload single image
// @access  Public / Protected
router.post('/', (req, res) => {
  upload.single('image')(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ success: false, message: 'Image size exceeds the 15MB limit.' });
      }
      return res.status(400).json({ success: false, message: `Upload error: ${err.message}` });
    } else if (err) {
      return res.status(400).json({ success: false, message: err.message || 'Invalid image file.' });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded. Please select an image.' });
    }

    try {
      const saved = await persistUploadedFile(req.file);
      res.status(200).json({
        success: true,
        url: saved.url,
        filename: saved.filename,
        size: saved.size,
        mimetype: saved.mimetype,
      });
    } catch (saveErr) {
      res.status(500).json({
        success: false,
        message: saveErr.message || 'Failed to store uploaded image.',
      });
    }
  });
});

// @route   POST /api/upload/multiple
// @desc    Upload multiple images (up to 10)
// @access  Public / Protected
router.post('/multiple', (req, res) => {
  upload.array('images', 10)(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ success: false, message: 'One or more images exceed the 15MB limit.' });
      }
      return res.status(400).json({ success: false, message: `Multiple upload error: ${err.message}` });
    } else if (err) {
      return res.status(400).json({ success: false, message: err.message || 'Invalid image file.' });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'No files uploaded.' });
    }

    try {
      const savedFiles = await Promise.all(req.files.map((file) => persistUploadedFile(file)));
      const urls = savedFiles.map((f) => f.url);

      res.status(200).json({
        success: true,
        urls,
        files: savedFiles.map((f) => ({ filename: f.filename, size: f.size, url: f.url })),
      });
    } catch (saveErr) {
      res.status(500).json({
        success: false,
        message: saveErr.message || 'Failed to store uploaded images.',
      });
    }
  });
});

module.exports = router;
