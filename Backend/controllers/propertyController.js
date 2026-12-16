const mongoose = require('mongoose');
const Property = require('../models/Property');

// @desc  Get all properties (with optional filters)
// @route GET /api/properties
// @access Public
const getAllProperties = async (req, res, next) => {
  try {
    const { location, type, budget, areaRange, sortBy, featured, search } = req.query;

    if (mongoose.connection.readyState === 1) {
      const query = {};

      if (location && location !== 'All') query.location = location;
      if (type && type !== 'All') query.type = type;
      if (featured === 'true') query.featured = true;

      // Budget filter (applies mainly to DTCP plots)
      if (budget && budget !== 'All') {
        if (budget === 'low-1-5')       { query.priceInLakhs = { $gte: 1,  $lte: 5  }; }
        if (budget === 'medium-5-10')   { query.priceInLakhs = { $gt:  5,  $lte: 10 }; }
        if (budget === 'high-10-above') { query.priceInLakhs = { $gt:  10           }; }
      }

      // Area range filter  (matches AREA_OPTIONS in realEstateData.js)
      if (areaRange && areaRange !== 'All') {
        if (areaRange === 'under-700')  { query.areaSqFt = { $lt:   700 }; }
        if (areaRange === '700-1500')   { query.areaSqFt = { $gte:  700, $lte: 1500 }; }
        if (areaRange === '1500-2500')  { query.areaSqFt = { $gte: 1500, $lte: 2500 }; }
        if (areaRange === 'over-2500')  { query.areaSqFt = { $gt:  2500 }; }
      }

      // Text search on title, siteName, shortDescription
      if (search) {
        query.$or = [
          { title:            { $regex: search, $options: 'i' } },
          { siteName:         { $regex: search, $options: 'i' } },
          { shortDescription: { $regex: search, $options: 'i' } },
          { location:         { $regex: search, $options: 'i' } },
        ];
      }

      let sortOption = { listedOrder: 1 };
      if (sortBy === 'price-asc')  sortOption = { priceInLakhs: 1 };
      if (sortBy === 'price-desc') sortOption = { priceInLakhs: -1 };
      if (sortBy === 'newest')     sortOption = { createdAt: -1 };

      const properties = await Property.find(query).sort(sortOption);
      return res.json(properties);
    }

    // Return empty array when DB is offline - NO SEED DATA
    return res.json([]);
  } catch (err) {
    return res.json([]);
  }
};

// @desc  Get featured properties
// @route GET /api/properties/featured
// @access Public
const getFeaturedProperties = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const properties = await Property.find({ featured: true })
        .sort({ listedOrder: 1 })
        .limit(6);
      return res.json(properties);
    }

    return res.json([]);
  } catch (err) {
    return res.json([]);
  }
};

// @desc  Get single property
// @route GET /api/properties/:id
// @access Public
const getPropertyById = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(req.params.id)) {
      const property = await Property.findById(req.params.id);
      if (property) return res.json(property);
    }

    return res.status(404).json({ success: false, message: 'Property not found.' });
  } catch (err) {
    next(err);
  }
};

// @desc  Create property
// @route POST /api/properties
// @access Protected (Admin)
const createProperty = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database is connecting. Please ensure MongoDB Atlas Network Access is set to 0.0.0.0/0 (Allow Access from Anywhere).',
      });
    }

    const data = { ...req.body };
    if (!data.siteName || !data.siteName.trim()) {
      data.siteName = data.title?.trim() || 'NV Elite Project';
    }
    if (!data.title || !data.title.trim()) {
      data.title = `${data.type || 'DTCP Approved Plot'} · ${data.siteName}`;
    }
    if (!data.priceFormatted && data.priceInLakhs) {
      data.priceFormatted = `₹${(data.priceInLakhs * 100000).toLocaleString('en-IN')}`;
    }
    const property = await Property.create(data);
    res.status(201).json({ success: true, data: property });
  } catch (err) {
    next(err);
  }
};

// @desc  Update property
// @route PUT /api/properties/:id
// @access Protected (Admin)
const updateProperty = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (!data.siteName || !data.siteName.trim()) {
      data.siteName = data.title?.trim() || 'NV Elite Project';
    }
    if (!data.title || !data.title.trim()) {
      data.title = `${data.type || 'DTCP Approved Plot'} · ${data.siteName}`;
    }

    let property;
    if (mongoose.Types.ObjectId.isValid(req.params.id)) {
      property = await Property.findByIdAndUpdate(
        req.params.id,
        data,
        { new: true, runValidators: true }
      );
    }
    if (!property) {
      property = await Property.findOneAndUpdate(
        { siteName: data.siteName },
        data,
        { new: true, upsert: true, runValidators: true }
      );
    }
    res.json({ success: true, data: property });
  } catch (err) {
    next(err);
  }
};

// @desc  Delete property
// @route DELETE /api/properties/:id
// @access Protected (Admin)
const deleteProperty = async (req, res, next) => {
  try {
    let property;
    if (mongoose.Types.ObjectId.isValid(req.params.id)) {
      property = await Property.findByIdAndDelete(req.params.id);
    } else {
      property = await Property.findOneAndDelete({ siteName: req.params.id });
    }
    res.json({ success: true, message: 'Property deleted.' });
  } catch (err) {
    next(err);
  }
};

// @desc  Delete all properties (clear seed data)
// @route DELETE /api/properties/all/clear
// @access Protected (Admin)
const clearAllProperties = async (req, res, next) => {
  try {
    await Property.deleteMany({});
    res.json({ success: true, message: 'All properties have been cleared from database.' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllProperties,
  getFeaturedProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  clearAllProperties,
};
