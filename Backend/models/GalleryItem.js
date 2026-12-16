const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, default: 'NV Elite Showcase' },
    category: { type: String, trim: true, default: 'Plots' },
    location: { type: String, trim: true, default: 'Coimbatore, Tamil Nadu' },
    statusLabel: { type: String, trim: true, default: 'For Sale' },
    specs: { type: String, trim: true, default: 'DTCP Approved' },
    image: { type: String, default: '/images/tn_ecr_coastal_villa_1794897579491.jpg' },
    caption: { type: String, trim: true, default: '' },
    order: { type: Number, default: 1 },
  },
  { timestamps: true }
);

gallerySchema.index({ category: 1 });
gallerySchema.index({ order: 1 });

module.exports = mongoose.model('GalleryItem', gallerySchema);
