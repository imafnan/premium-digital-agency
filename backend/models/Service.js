const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  icon: {
    type: String,
    required: true,
    default: 'Code' // default icon representation
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['show', 'hide'],
    default: 'show'
  }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema, 'services');
