const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  siteName: {
    type: String,
    required: true,
    default: 'AURA'
  },
  logoText: {
    type: String,
    required: true,
    default: 'AURA'
  },
  aboutText: {
    type: String,
    required: true,
    default: 'We design and build premium digital experiences for forward-thinking brands. Let\'s work together to bring your vision to life.'
  },
  copyright: {
    type: String,
    required: true,
    default: '© 2026 AURA Creative Agency. All rights reserved.'
  }
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema, 'settings');
