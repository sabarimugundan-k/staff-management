const mongoose = require('mongoose');

const segregationSchema = new mongoose.Schema(
  {
    segregationId: {
      type: String,
      unique: true,
      required: [true, 'Segregation ID is required'],
      trim: true,
    },
    batchId: {
      type: String,
      trim: true,
    },
    materialIntakeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MaterialIntake',
      required: [true, 'Material Intake ID is required'],
    },
    materials: {
      type: Map,
      of: Number,
      default: {
        Copper: 0,
        Aluminium: 0,
        Plastic: 0,
        Wires: 0,
        PCB_Boards: 0,
        Steel: 0,
        Other_Materials: 0,
      },
    },
    totalWeight: {
      type: Number,
      default: 0,
      min: 0,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Segregation', segregationSchema);
