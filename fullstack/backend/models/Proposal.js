const mongoose = require('mongoose');

const proposalSchema = new mongoose.Schema(
  {
    proposalId: {
      type: String,
      unique: true,
      required: [true, 'Proposal ID is required'],
      trim: true,
    },
    leadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lead',
      required: [true, 'Lead ID is required'],
    },
    date: {
      type: Date,
      default: Date.now,
    },
    estimatedValue: {
      type: Number,
      default: 0,
      min: 0,
    },
    status: {
      type: String,
      enum: ['Draft', 'Submitted', 'Under Review', 'Negotiation', 'Accepted', 'Rejected'],
      default: 'Draft',
    },
    notes: {
      type: String,
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    validUntil: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Proposal', proposalSchema);
