const mongoose = require('mongoose');

const materialAssessmentSchema = new mongoose.Schema(
  {
    assessmentId: {
      type: String,
      unique: true,
      required: [true, 'Assessment ID is required'],
      trim: true,
    },
    leadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lead',
      required: [true, 'Lead ID is required'],
    },
    category: {
      type: String,
      enum: ['E-Waste', 'Batteries', 'Mixed Waste', 'Metals', 'Plastics', 'Glass', 'Other'],
      required: [true, 'Category is required'],
    },
    deviceType: {
      type: String,
      trim: true,
    },
    quantity: {
      type: Number,
      default: 0,
      min: 0,
    },
    estimatedWeight: {
      type: Number,
      default: 0,
      min: 0,
    },
    refurbishablePct: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    reusablePct: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    scrapPct: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    notes: {
      type: String,
      trim: true,
    },
    assessedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MaterialAssessment', materialAssessmentSchema);
