const mongoose = require('mongoose');

const PropertySchema = new mongoose.Schema(
  {
    addr: {
      type: String,
      required: [true, 'Street address is required'],
      trim: true,
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    ask: {
      type: String,
      required: [true, 'Ask price is required'],
    },
    arv: {
      type: String,
      default: '',
    },
    repair: {
      type: String,
      default: '',
    },
    equity: {
      type: String,
      default: '',
    },
    meta: {
      type: String,
      default: '',
    },
    badge: {
      type: String,
      enum: ['none', 'hot', 'new'],
      default: 'none',
    },
    notes: {
      type: String,
      default: '',
    },
    imageUrl: {
      type: String,
      default: '',
    },
    imagePublicId: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Property', PropertySchema);
