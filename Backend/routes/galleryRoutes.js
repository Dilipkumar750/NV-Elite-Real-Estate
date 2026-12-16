const express = require('express');
const router = express.Router();
const {
  getAllGalleryItems,
  getGalleryItemById,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
  clearAllGalleryItems,
} = require('../controllers/galleryController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getAllGalleryItems);
router.delete('/all/clear', protect, clearAllGalleryItems);
router.get('/:id', getGalleryItemById);
router.post('/', protect, createGalleryItem);
router.put('/:id', protect, updateGalleryItem);
router.delete('/:id', protect, deleteGalleryItem);

module.exports = router;
