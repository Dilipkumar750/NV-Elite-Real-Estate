const mongoose = require('mongoose');
const GalleryItem = require('../models/GalleryItem');

// @desc  Get all gallery items
// @route GET /api/gallery
// @access Public
const getAllGalleryItems = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }

    if (mongoose.connection.readyState === 1) {
      const items = await GalleryItem.find(filter).sort({ order: 1, createdAt: -1 });
      return res.json(items);
    }

    return res.json([]);
  } catch (err) {
    return res.json([]);
  }
};

// @desc  Get single gallery item
// @route GET /api/gallery/:id
// @access Public
const getGalleryItemById = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(req.params.id)) {
      const item = await GalleryItem.findById(req.params.id);
      if (item) return res.json(item);
    }

    return res.status(404).json({ success: false, message: 'Gallery item not found.' });
  } catch (err) {
    next(err);
  }
};

// @desc  Create gallery item
// @route POST /api/gallery
// @access Protected (Admin)
const createGalleryItem = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database is connecting. Please ensure MongoDB Atlas Network Access is set to 0.0.0.0/0 (Allow Access from Anywhere).',
      });
    }

    const data = { ...req.body };
    if (!data.title || !data.title.trim()) {
      data.title = data.category ? `${data.category} Showcase` : 'NV Elite Showcase';
    }
    const item = await GalleryItem.create(data);
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc  Update gallery item
// @route PUT /api/gallery/:id
// @access Protected (Admin)
const updateGalleryItem = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (!data.title || !data.title.trim()) {
      data.title = data.category ? `${data.category} Showcase` : 'NV Elite Showcase';
    }

    let item;
    if (mongoose.Types.ObjectId.isValid(req.params.id)) {
      item = await GalleryItem.findByIdAndUpdate(
        req.params.id,
        data,
        { new: true, runValidators: true }
      );
    }
    if (!item) {
      item = await GalleryItem.findOneAndUpdate(
        { title: data.title },
        data,
        { new: true, upsert: true, runValidators: true }
      );
    }
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc  Delete gallery item
// @route DELETE /api/gallery/:id
// @access Protected (Admin)
const deleteGalleryItem = async (req, res, next) => {
  try {
    let item;
    if (mongoose.Types.ObjectId.isValid(req.params.id)) {
      item = await GalleryItem.findByIdAndDelete(req.params.id);
    } else {
      item = await GalleryItem.findOneAndDelete({ title: req.params.id });
    }
    res.json({ success: true, message: 'Gallery item deleted.' });
  } catch (err) {
    next(err);
  }
};

// @desc  Delete all gallery items (clear seed data)
// @route DELETE /api/gallery/all/clear
// @access Protected (Admin)
const clearAllGalleryItems = async (req, res, next) => {
  try {
    await GalleryItem.deleteMany({});
    res.json({ success: true, message: 'All gallery items have been cleared from database.' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllGalleryItems,
  getGalleryItemById,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
  clearAllGalleryItems,
};
