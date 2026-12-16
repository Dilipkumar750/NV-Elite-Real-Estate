const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    siteName: { type: String, required: true, trim: true, default: 'NV Elite Project' },
    title: {
      type: String,
      trim: true,
      default: function () {
        return this.siteName ? `DTCP Approved Plot · ${this.siteName}` : 'NV Elite Property';
      },
    },
    priceInLakhs: { type: Number, required: true, default: 1 },
    priceFormatted: {
      type: String,
      default: function () {
        return `₹${((this.priceInLakhs || 1) * 100000).toLocaleString('en-IN')}`;
      },
    },
    location: { type: String, required: true, trim: true, default: 'கிணத்துக்கடவு (Kinathukadavu)' },
    neighborhood: { type: String, trim: true, default: '' },
    type: { type: String, required: true, trim: true, default: 'DTCP Approved Plots' },
    bedrooms: { type: Number, default: 0 },
    bathrooms: { type: Number, default: 0 },
    areaSqFt: { type: Number, required: true, default: 1200 },
    status: { type: String, default: 'For Sale', trim: true },
    featured: { type: Boolean, default: false },
    dtcpApprovedYear: { type: String, trim: true, default: '2024' },
    dtcpNumber: { type: String, trim: true, default: '' },
    surveyNumber: { type: String, trim: true, default: '' },
    availablePlots: { type: String, trim: true, default: '' },
    shortDescription: { type: String, trim: true, default: '' },
    fullDescription: { type: String, trim: true, default: '' },
    highlights: [{ type: String }],
    image: { type: String, default: '/images/tn_gated_community_plots_1794897580657.jpg' },
    images: [{ type: String }],
    listedOrder: { type: Number, default: 1 },
  },
  { timestamps: true }
);

// Index for common queries
propertySchema.index({ location: 1 });
propertySchema.index({ type: 1 });
propertySchema.index({ featured: 1 });
propertySchema.index({ priceInLakhs: 1 });
propertySchema.index({ listedOrder: 1 });

module.exports = mongoose.model('Property', propertySchema);
