const mongoose = require('mongoose');

const contactInfoSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    default: 'hello@agency.com'
  },
  phone: {
    type: String,
    required: true,
    default: '+1 (555) 123-4567'
  },
  whatsapp: {
    type: String,
    required: true,
    default: '+15551234567'
  },
  address: {
    type: String,
    required: true,
    default: '100 Creative Way, Design District, NY 10001'
  },
  facebook: {
    type: String,
    default: 'https://facebook.com/agency'
  },
  linkedin: {
    type: String,
    default: 'https://linkedin.com/company/agency'
  },
  instagram: {
    type: String,
    default: 'https://instagram.com/agency'
  }
}, { timestamps: true });

module.exports = mongoose.model('ContactInfo', contactInfoSchema, 'contactInfo');
