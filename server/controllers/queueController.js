
const Counter = require('../models/Counter');
const Queue = require('../models/Queue');
const Shop = require('../models/Shop');

// Generate unique token for a shop
const generateToken = async (shop) => {
  const counter = await Counter.findOneAndUpdate(
    { _id: `queue_${shop._id}` },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  return `Q-${shop.slug.toUpperCase()}-${String(counter.seq).padStart(3, '0')}`;
};

// Add customer from shopkeeper dashboard
exports.addCustomer = async (req, res) => {
  try {
    const name = req.body.name?.trim();
    const phone = req.body.phone;

    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Name and phone number are required'
      });
    }

    if (name.length > 50) {
      return res.status(400).json({
        success: false,
        message: 'Name cannot exceed 50 characters'
      });
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      return res.status(400).json({
        success: false,
        message: 'Enter a valid 10-digit phone number'
      });
    }

    const token = await generateToken(req.shop);

    const customer = await Queue.create({
      shopId: req.shop._id,
      name,
      phone,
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
      message: 'Unable to add customer'
    });
  }
};


// Get only logged-in shopkeeper's customers
exports.getCustomers = async (req, res) => {
  try {
    const customers = await Queue.find({
      shopId: req.shop._id
    }).sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      count: customers.length,
      data: customers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Unable to fetch customers'
    });
  }
};


// Public customer joins queue using shop QR
exports.joinPublicQueue = async (req, res) => {
  try {
    const name = req.body.name?.trim();
    const phone = req.body.phone;
    const { slug } = req.params;

    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Name and phone number are required'
      });
    }

    if (name.length > 50) {
      return res.status(400).json({
        success: false,
        message: 'Name cannot exceed 50 characters'
      });
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      return res.status(400).json({
        success: false,
        message: 'Enter a valid 10-digit phone number'
      });
    }

    const shop = await Shop.findOne({ slug });

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: 'Shop not found'
      });
    }

    const token = await generateToken(shop);

    const customer = await Queue.create({
      shopId: shop._id,
      name,
      phone,
      token
    });

    res.status(201).json({
      success: true,
      message: 'You have joined the queue!',
      data: {
        token: customer.token,
        name: customer.name,
        status: customer.status,
        shopName: shop.shopName,
        trackingPath: `/shop/${shop.slug}/track/${customer.token}`
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Unable to join queue'
    });
  }
};


// Public tracking - never return phone number
exports.trackPublicCustomer = async (req, res) => {
  try {
    const { slug, token } = req.params;

    const shop = await Shop.findOne({ slug });

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: 'Shop not found'
      });
    }

    const customer = await Queue.findOne({
      shopId: shop._id,
      token: token.toUpperCase()
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Token not found'
      });
    }

    const peopleAhead = customer.status === 'Waiting'
      ? await Queue.countDocuments({
          shopId: shop._id,
          status: { $in: ['Waiting', 'Serving'] },
          createdAt: { $lt: customer.createdAt }
        })
      : 0;

    res.json({
      success: true,
      data: {
        token: customer.token,
        name: customer.name,
        status: customer.status,
        peopleAhead,
        estimatedWait: peopleAhead * 15,
        shopName: shop.shopName
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Unable to track customer'
    });
  }
};


// Get public shop details and current waiting count
exports.getPublicShop = async (req, res) => {
  try {
    const shop = await Shop.findOne({
      slug: req.params.slug
    }).select('shopName slug');

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: 'Shop not found'
      });
    }

    const waitingCount = await Queue.countDocuments({
      shopId: shop._id,
      status: 'Waiting'
    });

    res.json({
      success: true,
      data: {
        shopName: shop.shopName,
        slug: shop.slug,
        waitingCount
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Unable to load shop details'
    });
  }
};


// Update only a customer belonging to this shop
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['Waiting', 'Serving', 'Completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const customer = await Queue.findOneAndUpdate(
      {
        _id: req.params.id,
        shopId: req.shop._id
      },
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
      message: 'Unable to update customer status'
    });
  }
};


// Delete only a customer belonging to this shop
exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Queue.findOneAndDelete({
      _id: req.params.id,
      shopId: req.shop._id
    });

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
      message: 'Unable to delete customer'
    });
  }
};
