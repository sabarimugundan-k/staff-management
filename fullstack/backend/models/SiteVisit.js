const mongoose = require('mongoose');

const siteVisitSchema = new mongoose.Schema(
  {
    visitId: {
      type: String,
      unique: true,
      required: [true, 'Visit ID is required'],
      trim: true,
    },
    leadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lead',
      required: [true, 'Lead ID is required'],
    },
    visitedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    visitDate: {
      type: Date,
      required: [true, 'Visit date is required'],
    },
    location: {
      type: String,
      trim: true,
    },
    contactPerson: {
      type: String,
      trim: true,
    },
    findings: {
      type: String,
      trim: true,
    },
    images: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ['scheduled', 'completed', 'cancelled'],
      default: 'scheduled',
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteVisit', siteVisitSchema);
