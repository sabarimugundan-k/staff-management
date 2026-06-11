const jwt = require('jsonwebtoken');
const User = require('../models/User');
const admin = require('../config/firebase');
const { logActivity } = require('../services/activityLogger');

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role, employeeId: user.employeeId, name: user.name, email: user.email, department: user.department },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

exports.register = async (req, res) => {
  const { employeeId, name, email, password, role, department, phone, region } = req.body;

  if (!employeeId || !name || !email || !password || !role) {
    return res.status(400).json({ success: false, message: 'Missing required fields: employeeId, name, email, password, role' });
  }

  const existingUser = await User.findOne({ $or: [{ email }, { employeeId }] });
  if (existingUser) {
    return res.status(400).json({ success: false, message: existingUser.email === email ? 'Email already exists' : 'Employee ID already exists' });
  }

  const user = await User.create({ employeeId, name, email, password, role, department, phone, region });

  await logActivity(req.user._id, 'CREATE', 'Auth', { action: 'User registered', userId: user._id, role }, req);

  res.status(201).json({ success: true, data: { id: user._id, employeeId: user.employeeId, name: user.name, email: user.email, role: user.role, department: user.department }, message: 'User registered successfully' });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required' });
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }

  if (user.status === 'inactive') {
    return res.status(401).json({ success: false, message: 'Account is deactivated. Contact admin.' });
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }

  const token = generateToken(user);

  await logActivity(user._id, 'LOGIN', 'Auth', { action: 'User logged in' }, req);

  res.status(200).json({
    success: true,
    data: { token, user: { id: user._id, employeeId: user.employeeId, name: user.name, email: user.email, role: user.role, department: user.department } },
    message: 'Login successful',
  });
};

exports.firebaseLogin = async (req, res) => {
  const { idToken } = req.body;

  if (!idToken) {
    return res.status(400).json({ success: false, message: 'Firebase ID token is required' });
  }

  const decoded = await admin.auth().verifyIdToken(idToken);

  let user = await User.findOne({ email: decoded.email });

  if (!user) {
    user = await User.create({
      employeeId: `FB-${decoded.uid.slice(-8).toUpperCase()}`,
      name: decoded.name || decoded.email.split('@')[0],
      email: decoded.email,
      password: `firebase-${decoded.uid}`,
      role: 'BD',
      firebaseUid: decoded.uid,
    });
  }

  if (user.status === 'inactive') {
    return res.status(401).json({ success: false, message: 'Account is deactivated. Contact admin.' });
  }

  const token = generateToken(user);

  await logActivity(user._id, 'LOGIN', 'Auth', { action: 'Firebase login', firebaseUid: decoded.uid }, req);

  res.status(200).json({
    success: true,
    data: { token, user: { id: user._id, employeeId: user.employeeId, name: user.name, email: user.email, role: user.role, department: user.department } },
    message: 'Firebase login successful',
  });
};

exports.getMe = async (req, res) => {
  const user = await User.findById(req.user._id).populate('department');

  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  res.status(200).json({ success: true, data: user });
};

exports.logout = async (req, res) => {
  await logActivity(req.user._id, 'LOGOUT', 'Auth', { action: 'User logged out' }, req);

  res.status(200).json({ success: true, message: 'Logged out successfully' });
};

exports.changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ success: false, message: 'Current password and new password are required' });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({ success: false, message: 'New password must be at least 6 characters' });
  }

  const user = await User.findById(req.user._id).select('+password');
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    return res.status(400).json({ success: false, message: 'Current password is incorrect' });
  }

  user.password = newPassword;
  await user.save();

  await logActivity(req.user._id, 'UPDATE', 'Auth', { action: 'Password changed' }, req);

  res.status(200).json({ success: true, message: 'Password changed successfully' });
};
