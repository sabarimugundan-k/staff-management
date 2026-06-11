const mongoose = require('mongoose');

const warehouseSchema = new mongoose.Schema(
  {
    zoneId: {
      type: String,
      unique: true,
      required: [true, 'Zone ID is required'],
      trim: true,
    },
    zone: {
      type: String,
      unique: true,
      required: [true, 'Zone name is required'],
      trim: true,
    },
    category: {
      type: String,
      trim: true,
    },
    capacity: {
      type: Number,
      required: [true, 'Capacity is required'],
      min: 0,
    },
    used: {
      type: Number,
      default: 0,
      min: 0,
    },
    lastAudit: {
      type: Date,
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'maintenance'],
      default: 'active',
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

warehouseSchema.virtual('available').get(function () {
  return this.capacity - this.used;
});

module.exports = mongoose.model('Warehouse', warehouseSchema);
