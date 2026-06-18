const express = require('express');
const router = express.Router();
const {
  getProjects,
  getAllProjects,
  createProject,
  updateProject,
  deleteProject
} = require('../controllers/projectController');
const { protect } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

router.route('/')
  .get(getProjects)
  .post(protect, upload.single('image'), createProject);

router.route('/admin')
  .get(protect, getAllProjects);

router.route('/:id')
  .put(protect, upload.single('image'), updateProject)
  .delete(protect, deleteProject);

module.exports = router;
