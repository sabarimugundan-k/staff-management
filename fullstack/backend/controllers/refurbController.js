const Refurbishment = require('../models/Refurbishment');
const { paginate } = require('../utils/helpers');
const { logActivity } = require('../services/activityLogger');

exports.getDevices = async (req, res) => {
  const { page, limit, status, type, brand, condition } = req.query;
  const filter = {};

  if (status) filter.status = status;
  if (type) filter.deviceType = { $regex: type, $options: 'i' };
  if (brand) filter.brand = { $regex: brand, $options: 'i' };
  if (condition) filter.condition = condition;

  if (req.user.role === 'REFURB') {
    filter.createdBy = req.user._id;
  }

  const query = Refurbishment.find(filter).populate('createdBy', 'name email').sort({ createdAt: -1 });

  const result = await paginate(query, page, limit);

  res.status(200).json({ success: true, data: result.data, pagination: result.pagination });
};

exports.getDevice = async (req, res) => {
  const device = await Refurbishment.findById(req.params.id).populate('createdBy', 'name email');

  if (!device) {
    return res.status(404).json({ success: false, message: 'Device not found' });
  }

  res.status(200).json({ success: true, data: device });
};

exports.createDevice = async (req, res) => {
  const { deviceType, brand, model, serialNumber, condition, estResaleValue, customerSource, notes, receivedDate } = req.body;

  if (!deviceType) {
    return res.status(400).json({ success: false, message: 'Device type is required' });
  }

  const device = await Refurbishment.create({
    deviceType,
    brand,
    model,
    serialNumber,
    condition,
    estResaleValue,
    customerSource,
    notes,
    receivedDate: receivedDate || new Date(),
    createdBy: req.user._id,
  });

  await logActivity(req.user._id, 'CREATE', 'Refurbishment', { action: 'Device registered', deviceId: device.deviceId, deviceType }, req);

  res.status(201).json({ success: true, data: device, message: 'Device registered successfully' });
};

exports.updateDevice = async (req, res) => {
  const device = await Refurbishment.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate('createdBy', 'name email');

  if (!device) {
    return res.status(404).json({ success: false, message: 'Device not found' });
  }

  await logActivity(req.user._id, 'UPDATE', 'Refurbishment', { action: 'Device updated', deviceId: device.deviceId, changes: Object.keys(req.body) }, req);

  res.status(200).json({ success: true, data: device, message: 'Device updated successfully' });
};

exports.updateDeviceStatus = async (req, res) => {
  const { stage } = req.body;

  if (!stage) {
    return res.status(400).json({ success: false, message: 'Stage is required' });
  }

  const device = await Refurbishment.findById(req.params.id);
  if (!device) {
    return res.status(404).json({ success: false, message: 'Device not found' });
  }

  device.status = stage;
  device.stage = stage;

  if (stage === 'Refurbished Inventory') {
    device.repairCost = device.repairCost || 0;
  }

  await device.save();

  await logActivity(req.user._id, 'UPDATE', 'Refurbishment', { action: 'Device stage updated', deviceId: device.deviceId, stage }, req);

  res.status(200).json({ success: true, data: device, message: `Device stage updated to ${stage}` });
};

exports.rejectDevice = async (req, res) => {
  const { reason } = req.body;

  const device = await Refurbishment.findById(req.params.id);
  if (!device) {
    return res.status(404).json({ success: false, message: 'Device not found' });
  }

  device.rejectionReason = reason || 'Rejected without reason';
  device.status = 'Inspection';
  device.stage = 'Inspection';
  await device.save();

  await logActivity(req.user._id, 'UPDATE', 'Refurbishment', { action: 'Device rejected', deviceId: device.deviceId, reason }, req);

  res.status(200).json({ success: true, data: device, message: 'Device rejected' });
};

exports.addTestingRecord = async (req, res) => {
  const device = await Refurbishment.findById(req.params.id);
  if (!device) {
    return res.status(404).json({ success: false, message: 'Device not found' });
  }

  const testingData = { ...req.body, testedAt: new Date(), testedBy: req.user._id };

  if (!device.testing) device.testing = [];
  device.testing.push(testingData);

  device.status = 'Testing';
  device.stage = 'Testing';
  await device.save();

  await logActivity(req.user._id, 'CREATE', 'Refurbishment', { action: 'Testing record added', deviceId: device.deviceId }, req);

  res.status(200).json({ success: true, data: device, message: 'Testing record added successfully' });
};

exports.addRepairRecord = async (req, res) => {
  const device = await Refurbishment.findById(req.params.id);
  if (!device) {
    return res.status(404).json({ success: false, message: 'Device not found' });
  }

  const { parts, cost, description } = req.body;

  const repairRecord = {
    parts: parts || [],
    cost: cost || 0,
    description,
    repairedAt: new Date(),
    repairedBy: req.user._id,
  };

  if (!device.repairs) device.repairs = [];
  device.repairs.push(repairRecord);
  device.repairCost = (device.repairCost || 0) + (cost || 0);
  device.status = 'Repair Evaluation';
  device.stage = 'Repair Evaluation';
  await device.save();

  await logActivity(req.user._id, 'CREATE', 'Refurbishment', { action: 'Repair record added', deviceId: device.deviceId, cost }, req);

  res.status(200).json({ success: true, data: device, message: 'Repair record added successfully' });
};

exports.addQualityCheck = async (req, res) => {
  const device = await Refurbishment.findById(req.params.id);
  if (!device) {
    return res.status(404).json({ success: false, message: 'Device not found' });
  }

  const qualityRecord = { ...req.body, checkedAt: new Date(), checkedBy: req.user._id };

  if (!device.qualityChecks) device.qualityChecks = [];
  device.qualityChecks.push(qualityRecord);

  device.status = 'Quality Check';
  device.stage = 'Quality Check';
  await device.save();

  await logActivity(req.user._id, 'CREATE', 'Refurbishment', { action: 'Quality check added', deviceId: device.deviceId }, req);

  res.status(200).json({ success: true, data: device, message: 'Quality check added successfully' });
};

exports.addResale = async (req, res) => {
  const { resalePrice } = req.body;

  if (!resalePrice) {
    return res.status(400).json({ success: false, message: 'Resale price is required' });
  }

  const device = await Refurbishment.findById(req.params.id);
  if (!device) {
    return res.status(404).json({ success: false, message: 'Device not found' });
  }

  device.resold = true;
  device.resalePrice = resalePrice;
  device.resaleDate = new Date();
  device.status = 'Resale';
  device.stage = 'Resale';
  await device.save();

  await logActivity(req.user._id, 'UPDATE', 'Refurbishment', { action: 'Device resold', deviceId: device.deviceId, resalePrice }, req);

  res.status(200).json({ success: true, data: device, message: 'Resale recorded successfully' });
};

exports.getDashboard = async (req, res) => {
  const [received, refurbished, rejected, devices, resalesData] = await Promise.all([
    Refurbishment.countDocuments({ status: 'Inspection' }),
    Refurbishment.countDocuments({ status: 'Refurbished Inventory' }),
    Refurbishment.countDocuments({ rejectionReason: { $ne: null, $ne: '' } }),
    Refurbishment.find(),
    Refurbishment.aggregate([
      { $match: { resold: true } },
      { $group: { _id: null, count: { $sum: 1 }, totalRevenue: { $sum: '$resalePrice' } } },
    ]),
  ]);

  const totalDevices = devices.length;
  const totalRepairCost = devices.reduce((sum, d) => sum + (d.repairCost || 0), 0);
  const successRate = totalDevices > 0 ? parseFloat(((refurbished / totalDevices) * 100).toFixed(2)) : 0;
  const totalRevenue = resalesData.length > 0 ? resalesData[0].totalRevenue : 0;
  const totalResold = resalesData.length > 0 ? resalesData[0].count : 0;

  res.status(200).json({
    success: true,
    data: {
      received,
      refurbished,
      rejected,
      totalDevices,
      totalRepairCost,
      successRate: `${successRate}%`,
      totalRevenue,
      totalResold,
    },
  });
};

exports.getInventory = async (req, res) => {
  const devices = await Refurbishment.find({ status: 'Refurbished Inventory' })
    .populate('createdBy', 'name email')
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, data: devices });
};

exports.getResales = async (req, res) => {
  const resales = await Refurbishment.find({ resold: true })
    .populate('createdBy', 'name email')
    .sort({ resaleDate: -1 });

  res.status(200).json({ success: true, data: resales });
};
