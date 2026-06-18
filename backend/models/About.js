const mongoose = require('mongoose');

const aboutSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    default: 'Pioneering Creative Excellence'
  },
  description: {
    type: String,
    required: true,
    default: 'We combine aesthetics and cutting-edge tech to deliver digital products that stand out. We design with purpose and execute with precision, partnering with startups and enterprises globally.'
  },
  imageUrl: {
    type: String,
    required: true,
    default: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000'
  },
  imagePublicId: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('About', aboutSchema, 'about');
