const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  clientName: {
    type: String,
    required: true
  },
  companyName: {
    type: String,
    required: true
  },
  position: {
    type: String,
    required: true
  },
  photoUrl: {
    type: String,
    required: true
  },
  photoPublicId: {
    type: String,
    default: ''
  },
  reviewMessage: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'hidden'],
    default: 'pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema, 'reviews');
