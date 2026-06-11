const ComplianceTask = require('../models/ComplianceTask');
const Department = require('../models/Department');
const cloudinary = require('../config/cloudinary');
const { paginate } = require('../utils/helpers');
const { logActivity } = require('../services/activityLogger');

exports.getTasks = async (req, res) => {
  const { page, limit, status, priority, department, assignedTo } = req.query;
  const filter = {};

  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (department) filter.assignedDepartment = department;
  if (assignedTo) filter.assignedTo = assignedTo;

  if (req.user.role === 'COMPLIANCE') {
    filter.assignedTo = req.user._id;
  }

  const query = ComplianceTask.find(filter)
    .populate('assignedDepartment', 'name code')
    .populate('assignedTo', 'name email')
    .populate('createdBy', 'name email')
    .populate('evidence.uploadedBy', 'name email')
    .sort({ createdAt: -1 });

  const result = await paginate(query, page, limit);

  res.status(200).json({ success: true, data: result.data, pagination: result.pagination });
};

exports.getTask = async (req, res) => {
  const task = await ComplianceTask.findById(req.params.id)
    .populate('assignedDepartment', 'name code')
    .populate('assignedTo', 'name email')
    .populate('createdBy', 'name email')
    .populate('verifiedBy', 'name email')
    .populate('evidence.uploadedBy', 'name email');

  if (!task) {
    return res.status(404).json({ success: false, message: 'Compliance task not found' });
  }

  res.status(200).json({ success: true, data: task });
};

exports.createTask = async (req, res) => {
  const { title, description, assignedDepartment, assignedTo, dueDate, priority } = req.body;

  if (!title) {
    return res.status(400).json({ success: false, message: 'Title is required' });
  }

  const task = await ComplianceTask.create({
    taskId: `CT-${Date.now().toString(36).toUpperCase()}`,
    title,
    description,
    assignedDepartment,
    assignedTo,
    dueDate,
    priority,
    createdBy: req.user._id,
  });

  await logActivity(req.user._id, 'CREATE', 'Compliance', { action: 'Compliance task created', taskId: task.taskId, title }, req);

  res.status(201).json({ success: true, data: task, message: 'Compliance task created successfully' });
};

exports.updateTask = async (req, res) => {
  const task = await ComplianceTask.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    .populate('assignedDepartment', 'name code')
    .populate('assignedTo', 'name email');

  if (!task) {
    return res.status(404).json({ success: false, message: 'Compliance task not found' });
  }

  await logActivity(req.user._id, 'UPDATE', 'Compliance', { action: 'Compliance task updated', taskId: task.taskId, changes: Object.keys(req.body) }, req);

  res.status(200).json({ success: true, data: task, message: 'Compliance task updated successfully' });
};

exports.updateTaskStatus = async (req, res) => {
  const { status, verificationNotes } = req.body;

  if (!status) {
    return res.status(400).json({ success: false, message: 'Status is required' });
  }

  const task = await ComplianceTask.findById(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: 'Compliance task not found' });
  }

  task.status = status;

  if (status === 'completed') {
    task.verifiedAt = new Date();
    task.verifiedBy = req.user._id;
    task.verificationNotes = verificationNotes || '';
  }

  await task.save();

  await logActivity(req.user._id, 'UPDATE', 'Compliance', { action: 'Compliance task status updated', taskId: task.taskId, status }, req);

  const updatedTask = await ComplianceTask.findById(task._id)
    .populate('assignedDepartment', 'name code')
    .populate('assignedTo', 'name email')
    .populate('verifiedBy', 'name email');

  res.status(200).json({ success: true, data: updatedTask, message: `Task status updated to ${status}` });
};

exports.uploadEvidence = async (req, res) => {
  const task = await ComplianceTask.findById(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: 'Compliance task not found' });
  }

  if (!req.file) {
    return res.status(400).json({ success: false, message: 'File is required' });
  }

  const result = await cloudinary.uploader.upload(req.file.path, {
    folder: 'compliance-evidence',
    resource_type: 'auto',
  });

  task.evidence.push({
    type: req.file.mimetype,
    url: result.secure_url,
    uploadedAt: new Date(),
    uploadedBy: req.user._id,
  });

  await task.save();

  await logActivity(req.user._id, 'UPDATE', 'Compliance', { action: 'Evidence uploaded', taskId: task.taskId, fileUrl: result.secure_url }, req);

  res.status(200).json({ success: true, data: task, message: 'Evidence uploaded successfully' });
};

exports.getDashboard = async (req, res) => {
  const now = new Date();

  const [openTasks, inProgressTasks, completedTasks, verifiedTasks, overdueTasks, statusBreakdown, departmentStatus] = await Promise.all([
    ComplianceTask.countDocuments({ status: 'open' }),
    ComplianceTask.countDocuments({ status: 'in-progress' }),
    ComplianceTask.countDocuments({ status: 'completed' }),
    ComplianceTask.countDocuments({ status: 'verified' }),
    ComplianceTask.countDocuments({ status: { $ne: 'verified' }, dueDate: { $lt: now } }),
    ComplianceTask.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    ComplianceTask.aggregate([
      {
        $group: {
          _id: '$assignedDepartment',
          total: { $sum: 1 },
          open: { $sum: { $cond: [{ $eq: ['$status', 'open'] }, 1, 0] } },
          completed: { $sum: { $cond: [{ $eq: ['$status', 'verified'] }, 1, 0] } },
        },
      },
      {
        $lookup: { from: 'departments', localField: '_id', foreignField: '_id', as: 'department' },
      },
      { $unwind: { path: '$department', preserveNullAndEmptyArrays: true } },
    ]),
  ]);

  res.status(200).json({
    success: true,
    data: {
      open: openTasks,
      inProgress: inProgressTasks,
      completed: completedTasks,
      verified: verifiedTasks,
      overdue: overdueTasks,
      statusBreakdown,
      departmentStatus,
      total: openTasks + inProgressTasks + completedTasks + verifiedTasks,
    },
  });
};
