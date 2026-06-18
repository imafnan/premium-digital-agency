const Review = require('../models/Review');
const { uploadToCloudinaryOrLocal, deleteFromStorage } = require('../middleware/upload');

const DEFAULT_REVIEWS = [
  {
    clientName: 'Alexander Wright',
    companyName: 'FintechFlow',
    position: 'Chief Product Officer',
    reviewMessage: 'AURA delivered a product that exceeded our expectations. The attention to detail and animations are state of the art. Highly recommended!',
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200',
    status: 'approved'
  },
  {
    clientName: 'Sophia Loren',
    companyName: 'Stellar Retail',
    position: 'Marketing Director',
    reviewMessage: 'Working with this agency was a breeze. They revamped our brand identity and landing pages, resulting in a 40% increase in conversions.',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200',
    status: 'approved'
  },
  {
    clientName: 'David Kojo',
    companyName: 'Apex SaaS',
    position: 'Founder & CEO',
    reviewMessage: 'Outstanding designs and ultra-clean Next.js development. The team moves extremely fast and communicates flawlessly.',
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200',
    status: 'approved'
  }
];

const seedReviewsIfEmpty = async () => {
  const count = await Review.countDocuments();
  if (count === 0) {
    await Review.insertMany(DEFAULT_REVIEWS);
    console.log('Seeded default approved reviews.');
  }
};

// @desc    Get approved reviews (Public)
// @route   GET /api/reviews
// @access  Public
exports.getApprovedReviews = async (req, res) => {
  try {
    await seedReviewsIfEmpty();
    const reviews = await Review.find({ status: 'approved' });
    res.status(200).json({ success: true, count: reviews.length, data: reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all reviews grouped/listed for admin dashboard (Admin)
// @route   GET /api/reviews/admin
// @access  Private
exports.getAllReviews = async (req, res) => {
  try {
    await seedReviewsIfEmpty();
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: reviews.length, data: reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Submit a review (Public Form)
// @route   POST /api/reviews
// @access  Public
exports.submitReview = async (req, res) => {
  try {
    const { clientName, companyName, position, reviewMessage } = req.body;

    if (!clientName || !companyName || !position || !reviewMessage) {
      return res.status(400).json({ success: false, message: 'All text fields are required' });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Client photo is required' });
    }

    const uploadResult = await uploadToCloudinaryOrLocal(req.file, req);

    const review = await Review.create({
      clientName,
      companyName,
      position,
      reviewMessage,
      photoUrl: uploadResult.url,
      photoPublicId: uploadResult.publicId,
      status: 'pending' // Default to pending
    });

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully. It is currently pending approval.',
      data: review
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update review status (Approve / Reject / Hide)
// @route   PUT /api/reviews/:id/status
// @access  Private
exports.updateReviewStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // 'approved', 'hidden', 'pending', etc.

  try {
    if (!['pending', 'approved', 'hidden', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status type' });
    }

    const review = await Review.findById(id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    review.status = status;
    await review.save();

    res.status(200).json({ success: true, message: `Review status updated to ${status}`, data: review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private
exports.deleteReview = async (req, res) => {
  const { id } = req.params;

  try {
    const review = await Review.findById(id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    if (review.photoPublicId) {
      await deleteFromStorage(review.photoPublicId);
    }

    await review.deleteOne();

    res.status(200).json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
