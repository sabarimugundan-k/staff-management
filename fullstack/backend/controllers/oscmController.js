const MaterialIntake = require('../models/MaterialIntake');
const Segregation = require('../models/Segregation');
const Inventory = require('../models/Inventory');
const Warehouse = require('../models/Warehouse');
const { paginate } = require('../utils/helpers');
const { logActivity } = require('../services/activityLogger');

exports.getBatches = async (req, res) => {
  const { page, limit } = req.query;

  const query = MaterialIntake.find()
    .populate('contractId', 'contractId value')
    .populate('receivedBy', 'name email')
    .sort({ createdAt: -1 });

  const result = await paginate(query, page, limit);

  res.status(200).json({ success: true, data: result.data, pagination: result.pagination });
};

exports.getBatch = async (req, res) => {
  const batch = await MaterialIntake.findById(req.params.id)
    .populate('contractId', 'contractId value')
    .populate('receivedBy', 'name email');

  if (!batch) {
    return res.status(404).json({ success: false, message: 'Batch not found' });
  }

  const segregation = await Segregation.find({ materialIntakeId: batch._id }).populate('createdBy', 'name email');

  res.status(200).json({ success: true, data: { ...batch.toObject(), segregation } });
};

exports.updateBatchStatus = async (req, res) => {
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ success: false, message: 'Status is required' });
  }

  const batch = await MaterialIntake.findByIdAndUpdate(req.params.id, { status }, { new: true, runValidators: true });

  if (!batch) {
    return res.status(404).json({ success: false, message: 'Batch not found' });
  }

  await logActivity(req.user._id, 'UPDATE', 'OSCM', { action: 'Batch status updated', batchId: batch.batchId || batch.intakeId, status }, req);

  res.status(200).json({ success: true, data: batch, message: `Batch status updated to ${status}` });
};

exports.segregateBatch = async (req, res) => {
  const { materials, totalWeight } = req.body;

  const batch = await MaterialIntake.findById(req.params.id);
  if (!batch) {
    return res.status(404).json({ success: false, message: 'Batch not found' });
  }

  const segregation = await Segregation.create({
    segregationId: `SEG-${Date.now().toString(36).toUpperCase()}`,
    batchId: batch.batchId || batch.intakeId,
    materialIntakeId: batch._id,
    materials: materials || {},
    totalWeight: totalWeight || batch.totalWeight || 0,
    createdBy: req.user._id,
  });

  batch.status = 'classified';
  await batch.save();

  await logActivity(req.user._id, 'CREATE', 'OSCM', { action: 'Batch segregated', batchId: batch.batchId || batch.intakeId, segregationId: segregation.segregationId }, req);

  res.status(201).json({ success: true, data: segregation, message: 'Batch segregated successfully' });
};

exports.getInventory = async (req, res) => {
  const { page, limit } = req.query;

  const query = Inventory.find().sort({ lastUpdated: -1 });

  const result = await paginate(query, page, limit);

  const itemsWithIndicators = result.data.map(item => {
    const obj = item.toObject();
    if (item.maximumStock > 0) {
      const usagePct = (item.quantity / item.maximumStock) * 100;
      obj.stockLevel = usagePct >= 75 ? 'high' : usagePct >= 25 ? 'medium' : 'low';
    } else {
      obj.stockLevel = 'unknown';
    }
    return obj;
  });

  res.status(200).json({ success: true, data: itemsWithIndicators, pagination: result.pagination });
};

exports.updateInventory = async (req, res) => {
  const inventory = await Inventory.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });

  if (!inventory) {
    return res.status(404).json({ success: false, message: 'Inventory item not found' });
  }

  inventory.lastUpdated = new Date();
  await inventory.save();

  await logActivity(req.user._id, 'UPDATE', 'OSCM', { action: 'Inventory updated', itemId: inventory.itemId }, req);

  res.status(200).json({ success: true, data: inventory, message: 'Inventory updated successfully' });
};

exports.getWarehouses = async (req, res) => {
  const warehouses = await Warehouse.find().sort({ zone: 1 });

  res.status(200).json({ success: true, data: warehouses });
};

exports.createWarehouse = async (req, res) => {
  const { zoneId, zone, category, capacity } = req.body;

  if (!zoneId || !zone || !capacity) {
    return res.status(400).json({ success: false, message: 'Missing required fields: zoneId, zone, capacity' });
  }

  const warehouse = await Warehouse.create({ zoneId, zone, category, capacity });

  await logActivity(req.user._id, 'CREATE', 'OSCM', { action: 'Warehouse zone created', zoneId, zone }, req);

  res.status(201).json({ success: true, data: warehouse, message: 'Warehouse zone created successfully' });
};

exports.updateWarehouse = async (req, res) => {
  const warehouse = await Warehouse.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });

  if (!warehouse) {
    return res.status(404).json({ success: false, message: 'Warehouse zone not found' });
  }

  await logActivity(req.user._id, 'UPDATE', 'OSCM', { action: 'Warehouse zone updated', zoneId: warehouse.zoneId }, req);

  res.status(200).json({ success: true, data: warehouse, message: 'Warehouse zone updated successfully' });
};

exports.getDashboard = async (req, res) => {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const [dailyIntake, monthlyIntake, activeBatches, materialBreakdown] = await Promise.all([
    MaterialIntake.countDocuments({ createdAt: { $gte: startOfDay } }),
    MaterialIntake.countDocuments({ createdAt: { $gte: startOfMonth } }),
    MaterialIntake.countDocuments({ status: { $nin: ['processed'] } }),
    MaterialIntake.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 }, totalWeight: { $sum: '$totalWeight' } } },
    ]),
  ]);

  res.status(200).json({
    success: true,
    data: {
      dailyIntake,
      monthlyIntake,
      activeBatches,
      materialBreakdown,
    },
  });
};

exports.getIntakeTrend = async (req, res) => {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const trend = await MaterialIntake.aggregate([
    { $match: { createdAt: { $gte: thirtyDaysAgo } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        count: { $sum: 1 },
        totalWeight: { $sum: '$totalWeight' },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  res.status(200).json({ success: true, data: trend });
};

exports.getMonthlyProduction = async (req, res) => {
  const production = await MaterialIntake.aggregate([
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
        totalBatches: { $sum: 1 },
        totalWeight: { $sum: '$totalWeight' },
        received: { $sum: { $cond: [{ $eq: ['$status', 'received'] }, 1, 0] } },
        inspected: { $sum: { $cond: [{ $eq: ['$status', 'inspected'] }, 1, 0] } },
        classified: { $sum: { $cond: [{ $eq: ['$status', 'classified'] }, 1, 0] } },
        processed: { $sum: { $cond: [{ $eq: ['$status', 'processed'] }, 1, 0] } },
      },
    },
    { $sort: { _id: -1 } },
  ]);

  res.status(200).json({ success: true, data: production });
};
