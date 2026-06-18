const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true
  },
  answer: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['show', 'hide'],
    default: 'show'
  }
}, { timestamps: true });

module.exports = mongoose.model('Faq', faqSchema, 'faqs');
