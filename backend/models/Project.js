const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  imageUrl: {
    type: String,
    required: true
  },
  imagePublicId: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Landing Page Design', 'UI/UX Design', 'Graphic Design'],
    default: 'UI/UX Design'
  },
  status: {
    type: String,
    enum: ['show', 'hide'],
    default: 'show'
  }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema, 'projects');
