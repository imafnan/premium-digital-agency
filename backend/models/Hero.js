const mongoose = require('mongoose');

const heroSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    default: 'We Craft Digital Masterpieces'
  },
  subtitle: {
    type: String,
    required: true,
    default: 'Creative Agency'
  },
  description: {
    type: String,
    required: true,
    default: 'We are a team of visionary designers, developers, and strategists collaborating to build next-generation websites, products, and brands.'
  },
  buttonText: {
    type: String,
    required: true,
    default: 'Start Project'
  },
  buttonLink: {
    type: String,
    required: true,
    default: '#contact'
  },
  imageUrl: {
    type: String,
    required: true,
    default: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000'
  },
  imagePublicId: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Hero', heroSchema, 'hero');
