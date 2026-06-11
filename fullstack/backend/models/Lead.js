const mongoose = require('mongoose');
const crypto = require('crypto');

const leadSchema = new mongoose.Schema(
  {
    leadId: {
      type: String,
      unique: true,
      default: () => `LD-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
    },
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
    },
    company: {
      type: String,
      trim: true,
    },
    contactNumber: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
    },
    address: {
      type: String,
      trim: true,
    },
    leadSource: {
      type: String,
      enum: ['Website', 'Referral', 'Tender', 'Conference', 'Partner Referral', 'Direct', 'Other'],
      default: 'Direct',
    },
    status: {
      type: String,
      enum: [
        'Lead Created',
        'Customer Contacted',
        'Direct Visit',
        'Site Visit',
        'Material Assessment',
        'Material Qualification',
        'Proposal Created',
        'Negotiation',
        'Deal Closed',
        'Forwarded To OSCM',
      ],
      default: 'Lead Created',
    },
    stage: {
      type: String,
      enum: [
        'Lead Created',
        'Customer Contacted',
        'Direct Visit',
        'Site Visit',
        'Material Assessment',
        'Material Qualification',
        'Proposal Created',
        'Negotiation',
        'Deal Closed',
        'Forwarded To OSCM',
      ],
      default: 'Lead Created',
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    date: {
      type: Date,
      default: Date.now,
    },
    notes: {
      type: String,
      trim: true,
    },
    siteVisit: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'SiteVisit',
    },
    materialAssessment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MaterialAssessment',
    },
    proposal: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Proposal',
    },
    contract: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Contract',
    },
    kpiValue: {
      type: Number,
      default: 0,
    },
    forwardedToOSCM: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

leadSchema.index({ assignedTo: 1 });
leadSchema.index({ status: 1 });
leadSchema.index({ company: 1 });

module.exports = mongoose.model('Lead', leadSchema);
