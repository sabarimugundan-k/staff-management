const User = require('../models/User');
const { paginate } = require('../utils/helpers');
const { logActivity } = require('../services/activityLogger');

exports.getUsers = async (req, res) => {
  const { page, limit, role, department, status, search } = req.query;
  const filter = {};

  if (role) filter.role = role;
  if (department) filter.department = department;
  if (status) filter.status = status;
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  const query = User.find(filter).populate('department', 'name code').sort({ createdAt: -1 });

  const result = await paginate(query, page, limit);

  res.status(200).json({ success: true, data: result.data, pagination: result.pagination });
};

exports.getUser = async (req, res) => {
  const user = await User.findById(req.params.id).populate('department', 'name code');

  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  res.status(200).json({ success: true, data: user });
};

exports.createUser = async (req, res) => {
  const { employeeId, name, email, password, role, department, phone, region } = req.body;

  if (!employeeId || !name || !email || !password || !role) {
    return res.status(400).json({ success: false, message: 'Missing required fields: employeeId, name, email, password, role' });
  }

  const existingUser = await User.findOne({ $or: [{ email }, { employeeId }] });
  if (existingUser) {
    return res.status(400).json({ success: false, message: existingUser.email === email ? 'Email already exists' : 'Employee ID already exists' });
  }

  const user = await User.create({ employeeId, name, email, password, role, department, phone, region });

  await logActivity(req.user._id, 'CREATE', 'User', { action: 'User created', userId: user._id, role }, req);

  res.status(201).json({ success: true, data: user, message: 'User created successfully' });
};

exports.updateUser = async (req, res) => {
  const { password, ...updateData } = req.body;

  if (password) {
    return res.status(400).json({ success: false, message: 'Cannot change password through this endpoint. Use change-password instead.' });
  }

  const user = await User.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true }).populate('department', 'name code');

  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  await logActivity(req.user._id, 'UPDATE', 'User', { action: 'User updated', userId: user._id, changes: Object.keys(updateData) }, req);

  res.status(200).json({ success: true, data: user, message: 'User updated successfully' });
};

exports.toggleUserStatus = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  user.status = user.status === 'active' ? 'inactive' : 'active';
  await user.save();

  await logActivity(req.user._id, 'UPDATE', 'User', { action: 'User status toggled', userId: user._id, newStatus: user.status }, req);

  res.status(200).json({ success: true, data: user, message: `User ${user.status === 'active' ? 'activated' : 'deactivated'} successfully` });
};

exports.getUsersByDepartment = async (req, res) => {
  const { dept } = req.params;

  const Department = require('../models/Department');
  const department = await Department.findOne({ code: dept.toUpperCase() });

  if (!department) {
    return res.status(404).json({ success: false, message: 'Department not found' });
  }

  const users = await User.find({ department: department._id, status: 'active' }).populate('department', 'name code').sort({ name: 1 });

  res.status(200).json({ success: true, data: users });
};
