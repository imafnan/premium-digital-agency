const express = require('express');
const router = express.Router();
const {
  submitMessage,
  getMessages,
  markMessageAsRead,
  deleteMessage
} = require('../controllers/messageController');
const { protect } = require('../middleware/auth');

router.route('/')
  .post(submitMessage)
  .get(protect, getMessages);

router.route('/:id/read')
  .put(protect, markMessageAsRead);

router.route('/:id')
  .delete(protect, deleteMessage);

module.exports = router;
