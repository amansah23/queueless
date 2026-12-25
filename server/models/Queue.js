
const mongoose = require('mongoose');

const queueSchema = new mongoose.Schema(
  {
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Shop',
      required: true,
      index: true
    },

    name: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
      maxlength: 50
    },

    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      match: [/^[0-9]{10}$/, 'Enter a valid 10-digit phone number']
    },

    service: {
      type: String,
      enum: ['Haircut', 'Hair Spa', 'Shaving', 'Other'],
      default: 'Other'
    },

    token: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ['Waiting', 'Serving', 'Completed'],
      default: 'Waiting'
    }
  },
  { timestamps: true }
);

// A token must be unique within its shop.
queueSchema.index({ shopId: 1, token: 1 }, { unique: true });

module.exports = mongoose.model('Queue', queueSchema);
