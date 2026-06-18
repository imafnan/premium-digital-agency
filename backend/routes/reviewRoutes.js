const express = require('express');
const router = express.Router();
const {
  getApprovedReviews,
  getAllReviews,
  submitReview,
  updateReviewStatus,
  deleteReview
} = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

router.route('/')
  .get(getApprovedReviews)
  .post(upload.single('photo'), submitReview);

router.route('/admin')
  .get(protect, getAllReviews);

router.route('/:id/status')
  .put(protect, updateReviewStatus);

router.route('/:id')
  .delete(protect, deleteReview);

module.exports = router;
