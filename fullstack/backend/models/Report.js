const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema(
  {
    reportId: {
      type: String,
      unique: true,
      required: [true, 'Report ID is required'],
      trim: true,
    },
    type: {
      type: String,
      enum: [
        'KPI',
        'Lead',
        'Contract',
        'Revenue',
        'Compliance',
        'Inventory',
        'Waste',
        'Refurbishment',
        'Department',
      ],
      required: [true, 'Report type is required'],
    },
    generatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    format: {
      type: String,
      enum: ['PDF', 'Excel'],
      required: [true, 'Format is required'],
    },
    parameters: {
      type: mongoose.Schema.Types.Mixed,
    },
    fileUrl: {
      type: String,
      trim: true,
    },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Report', reportSchema);
