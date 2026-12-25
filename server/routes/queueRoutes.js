
const express = require('express');
const router = express.Router();

const {
  addCustomer,
  getCustomers,
  joinPublicQueue,
  trackPublicCustomer,
  updateStatus,
  deleteCustomer
} = require('../controllers/queueController');

const protect = require('../middleware/authMiddleware');

// Public customer routes - no login required
router.post('/public/:slug/join', joinPublicQueue);
router.get('/public/:slug/:token', trackPublicCustomer);

// Shopkeeper routes - JWT required
router.post('/', protect, addCustomer);
router.get('/', protect, getCustomers);
router.patch('/:id/status', protect, updateStatus);
router.delete('/:id', protect, deleteCustomer);

module.exports = router;
