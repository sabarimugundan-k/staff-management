const Report = require('../models/Report');
const reportService = require('../services/reportService');
const { logActivity } = require('../services/activityLogger');

exports.getLeadReport = async (req, res) => {
  const { status, assignedTo, startDate, endDate } = req.query;

  const data = await reportService.generateLeadReport({ status, assignedTo, startDate, endDate });

  res.status(200).json({ success: true, data });
};

exports.getRevenueReport = async (req, res) => {
  const { startDate, endDate } = req.query;

  if (!startDate || !endDate) {
    return res.status(400).json({ success: false, message: 'Start date and end date are required' });
  }

  const data = await reportService.generateRevenueReport(startDate, endDate);

  res.status(200).json({ success: true, data });
};

exports.getComplianceReport = async (req, res) => {
  const data = await reportService.generateComplianceReport();

  res.status(200).json({ success: true, data });
};

exports.getInventoryReport = async (req, res) => {
  const data = await reportService.generateInventoryReport();

  res.status(200).json({ success: true, data });
};

exports.getWasteIntakeReport = async (req, res) => {
  const MaterialIntake = require('../models/MaterialIntake');

  const [totalIntake, categoryBreakdown, monthlyTrend] = await Promise.all([
    MaterialIntake.countDocuments(),
    MaterialIntake.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 }, totalWeight: { $sum: '$totalWeight' } } },
    ]),
    MaterialIntake.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
          count: { $sum: 1 },
          totalWeight: { $sum: '$totalWeight' },
        },
      },
      { $sort: { _id: -1 } },
    ]),
  ]);

  res.status(200).json({
    success: true,
    data: { generatedAt: new Date(), summary: { totalIntake }, categoryBreakdown, monthlyTrend },
  });
};

exports.getRefurbishmentReport = async (req, res) => {
  const data = await reportService.generateRefurbReport();

  res.status(200).json({ success: true, data });
};

exports.getDepartmentPerformanceReport = async (req, res) => {
  const data = await reportService.generateDepartmentPerformanceReport();

  res.status(200).json({ success: true, data });
};

exports.exportPdf = async (req, res) => {
  const { type, ...params } = req.query;

  if (!type) {
    return res.status(400).json({ success: false, message: 'Report type is required' });
  }

  let data;
  switch (type) {
    case 'leads':
      data = await reportService.generateLeadReport(params);
      break;
    case 'revenue':
      data = await reportService.generateRevenueReport(params.startDate, params.endDate);
      break;
    case 'compliance':
      data = await reportService.generateComplianceReport();
      break;
    case 'inventory':
      data = await reportService.generateInventoryReport();
      break;
    case 'refurbishment':
      data = await reportService.generateRefurbReport();
      break;
    case 'department':
      data = await reportService.generateDepartmentPerformanceReport();
      break;
    default:
      return res.status(400).json({ success: false, message: 'Invalid report type' });
  }

  const report = await Report.create({
    reportId: `RPT-${Date.now().toString(36).toUpperCase()}`,
    type: type.toUpperCase(),
    generatedBy: req.user._id,
    format: 'PDF',
    parameters: params,
  });

  await logActivity(req.user._id, 'CREATE', 'Reports', { action: 'PDF report generated', reportType: type, reportId: report.reportId }, req);

  res.status(200).json({ success: true, data: { report, reportData: data }, message: 'PDF report generated' });
};

exports.exportExcel = async (req, res) => {
  const { type, ...params } = req.query;

  if (!type) {
    return res.status(400).json({ success: false, message: 'Report type is required' });
  }

  let data;
  switch (type) {
    case 'leads':
      data = await reportService.generateLeadReport(params);
      break;
    case 'revenue':
      data = await reportService.generateRevenueReport(params.startDate, params.endDate);
      break;
    case 'compliance':
      data = await reportService.generateComplianceReport();
      break;
    case 'inventory':
      data = await reportService.generateInventoryReport();
      break;
    case 'refurbishment':
      data = await reportService.generateRefurbReport();
      break;
    case 'department':
      data = await reportService.generateDepartmentPerformanceReport();
      break;
    default:
      return res.status(400).json({ success: false, message: 'Invalid report type' });
  }

  const report = await Report.create({
    reportId: `RPT-${Date.now().toString(36).toUpperCase()}`,
    type: type.toUpperCase(),
    generatedBy: req.user._id,
    format: 'Excel',
    parameters: params,
  });

  await logActivity(req.user._id, 'CREATE', 'Reports', { action: 'Excel report generated', reportType: type, reportId: report.reportId }, req);

  res.status(200).json({ success: true, data: { report, reportData: data }, message: 'Excel report generated' });
};
