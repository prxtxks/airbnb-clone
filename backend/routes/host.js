const express = require('express');
const router = express.Router();
const {
  getHostProperties,
  getHostBookings,
  getHostStats,
} = require('../controllers/hostController');
const { protect, authorize } = require('../middleware/auth');

router.get('/properties', protect, authorize('host', 'admin'), getHostProperties);
router.get('/bookings', protect, authorize('host', 'admin'), getHostBookings);
router.get('/stats', protect, authorize('host', 'admin'), getHostStats);

module.exports = router;

