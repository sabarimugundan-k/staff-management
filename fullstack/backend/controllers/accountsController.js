const Payment = require('../models/Payment');
const Invoice = require('../models/Invoice');
const { paginate } = require('../utils/helpers');
const { logActivity } = require('../services/activityLogger');

exports.getPayments = async (req, res) => {
  const { page, limit, status, approvalStatus, startDate, endDate } = req.query;
  const filter = {};

  if (status) filter.status = status;
  if (approvalStatus) filter.approvalStatus = approvalStatus;
  if (startDate || endDate) {
    filter.paymentDate = {};
    if (startDate) filter.paymentDate.$gte = new Date(startDate);
    if (endDate) filter.paymentDate.$lte = new Date(endDate);
  }

  const query = Payment.find(filter)
    .populate('contractId', 'contractId value')
    .populate('customerId', 'name company')
    .populate('approvedBy', 'name email')
    .populate('submittedBy', 'name email')
    .sort({ createdAt: -1 });

  const result = await paginate(query, page, limit);

  res.status(200).json({ success: true, data: result.data, pagination: result.pagination });
};

exports.getPayment = async (req, res) => {
  const payment = await Payment.findById(req.params.id)
    .populate('contractId', 'contractId value status')
    .populate('customerId', 'name company email')
    .populate('approvedBy', 'name email')
    .populate('submittedBy', 'name email');

  if (!payment) {
    return res.status(404).json({ success: false, message: 'Payment not found' });
  }

  res.status(200).json({ success: true, data: payment });
};

exports.createPayment = async (req, res) => {
  const { contractId, customerId, materialValue, processingCost, paymentDate, paymentMethod, paymentType, notes } = req.body;

  if (!customerId || materialValue === undefined) {
    return res.status(400).json({ success: false, message: 'Missing required fields: customerId, materialValue' });
  }

  const netAmount = (parseFloat(materialValue) || 0) - (parseFloat(processingCost) || 0);

  const payment = await Payment.create({
    paymentId: `PAY-${Date.now().toString(36).toUpperCase()}`,
    contractId,
    customerId,
    materialValue,
    processingCost: processingCost || 0,
    netAmount,
    paymentDate,
    paymentMethod,
    paymentType,
    notes,
    submittedBy: req.user._id,
  });

  await logActivity(req.user._id, 'CREATE', 'Accounts', { action: 'Payment created', paymentId: payment.paymentId, netAmount }, req);

  res.status(201).json({ success: true, data: payment, message: 'Payment created successfully' });
};

exports.updatePayment = async (req, res) => {
  const updateData = { ...req.body };

  if (updateData.materialValue !== undefined || updateData.processingCost !== undefined) {
    const payment = await Payment.findById(req.params.id);
    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }
    const materialValue = updateData.materialValue ?? payment.materialValue;
    const processingCost = updateData.processingCost ?? payment.processingCost;
    updateData.netAmount = (parseFloat(materialValue) || 0) - (parseFloat(processingCost) || 0);
  }

  const updatedPayment = await Payment.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true })
    .populate('customerId', 'name company')
    .populate('submittedBy', 'name email');

  if (!updatedPayment) {
    return res.status(404).json({ success: false, message: 'Payment not found' });
  }

  await logActivity(req.user._id, 'UPDATE', 'Accounts', { action: 'Payment updated', paymentId: updatedPayment.paymentId, changes: Object.keys(req.body) }, req);

  res.status(200).json({ success: true, data: updatedPayment, message: 'Payment updated successfully' });
};

exports.approvePayment = async (req, res) => {
  const payment = await Payment.findById(req.params.id);
  if (!payment) {
    return res.status(404).json({ success: false, message: 'Payment not found' });
  }

  payment.status = 'approved';
  payment.approvalStatus = 'approved';
  payment.approvedBy = req.user._id;
  payment.approvedAt = new Date();
  await payment.save();

  await logActivity(req.user._id, 'APPROVE', 'Accounts', { action: 'Payment approved', paymentId: payment.paymentId }, req);

  res.status(200).json({ success: true, data: payment, message: 'Payment approved successfully' });
};

exports.rejectPayment = async (req, res) => {
  const { reason } = req.body;

  const payment = await Payment.findById(req.params.id);
  if (!payment) {
    return res.status(404).json({ success: false, message: 'Payment not found' });
  }

  payment.status = 'rejected';
  payment.approvalStatus = 'rejected';
  payment.approvedBy = req.user._id;
  payment.approvedAt = new Date();
  payment.notes = reason || 'Rejected without reason';
  await payment.save();

  await logActivity(req.user._id, 'REJECT', 'Accounts', { action: 'Payment rejected', paymentId: payment.paymentId, reason }, req);

  res.status(200).json({ success: true, data: payment, message: 'Payment rejected' });
};

exports.getInvoices = async (req, res) => {
  const { page, limit } = req.query;

  const query = Invoice.find()
    .populate('contractId', 'contractId value')
    .populate('paymentId', 'paymentId netAmount')
    .populate('customerId', 'name company')
    .sort({ createdAt: -1 });

  const result = await paginate(query, page, limit);

  res.status(200).json({ success: true, data: result.data, pagination: result.pagination });
};

exports.generateInvoice = async (req, res) => {
  const { paymentId } = req.body;

  if (!paymentId) {
    return res.status(400).json({ success: false, message: 'Payment ID is required' });
  }

  const payment = await Payment.findById(paymentId);
  if (!payment) {
    return res.status(404).json({ success: false, message: 'Payment not found' });
  }

  const invoiceCount = await Invoice.countDocuments();
  const invoiceNumber = `INV-${String(invoiceCount + 1).padStart(6, '0')}`;

  const invoice = await Invoice.create({
    invoiceId: `INV-${Date.now().toString(36).toUpperCase()}`,
    contractId: payment.contractId,
    paymentId: payment._id,
    customerId: payment.customerId,
    invoiceNumber,
    amount: payment.netAmount,
    tax: 0,
    totalAmount: payment.netAmount,
    status: 'generated',
    issuedDate: new Date(),
  });

  await logActivity(req.user._id, 'CREATE', 'Accounts', { action: 'Invoice generated', invoiceNumber, paymentId: payment.paymentId }, req);

  res.status(201).json({ success: true, data: invoice, message: 'Invoice generated successfully' });
};

exports.updateInvoiceStatus = async (req, res) => {
  const { status } = req.body;

  if (!status || !['paid', 'cancelled'].includes(status)) {
    return res.status(400).json({ success: false, message: 'Valid status is required (paid, cancelled)' });
  }

  const updateData = { status };
  if (status === 'paid') updateData.paidDate = new Date();

  const invoice = await Invoice.findByIdAndUpdate(req.params.id, updateData, { new: true });

  if (!invoice) {
    return res.status(404).json({ success: false, message: 'Invoice not found' });
  }

  await logActivity(req.user._id, 'UPDATE', 'Accounts', { action: 'Invoice status updated', invoiceId: invoice.invoiceId, status }, req);

  res.status(200).json({ success: true, data: invoice, message: `Invoice ${status} successfully` });
};

exports.getRevenueSummary = async (req, res) => {
  const payments = await Payment.find({ approvalStatus: 'approved' });

  const totalRevenue = payments.reduce((sum, p) => sum + (p.netAmount > 0 ? p.netAmount : 0), 0);
  const totalExpense = payments.reduce((sum, p) => sum + (p.netAmount < 0 ? Math.abs(p.netAmount) : 0), 0);
  const totalProcessingCost = payments.reduce((sum, p) => sum + (p.processingCost || 0), 0);

  res.status(200).json({
    success: true,
    data: {
      totalRevenue,
      totalExpense,
      totalProcessingCost,
      netProfit: totalRevenue - totalExpense - totalProcessingCost,
      totalTransactions: payments.length,
    },
  });
};

exports.getMonthlyReport = async (req, res) => {
  const monthlyData = await Payment.aggregate([
    { $match: { approvalStatus: 'approved' } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m', date: '$paymentDate' } },
        totalRevenue: { $sum: { $cond: [{ $gte: ['$netAmount', 0] }, '$netAmount', 0] } },
        totalExpense: { $sum: { $cond: [{ $lt: ['$netAmount', 0] }, { $abs: '$netAmount' }, 0] } },
        processingCost: { $sum: '$processingCost' },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: -1 } },
  ]);

  res.status(200).json({ success: true, data: monthlyData });
};
