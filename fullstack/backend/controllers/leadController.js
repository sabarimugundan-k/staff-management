const Lead = require('../models/Lead');
const Contract = require('../models/Contract');
const MaterialIntake = require('../models/MaterialIntake');
const { paginate } = require('../utils/helpers');
const { logActivity } = require('../services/activityLogger');

exports.getLeads = async (req, res) => {
  const { page, limit, status, assignedTo, source, startDate, endDate, search } = req.query;
  const filter = {};

  if (status) filter.status = status;
  if (assignedTo) filter.assignedTo = assignedTo;
  if (source) filter.leadSource = source;
  if (startDate || endDate) {
    filter.createdAt = {};
    if (startDate) filter.createdAt.$gte = new Date(startDate);
    if (endDate) filter.createdAt.$lte = new Date(endDate);
  }
  if (search) {
    filter.$or = [
      { customerName: { $regex: search, $options: 'i' } },
      { company: { $regex: search, $options: 'i' } },
    ];
  }

  if (req.user.role === 'BD') {
    filter.assignedTo = req.user._id;
  }

  const query = Lead.find(filter).populate('assignedTo', 'name email').populate('siteVisit materialAssessment proposal contract').sort({ createdAt: -1 });

  const result = await paginate(query, page, limit);

  res.status(200).json({ success: true, data: result.data, pagination: result.pagination });
};

exports.getLead = async (req, res) => {
  const lead = await Lead.findById(req.params.id)
    .populate('assignedTo', 'name email employeeId')
    .populate('siteVisit')
    .populate('materialAssessment')
    .populate('proposal')
    .populate('contract');

  if (!lead) {
    return res.status(404).json({ success: false, message: 'Lead not found' });
  }

  res.status(200).json({ success: true, data: lead });
};

exports.createLead = async (req, res) => {
  const { customerName, company, contactNumber, email, address, leadSource, notes } = req.body;

  if (!customerName) {
    return res.status(400).json({ success: false, message: 'Customer name is required' });
  }

  const leadData = { customerName, company, contactNumber, email, address, leadSource, notes };

  if (req.user.role === 'BD') {
    leadData.assignedTo = req.user._id;
  }

  const lead = await Lead.create(leadData);

  await logActivity(req.user._id, 'CREATE', 'Lead', { action: 'Lead created', leadId: lead.leadId, customerName }, req);

  res.status(201).json({ success: true, data: lead, message: 'Lead created successfully' });
};

exports.updateLead = async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });

  if (!lead) {
    return res.status(404).json({ success: false, message: 'Lead not found' });
  }

  await logActivity(req.user._id, 'UPDATE', 'Lead', { action: 'Lead updated', leadId: lead.leadId, changes: Object.keys(req.body) }, req);

  res.status(200).json({ success: true, data: lead, message: 'Lead updated successfully' });
};

exports.updateLeadStatus = async (req, res) => {
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ success: false, message: 'Status is required' });
  }

  const lead = await Lead.findById(req.params.id);
  if (!lead) {
    return res.status(404).json({ success: false, message: 'Lead not found' });
  }

  const previousStatus = lead.status;
  lead.status = status;
  lead.stage = status;
  await lead.save();

  if (status === 'Deal Closed') {
    const contract = await Contract.create({
      contractId: `CT-${Date.now().toString(36).toUpperCase()}`,
      leadId: lead._id,
      value: lead.kpiValue || 0,
      signedDate: new Date(),
      status: 'active',
      createdBy: req.user._id,
    });

    lead.contract = contract._id;
    await lead.save();
  }

  if (status === 'Forwarded To OSCM') {
    const materialIntake = await MaterialIntake.create({
      intakeId: `MI-${Date.now().toString(36).toUpperCase()}`,
      contractId: lead.contract,
      receivedBy: req.user._id,
      source: lead.company || lead.customerName,
      status: 'received',
    });

    lead.forwardedToOSCM = true;
    await lead.save();
  }

  await logActivity(req.user._id, 'UPDATE', 'Lead', { action: 'Lead status updated', leadId: lead.leadId, from: previousStatus, to: status }, req);

  const updatedLead = await Lead.findById(lead._id).populate('contract').populate('assignedTo', 'name email');

  res.status(200).json({ success: true, data: updatedLead, message: `Lead status updated to ${status}` });
};

exports.deleteLead = async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, { status: 'Lead Created' }, { new: true });

  if (!lead) {
    return res.status(404).json({ success: false, message: 'Lead not found' });
  }

  await logActivity(req.user._id, 'DELETE', 'Lead', { action: 'Lead soft deleted', leadId: lead.leadId }, req);

  res.status(200).json({ success: true, message: 'Lead deleted successfully' });
};

exports.getLeadStats = async (req, res) => {
  const filter = {};
  if (req.user.role === 'BD') {
    filter.assignedTo = req.user._id;
  }

  const [totalLeads, statusBreakdown, sourceBreakdown, closedLeads] = await Promise.all([
    Lead.countDocuments(filter),
    Lead.aggregate([{ $match: filter }, { $group: { _id: '$status', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    Lead.aggregate([{ $match: filter }, { $group: { _id: '$leadSource', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    Lead.countDocuments({ ...filter, status: 'Deal Closed' }),
  ]);

  const conversionRate = totalLeads > 0 ? parseFloat(((closedLeads / totalLeads) * 100).toFixed(2)) : 0;

  res.status(200).json({
    success: true,
    data: {
      total: totalLeads,
      byStatus: statusBreakdown,
      bySource: sourceBreakdown,
      closedDeals: closedLeads,
      conversionRate,
    },
  });
};
