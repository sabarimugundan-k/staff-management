const Lead = require('../models/Lead');
const SiteVisit = require('../models/SiteVisit');
const Proposal = require('../models/Proposal');
const Contract = require('../models/Contract');
const ComplianceTask = require('../models/ComplianceTask');
const Payment = require('../models/Payment');
const MaterialIntake = require('../models/MaterialIntake');
const Refurbishment = require('../models/Refurbishment');

const calculateBDKpi = async (userId, startDate, endDate) => {
  try {
    const dateFilter = { createdAt: { $gte: startDate, $lte: endDate } };

    const [leads, siteVisits, proposals, deals] = await Promise.all([
      Lead.countDocuments({ ...dateFilter, assignedTo: userId }),
      SiteVisit.countDocuments({ ...dateFilter, visitedBy: userId }),
      Proposal.countDocuments({ ...dateFilter, createdBy: userId }),
      Contract.countDocuments({ ...dateFilter, createdBy: userId, status: { $in: ['active', 'completed'] } }),
    ]);

    const conversionRate = leads > 0 ? ((deals / leads) * 100).toFixed(2) : 0;

    return {
      leads,
      siteVisits,
      proposals,
      deals,
      conversionRate: parseFloat(conversionRate),
      period: { startDate, endDate },
    };
  } catch (error) {
    throw new Error(`BD KPI calculation failed: ${error.message}`);
  }
};

const calculateComplianceKpi = async (userId, startDate, endDate) => {
  try {
    const filter = { assignedTo: userId };
    if (startDate && endDate) {
      filter.createdAt = { $gte: startDate, $lte: endDate };
    }

    const [totalTasks, verifiedTasks, completedTasks] = await Promise.all([
      ComplianceTask.countDocuments(filter),
      ComplianceTask.countDocuments({ ...filter, status: 'verified' }),
      ComplianceTask.countDocuments({ ...filter, status: 'completed' }),
    ]);

    const complianceRate = totalTasks > 0 ? ((verifiedTasks / totalTasks) * 100).toFixed(2) : 0;

    return {
      totalTasks,
      verifiedTasks,
      completedTasks,
      pendingTasks: totalTasks - verifiedTasks - completedTasks,
      complianceRate: parseFloat(complianceRate),
    };
  } catch (error) {
    throw new Error(`Compliance KPI calculation failed: ${error.message}`);
  }
};

const calculateAccountsKpi = async (userId, startDate, endDate) => {
  try {
    const dateFilter = startDate && endDate ? { createdAt: { $gte: startDate, $lte: endDate } } : {};

    const [paymentsProcessed, totalRevenue] = await Promise.all([
      Payment.countDocuments({ ...dateFilter, submittedBy: userId }),
      Payment.aggregate([
        { $match: { ...dateFilter, submittedBy: userId, status: 'approved' } },
        { $group: { _id: null, total: { $sum: '$netAmount' } } },
      ]),
    ]);

    return {
      paymentsProcessed,
      totalRevenue: totalRevenue.length > 0 ? totalRevenue[0].total : 0,
    };
  } catch (error) {
    throw new Error(`Accounts KPI calculation failed: ${error.message}`);
  }
};

const calculateOscmKpi = async (userId, startDate, endDate) => {
  try {
    const filter = { receivedBy: userId };
    if (startDate && endDate) {
      filter.createdAt = { $gte: startDate, $lte: endDate };
    }

    const [intakeProcessed, totalWeight] = await Promise.all([
      MaterialIntake.countDocuments(filter),
      MaterialIntake.aggregate([
        { $match: filter },
        { $group: { _id: null, total: { $sum: '$totalWeight' } } },
      ]),
    ]);

    return {
      intakeProcessed,
      totalWeightKg: totalWeight.length > 0 ? totalWeight[0].total : 0,
    };
  } catch (error) {
    throw new Error(`OSCM KPI calculation failed: ${error.message}`);
  }
};

const calculateRefurbKpi = async (userId, startDate, endDate) => {
  try {
    const filter = { createdBy: userId };
    if (startDate && endDate) {
      filter.createdAt = { $gte: startDate, $lte: endDate };
    }

    const [refurbished, resold, totalDevices] = await Promise.all([
      Refurbishment.countDocuments({ ...filter, status: 'Refurbished Inventory' }),
      Refurbishment.countDocuments({ ...filter, resold: true }),
      Refurbishment.countDocuments(filter),
    ]);

    const successRate = totalDevices > 0 ? ((resold / totalDevices) * 100).toFixed(2) : 0;

    return {
      totalDevices,
      refurbished,
      resold,
      inProgress: totalDevices - refurbished - resold,
      resaleSuccessRate: parseFloat(successRate),
    };
  } catch (error) {
    throw new Error(`Refurb KPI calculation failed: ${error.message}`);
  }
};

module.exports = {
  calculateBDKpi,
  calculateComplianceKpi,
  calculateAccountsKpi,
  calculateOscmKpi,
  calculateRefurbKpi,
};
