const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      unique: true,
      required: [true, 'Department name is required'],
      enum: [
        'Super Admin',
        'HR',
        'Business Development',
        'Compliance',
        'Accounts',
        'OSCM',
        'Refurbishment',
      ],
      trim: true,
    },
    code: {
      type: String,
      unique: true,
      required: [true, 'Department code is required'],
      enum: ['SA', 'HR', 'BD', 'COMPLIANCE', 'ACCOUNTS', 'OSCM', 'REFURB'],
      uppercase: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Department', departmentSchema);
