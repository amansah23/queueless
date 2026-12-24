const express = require('express');
const router = express.Router();

const {
  addCustomer,
  getCustomers,
  trackCustomer,
  updateStatus,
  deleteCustomer
} = require('../controllers/queueController');

router.post('/', addCustomer);
router.get('/', getCustomers);
router.get('/:token', trackCustomer);
router.patch('/:id/status', updateStatus);
router.delete('/:id', deleteCustomer);

module.exports = router;