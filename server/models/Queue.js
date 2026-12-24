const mongoose = require('mongoose');

const queueSchema = new mongoose.Schema(
  {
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
      required: true,
      enum: ['Haircut', 'Hair Spa', 'Shaving', 'Other']
    },

    token: {
      type: String,
      unique: true
    },

    status: {
      type: String,
      enum: ['Waiting', 'Serving', 'Completed'],
      default: 'Waiting'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Queue', queueSchema);