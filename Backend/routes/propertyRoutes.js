const express = require('express');
const router = express.Router();
const {
  getAllProperties,
  getFeaturedProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  clearAllProperties,
} = require('../controllers/propertyController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.get('/', getAllProperties);
router.get('/featured', getFeaturedProperties);
router.delete('/all/clear', protect, clearAllProperties);
router.get('/:id', getPropertyById);

// Protected (Admin) routes
router.post('/', protect, createProperty);
router.put('/:id', protect, updateProperty);
router.delete('/:id', protect, deleteProperty);

module.exports = router;
