const mongoose = require('mongoose');
const Testimonial = require('../models/Testimonial');

// @desc  Get all active testimonials
// @route GET /api/testimonials
// @access Public
const getAllTestimonials = async (req, res, next) => {
  try {
    const filter = req.query.all === 'true' ? {} : { isActive: true };

    if (mongoose.connection.readyState === 1) {
      const testimonials = await Testimonial.find(filter).sort({ order: 1, createdAt: 1 });
      return res.json(testimonials);
    }

    return res.json([]);
  } catch (err) {
    return res.json([]);
  }
};

// @desc  Get single testimonial
// @route GET /api/testimonials/:id
// @access Public
const getTestimonialById = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(req.params.id)) {
      const testimonial = await Testimonial.findById(req.params.id);
      if (testimonial) return res.json(testimonial);
    }

    return res.status(404).json({ success: false, message: 'Testimonial not found.' });
  } catch (err) {
    next(err);
  }
};

// @desc  Create testimonial
// @route POST /api/testimonials
// @access Protected (Admin)
const createTestimonial = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database is connecting. Please ensure MongoDB Atlas Network Access is set to 0.0.0.0/0 (Allow Access from Anywhere).',
      });
    }

    const data = { ...req.body };
    if (!data.heading || !data.heading.trim()) {
      data.heading = data.clientName ? `${data.clientName}'s Experience` : 'Client Story';
    }
    if (!data.clientName || !data.clientName.trim()) {
      data.clientName = 'Satisfied Homeowner';
    }
    if (!data.quote || !data.quote.trim()) {
      data.quote = 'Great experience with NV Elite with verified documentation and site visit support.';
    }
    const testimonial = await Testimonial.create(data);
    res.status(201).json({ success: true, data: testimonial });
  } catch (err) {
    next(err);
  }
};

// @desc  Update testimonial
// @route PUT /api/testimonials/:id
// @access Protected (Admin)
const updateTestimonial = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (!data.heading || !data.heading.trim()) {
      data.heading = data.clientName ? `${data.clientName}'s Experience` : 'Client Story';
    }

    let testimonial;
    if (mongoose.Types.ObjectId.isValid(req.params.id)) {
      testimonial = await Testimonial.findByIdAndUpdate(
        req.params.id,
        data,
        { new: true, runValidators: true }
      );
    }
    if (!testimonial) {
      testimonial = await Testimonial.findOneAndUpdate(
        { clientName: data.clientName },
        data,
        { new: true, upsert: true, runValidators: true }
      );
    }
    res.json({ success: true, data: testimonial });
  } catch (err) {
    next(err);
  }
};

// @desc  Delete testimonial
// @route DELETE /api/testimonials/:id
// @access Protected (Admin)
const deleteTestimonial = async (req, res, next) => {
  try {
    let testimonial;
    if (mongoose.Types.ObjectId.isValid(req.params.id)) {
      testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    } else {
      testimonial = await Testimonial.findOneAndDelete({ clientName: req.params.id });
    }
    res.json({ success: true, message: 'Testimonial deleted.' });
  } catch (err) {
    next(err);
  }
};

// @desc  Delete all testimonials (clear seed data)
// @route DELETE /api/testimonials/all/clear
// @access Protected (Admin)
const clearAllTestimonials = async (req, res, next) => {
  try {
    await Testimonial.deleteMany({});
    res.json({ success: true, message: 'All testimonials have been cleared from database.' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllTestimonials,
  getTestimonialById,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  clearAllTestimonials,
};
