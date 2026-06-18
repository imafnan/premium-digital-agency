const express = require('express');
const router = express.Router();
const {
  getFaqs,
  getAllFaqs,
  createFaq,
  updateFaq,
  deleteFaq
} = require('../controllers/faqController');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(getFaqs)
  .post(protect, createFaq);

router.route('/admin')
  .get(protect, getAllFaqs);

router.route('/:id')
  .put(protect, updateFaq)
  .delete(protect, deleteFaq);

module.exports = router;
