const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    heading: { type: String, trim: true, default: 'Verified Purchase Experience' },
    quote: { type: String, trim: true, default: 'Clear documentation and prompt registration.' },
    clientName: { type: String, trim: true, default: 'Verified Client' },
    clientRole: { type: String, trim: true, default: 'Home Buyer' },
    neighborhood: { type: String, trim: true, default: 'Coimbatore' },
    transactionType: { type: String, trim: true, default: 'Plot Purchase' },
    image: { type: String, default: '/images/tn_coimbatore_apartment_1794897580466.jpg' },
    clientPhoto: { type: String, default: '/images/client_executive_portrait_1794978948151.jpg' },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 1 },
  },
  { timestamps: true }
);

testimonialSchema.index({ isActive: 1 });
testimonialSchema.index({ order: 1 });

module.exports = mongoose.model('Testimonial', testimonialSchema);
