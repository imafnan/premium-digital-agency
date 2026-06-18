const mongoose = require('mongoose');

const teamMemberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  position: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  imagePublicId: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['show', 'hide'],
    default: 'show'
  }
}, { timestamps: true });

module.exports = mongoose.model('TeamMember', teamMemberSchema, 'teamMembers');
