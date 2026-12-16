const express = require('express');
const router = express.Router();
const {
  getAllTestimonials,
  getTestimonialById,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  clearAllTestimonials,
} = require('../controllers/testimonialController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getAllTestimonials);
router.delete('/all/clear', protect, clearAllTestimonials);
router.get('/:id', getTestimonialById);
router.post('/', protect, createTestimonial);
router.put('/:id', protect, updateTestimonial);
router.delete('/:id', protect, deleteTestimonial);

module.exports = router;
