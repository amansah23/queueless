const Counter = require('../models/Counter');
const Queue = require('../models/Queue');

// Add customer
exports.addCustomer = async (req, res) => {
  try {
    const { name, phone, service } = req.body;

    if (!name || !phone || !service) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const counter = await Counter.findOneAndUpdate(
      { _id: 'queueToken' },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    const token = `Q-${String(counter.seq).padStart(3, '0')}`;

    const customer = await Queue.create({
      name,
      phone,
      service,
      token
    });

    res.status(201).json({
      success: true,
      message: 'Customer added successfully',
      data: customer
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all customers
exports.getCustomers = async (req, res) => {
  try {
    const customers = await Queue.find().sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      count: customers.length,
      data: customers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Track customer
exports.trackCustomer = async (req, res) => {
  try {
    const customer = await Queue.findOne({
      token: req.params.token.toUpperCase()
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Token not found'
      });
    }

    const peopleAhead = customer.status === 'Waiting'
      ? await Queue.countDocuments({
          status: { $in: ['Waiting', 'Serving'] },
          createdAt: { $lt: customer.createdAt }
        })
      : 0;

    res.json({
      success: true,
      data: {
        token: customer.token,
        name: customer.name,
        service: customer.service,
        status: customer.status,
        peopleAhead,
        estimatedWait: peopleAhead * 15
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update status
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['Waiting', 'Serving', 'Completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const customer = await Queue.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    res.json({
      success: true,
      data: customer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete customer
exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Queue.findByIdAndDelete(req.params.id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    res.json({
      success: true,
      message: 'Customer deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};