const express = require('express');
const router = express.Router();
const {
  getTeam,
  getAllTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember
} = require('../controllers/teamController');
const { protect } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

router.route('/')
  .get(getTeam)
  .post(protect, upload.single('image'), createTeamMember);

router.route('/admin')
  .get(protect, getAllTeamMembers);

router.route('/:id')
  .put(protect, upload.single('image'), updateTeamMember)
  .delete(protect, deleteTeamMember);

module.exports = router;
