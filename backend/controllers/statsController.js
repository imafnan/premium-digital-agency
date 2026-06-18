const Service = require('../models/Service');
const Project = require('../models/Project');
const TeamMember = require('../models/TeamMember');
const Review = require('../models/Review');
const Message = require('../models/Message');

// @desc    Get dashboard metrics
// @route   GET /api/stats
// @access  Private
exports.getStats = async (req, res) => {
  try {
    const [
      totalServices,
      totalProjects,
      totalTeamMembers,
      totalReviews,
      pendingReviews,
      approvedReviews,
      totalMessages
    ] = await Promise.all([
      Service.countDocuments(),
      Project.countDocuments(),
      TeamMember.countDocuments(),
      Review.countDocuments(),
      Review.countDocuments({ status: 'pending' }),
      Review.countDocuments({ status: 'approved' }),
      Message.countDocuments()
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalServices,
        totalProjects,
        totalTeamMembers,
        totalReviews,
        pendingReviews,
        approvedReviews,
        totalMessages
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
