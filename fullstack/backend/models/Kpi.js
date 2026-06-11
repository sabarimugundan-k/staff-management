const mongoose = require('mongoose');

const kpiSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Department',
      required: [true, 'Department is required'],
    },
    period: {
      type: String,
      required: [true, 'Period is required (YYYY-MM)'],
      match: [/^\d{4}-\d{2}$/, 'Period must be in YYYY-MM format'],
    },
    targets: {
      type: Map,
      of: mongoose.Schema.Types.Mixed,
      default: {},
    },
    achievements: {
      type: Map,
      of: mongoose.Schema.Types.Mixed,
      default: {},
    },
    score: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Kpi', kpiSchema);
