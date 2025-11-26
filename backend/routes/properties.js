const express = require('express');
const router = express.Router();
const {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  searchProperties,
} = require('../controllers/propertyController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getAllProperties);
router.get('/search', searchProperties);
router.get('/host/:hostId', getAllProperties);
router.get('/:id', getPropertyById);
router.post('/', protect, authorize('host', 'admin'), upload.array('images', 10), createProperty);
router.put('/:id', protect, updateProperty);
router.delete('/:id', protect, deleteProperty);

module.exports = router;

