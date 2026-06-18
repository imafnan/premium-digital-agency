const express = require('express');
const router = express.Router();
const {
  getServices,
  getAllServices,
  createService,
  updateService,
  deleteService
} = require('../controllers/serviceController');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(getServices)
  .post(protect, createService);

router.route('/admin')
  .get(protect, getAllServices);

router.route('/:id')
  .put(protect, updateService)
  .delete(protect, deleteService);

module.exports = router;
