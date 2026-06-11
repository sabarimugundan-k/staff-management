const mongoose = require('mongoose');
const Lead = require('../models/Lead');
const Payment = require('../models/Payment');
const ComplianceTask = require('../models/ComplianceTask');
const Inventory = require('../models/Inventory');
const Refurbishment = require('../models/Refurbishment');
const User = require('../models/User');
const kpiEngine = require('./kpiEngine');

const generateLeadReport = async (filters = {}) => {
  try {
    const matchStage = {};
    if (filters.status) matchStage.status = filters.status;
    if (filters.assignedTo) matchStage.assignedTo = new mongoose.Types.ObjectId(filters.assignedTo);
    if (filters.startDate || filters.endDate) {
      matchStage.createdAt = {};
      if (filters.startDate) matchStage.createdAt.$gte = new Date(filters.startDate);
      if (filters.endDate) matchStage.createdAt.$lte = new Date(filters.endDate);
    }

    const [totalLeads, statusBreakdown, sourceBreakdown, conversionData] = await Promise.all([
      Lead.countDocuments(matchStage),
      Lead.aggregate([
        { $match: matchStage },
        { $group: { _id: '$status', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Lead.aggregate([
        { $match: matchStage },
        { $group: { _id: '$source', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Lead.aggregate([
        { $match: { ...matchStage, convertedAt: { $ne: null } } },
        { $group: { _id: null, total: { $sum: 1 }, avgDaysToConversion: { $avg: { $dateDiff: { startDate: '$createdAt', endDate: '$convertedAt', unit: 'day' } } } } },
      ]),
    ]);

    return {
      generatedAt: new Date(),
      filters,
      summary: { totalLeads },
      statusBreakdown,
      sourceBreakdown,
      conversion: conversionData[0] || { total: 0, avgDaysToConversion: 0 },
    };
  } catch (error) {
    throw new Error(`Lead report generation failed: ${error.message}`);
  }
};

const generateRevenueReport = async (startDate, endDate) => {
  try {
    const matchStage = {
      status: 'approved',
      createdAt: {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      },
    };

    const [totalRevenue, paymentCount, dailyRevenue] = await Promise.all([
      Payment.aggregate([
        { $match: matchStage },
        { $group: { _id: null, total: { $sum: '$netAmount' } } },
      ]),
      Payment.countDocuments(matchStage),
      Payment.aggregate([
        { $match: matchStage },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            total: { $sum: '$amount' },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),
    ]);

    return {
      generatedAt: new Date(),
      period: { startDate, endDate },
      summary: {
        totalRevenue: totalRevenue.length > 0 ? totalRevenue[0].total : 0,
        paymentCount,
        averagePerPayment: paymentCount > 0
          ? ((totalRevenue[0]?.total || 0) / paymentCount).toFixed(2)
          : 0,
      },
      dailyRevenue,
    };
  } catch (error) {
    throw new Error(`Revenue report generation failed: ${error.message}`);
  }
};

const generateComplianceReport = async () => {
  try {
    const [totalTasks, statusBreakdown, userStats] = await Promise.all([
      ComplianceTask.countDocuments(),
      ComplianceTask.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      ComplianceTask.aggregate([
        {
          $group: {
            _id: '$assignedTo',
            total: { $sum: 1 },
            completed: { $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] } },
            verified: { $sum: { $cond: [{ $eq: ['$status', 'verified'] }, 1, 0] } },
          },
        },
        {
          $lookup: {
            from: 'users',
            localField: '_id',
            foreignField: '_id',
            as: 'user',
          },
        },
        { $unwind: { path: '$user', preserveNullAndEmptyArrays: true } },
        {
          $project: {
            'user.password': 0,
          },
        },
      ]),
    ]);

    return {
      generatedAt: new Date(),
      summary: { totalTasks },
      statusBreakdown,
      userStats,
    };
  } catch (error) {
    throw new Error(`Compliance report generation failed: ${error.message}`);
  }
};

const generateInventoryReport = async () => {
  try {
    const [totalItems, categoryBreakdown, lowStock] = await Promise.all([
      Inventory.countDocuments(),
      Inventory.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Inventory.find({ $expr: { $and: [{ $gt: ['$minimumStock', 0] }, { $lte: ['$quantity', '$minimumStock'] }] } }).lean(),
    ]);

    return {
      generatedAt: new Date(),
      summary: {
        totalItems,
        totalInventoryValue: 0,
        lowStockItems: lowStock.length,
      },
      categoryBreakdown,
      lowStock,
    };
  } catch (error) {
    throw new Error(`Inventory report generation failed: ${error.message}`);
  }
};

const generateRefurbReport = async () => {
  try {
    const [totalDevices, statusBreakdown, deviceTypeBreakdown, resaleStats] = await Promise.all([
      Refurbishment.countDocuments(),
      Refurbishment.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Refurbishment.aggregate([
        { $group: { _id: '$deviceType', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Refurbishment.aggregate([
        { $match: { resold: true } },
        {
          $group: {
            _id: null,
            totalResold: { $sum: 1 },
            totalRevenue: { $sum: '$resalePrice' },
            avgResalePrice: { $avg: '$resalePrice' },
          },
        },
      ]),
    ]);

    return {
      generatedAt: new Date(),
      summary: {
        totalDevices,
        totalResold: resaleStats[0]?.totalResold || 0,
        totalRevenue: resaleStats[0]?.totalRevenue || 0,
        avgResalePrice: resaleStats[0]?.avgResalePrice || 0,
      },
      statusBreakdown,
      deviceTypeBreakdown,
    };
  } catch (error) {
    throw new Error(`Refurb report generation failed: ${error.message}`);
  }
};

const generateDepartmentPerformanceReport = async () => {
  try {
    const users = await User.find({ isActive: true }).lean();
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const departmentKPIs = {};

    const bdUsers = users.filter(u => u.role === 'BD');
    const complianceUsers = users.filter(u => u.role === 'COMPLIANCE');
    const accountsUsers = users.filter(u => u.role === 'ACCOUNTS');
    const oscmUsers = users.filter(u => u.role === 'OSCM');
    const refurbUsers = users.filter(u => u.role === 'REFURB');

    const calculateAvgKpi = async (userList, fn) => {
      if (userList.length === 0) return {};
      const results = await Promise.allSettled(
        userList.map(u => fn(u._id, startOfMonth, now))
      );
      const valid = results.filter(r => r.status === 'fulfilled').map(r => r.value);
      if (valid.length === 0) return {};
      return Object.keys(valid[0]).reduce((acc, key) => {
        if (typeof valid[0][key] === 'number') {
          acc[key] = parseFloat((valid.reduce((sum, v) => sum + (v[key] || 0), 0) / valid.length).toFixed(2));
        }
        return acc;
      }, {});
    };

    departmentKPIs.BD = await calculateAvgKpi(bdUsers, kpiEngine.calculateBDKpi);
    departmentKPIs.COMPLIANCE = await calculateAvgKpi(complianceUsers, kpiEngine.calculateComplianceKpi);
    departmentKPIs.ACCOUNTS = await calculateAvgKpi(accountsUsers, kpiEngine.calculateAccountsKpi);
    departmentKPIs.OSCM = await calculateAvgKpi(oscmUsers, kpiEngine.calculateOscmKpi);
    departmentKPIs.REFURB = await calculateAvgKpi(refurbUsers, kpiEngine.calculateRefurbKpi);

    return {
      generatedAt: new Date(),
      period: { startDate: startOfMonth, endDate: now },
      departmentKPIs,
    };
  } catch (error) {
    throw new Error(`Department performance report generation failed: ${error.message}`);
  }
};

module.exports = {
  generateLeadReport,
  generateRevenueReport,
  generateComplianceReport,
  generateInventoryReport,
  generateRefurbReport,
  generateDepartmentPerformanceReport,
};
