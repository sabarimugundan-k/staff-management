const Kpi = require('../models/Kpi');
const User = require('../models/User');
const kpiEngine = require('../services/kpiEngine');
const { paginate } = require('../utils/helpers');
const { logActivity } = require('../services/activityLogger');

exports.getKpis = async (req, res) => {
  const { page, limit, userId, department, period } = req.query;
  const filter = {};

  if (userId) filter.userId = userId;
  if (department) filter.department = department;
  if (period) filter.period = period;

  const query = Kpi.find(filter).populate('userId', 'name email employeeId').populate('department', 'name code').sort({ createdAt: -1 });

  const result = await paginate(query, page, limit);

  res.status(200).json({ success: true, data: result.data, pagination: result.pagination });
};

exports.getKpi = async (req, res) => {
  const kpi = await Kpi.findById(req.params.id).populate('userId', 'name email employeeId').populate('department', 'name code');

  if (!kpi) {
    return res.status(404).json({ success: false, message: 'KPI not found' });
  }

  res.status(200).json({ success: true, data: kpi });
};

exports.createKpi = async (req, res) => {
  const { userId, department, period, targets } = req.body;

  if (!userId || !department || !period) {
    return res.status(400).json({ success: false, message: 'Missing required fields: userId, department, period' });
  }

  const existingKpi = await Kpi.findOne({ userId, period });
  if (existingKpi) {
    return res.status(400).json({ success: false, message: 'KPI already exists for this user and period' });
  }

  const kpi = await Kpi.create({ userId, department, period, targets });

  await logActivity(req.user._id, 'CREATE', 'KPI', { action: 'KPI assigned', userId, period }, req);

  res.status(201).json({ success: true, data: kpi, message: 'KPI assigned successfully' });
};

exports.updateKpi = async (req, res) => {
  const kpi = await Kpi.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate('userId', 'name email').populate('department', 'name code');

  if (!kpi) {
    return res.status(404).json({ success: false, message: 'KPI not found' });
  }

  await logActivity(req.user._id, 'UPDATE', 'KPI', { action: 'KPI targets updated', kpiId: kpi._id }, req);

  res.status(200).json({ success: true, data: kpi, message: 'KPI updated successfully' });
};

exports.getUserKpiHistory = async (req, res) => {
  const { userId } = req.params;

  const kpis = await Kpi.find({ userId }).populate('department', 'name code').sort({ period: -1 });

  res.status(200).json({ success: true, data: kpis });
};

exports.getDepartmentKpiSummary = async (req, res) => {
  const { deptId } = req.params;

  const kpis = await Kpi.find({ department: deptId }).populate('userId', 'name email employeeId').sort({ period: -1 });

  const summary = {
    totalUsers: new Set(kpis.map(k => k.userId?._id?.toString())).size,
    totalKpis: kpis.length,
    averageScore: kpis.length > 0 ? parseFloat((kpis.reduce((sum, k) => sum + (k.score || 0), 0) / kpis.length).toFixed(2)) : 0,
    byPeriod: {},
  };

  kpis.forEach(kpi => {
    if (!summary.byPeriod[kpi.period]) summary.byPeriod[kpi.period] = { count: 0, totalScore: 0 };
    summary.byPeriod[kpi.period].count += 1;
    summary.byPeriod[kpi.period].totalScore += kpi.score || 0;
  });

  Object.keys(summary.byPeriod).forEach(period => {
    summary.byPeriod[period].averageScore = parseFloat((summary.byPeriod[period].totalScore / summary.byPeriod[period].count).toFixed(2));
  });

  res.status(200).json({ success: true, data: summary });
};

exports.getKpiDashboard = async (req, res) => {
  const kpis = await Kpi.find().populate('department', 'name code').populate('userId', 'name email');

  const totalKpis = kpis.length;
  const totalScore = kpis.reduce((sum, k) => sum + (k.score || 0), 0);
  const overallCompletion = totalKpis > 0 ? parseFloat((totalScore / totalKpis).toFixed(2)) : 0;

  const departmentBreakdown = {};
  kpis.forEach(kpi => {
    const deptName = kpi.department?.name || 'Unknown';
    if (!departmentBreakdown[deptName]) departmentBreakdown[deptName] = { count: 0, totalScore: 0 };
    departmentBreakdown[deptName].count += 1;
    departmentBreakdown[deptName].totalScore += kpi.score || 0;
  });

  Object.keys(departmentBreakdown).forEach(dept => {
    departmentBreakdown[dept].averageScore = parseFloat((departmentBreakdown[dept].totalScore / departmentBreakdown[dept].count).toFixed(2));
  });

  res.status(200).json({
    success: true,
    data: {
      overallCompletion: `${overallCompletion}%`,
      totalKpis,
      departmentBreakdown,
    },
  });
};

exports.calculateKpi = async (req, res) => {
  const { period } = req.body;

  if (!period) {
    return res.status(400).json({ success: false, message: 'Period is required (YYYY-MM)' });
  }

  const [year, month] = period.split('-');
  const startDate = new Date(parseInt(year), parseInt(month) - 1, 1);
  const endDate = new Date(parseInt(year), parseInt(month), 0, 23, 59, 59);

  const users = await User.find({ status: 'active' });

  const results = [];

  for (const user of users) {
    try {
      let kpiData;
      switch (user.role) {
        case 'BD':
          kpiData = await kpiEngine.calculateBDKpi(user._id, startDate, endDate);
          break;
        case 'COMPLIANCE':
          kpiData = await kpiEngine.calculateComplianceKpi(user._id, startDate, endDate);
          break;
        case 'ACCOUNTS':
          kpiData = await kpiEngine.calculateAccountsKpi(user._id, startDate, endDate);
          break;
        case 'OSCM':
          kpiData = await kpiEngine.calculateOscmKpi(user._id, startDate, endDate);
          break;
        case 'REFURB':
          kpiData = await kpiEngine.calculateRefurbKpi(user._id, startDate, endDate);
          break;
        default:
          continue;
      }

      const existingKpi = await Kpi.findOne({ userId: user._id, period });
      if (existingKpi) {
        existingKpi.achievements = kpiData;
        existingKpi.score = kpiData.conversionRate || kpiData.complianceRate || kpiData.resaleSuccessRate || 0;
        await existingKpi.save();
        results.push(existingKpi);
      } else {
        const kpi = await Kpi.create({
          userId: user._id,
          department: user.department,
          period,
          achievements: kpiData,
          score: kpiData.conversionRate || kpiData.complianceRate || kpiData.resaleSuccessRate || 0,
        });
        results.push(kpi);
      }
    } catch (error) {
      results.push({ userId: user._id, error: error.message });
    }
  }

  await logActivity(req.user._id, 'CREATE', 'KPI', { action: 'KPI calculation triggered', period, usersProcessed: results.length }, req);

  res.status(200).json({ success: true, data: results, message: `KPI calculation completed for ${results.length} users` });
};
