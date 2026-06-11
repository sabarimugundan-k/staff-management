const mongoose = require('mongoose');

const materialIntakeSchema = new mongoose.Schema(
  {
    intakeId: {
      type: String,
      unique: true,
      required: [true, 'Intake ID is required'],
      trim: true,
    },
    batchId: {
      type: String,
      trim: true,
    },
    contractId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Contract',
    },
    date: {
      type: Date,
      default: Date.now,
    },
    totalWeight: {
      type: Number,
      default: 0,
      min: 0,
    },
    category: {
      type: String,
      enum: ['Refurbishable', 'Reusable Parts', 'Scrap Material'],
    },
    source: {
      type: String,
      trim: true,
    },
    receivedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    status: {
      type: String,
      enum: ['received', 'inspected', 'classified', 'processed'],
      default: 'received',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MaterialIntake', materialIntakeSchema);
