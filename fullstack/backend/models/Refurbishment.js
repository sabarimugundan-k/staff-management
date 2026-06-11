const mongoose = require('mongoose');
const crypto = require('crypto');

const refurbishmentSchema = new mongoose.Schema(
  {
    deviceId: {
      type: String,
      unique: true,
      default: () => `DEV-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
    },
    deviceType: {
      type: String,
      trim: true,
    },
    brand: {
      type: String,
      trim: true,
    },
    model: {
      type: String,
      trim: true,
    },
    serialNumber: {
      type: String,
      trim: true,
    },
    condition: {
      type: String,
      enum: ['Good', 'Fair', 'Poor', 'Damaged'],
    },
    repairCost: {
      type: Number,
      default: 0,
      min: 0,
    },
    status: {
      type: String,
      enum: [
        'Inspection',
        'Device Intake',
        'Testing',
        'Repair Evaluation',
        'Quality Check',
        'Refurbished Inventory',
        'Resale',
      ],
      default: 'Inspection',
    },
    stage: {
      type: String,
      enum: [
        'Inspection',
        'Device Intake',
        'Testing',
        'Repair Evaluation',
        'Quality Check',
        'Refurbished Inventory',
        'Resale',
      ],
      default: 'Inspection',
    },
    estResaleValue: {
      type: Number,
      default: 0,
      min: 0,
    },
    resalePrice: {
      type: Number,
      default: 0,
      min: 0,
    },
    resaleDate: {
      type: Date,
    },
    resold: {
      type: Boolean,
      default: false,
    },
    customerSource: {
      type: String,
      trim: true,
    },
    rejectionReason: {
      type: String,
      trim: true,
    },
    notes: {
      type: String,
      trim: true,
    },
    receivedDate: {
      type: Date,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    images: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Refurbishment', refurbishmentSchema);
