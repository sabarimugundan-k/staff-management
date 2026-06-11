const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Department = require('../models/Department');

const DEPARTMENTS = [
  { name: 'Business Development', code: 'BD', description: 'Business Development & Sales' },
  { name: 'HR', code: 'HR', description: 'Human Resources' },
  { name: 'Compliance', code: 'COMPLIANCE', description: 'Regulatory Compliance' },
  { name: 'Accounts', code: 'ACCOUNTS', description: 'Finance & Accounts' },
  { name: 'OSCM', code: 'OSCM', description: 'Operations & Supply Chain' },
  { name: 'Refurbishment', code: 'REFURB', description: 'Refurbishment & Resale' },
  { name: 'Super Admin', code: 'SA', description: 'Super Administrator' },
];

const USERS = [
  { name: 'Admin', email: 'admin@greenrecyclers.com', password: 'Admin@123', role: 'SUPER_ADMIN', department: 'SA', employeeId: 'SA-001' },
  { name: 'HR Manager', email: 'hr@greenrecyclers.com', password: 'HR@Green2026', role: 'HR', department: 'HR', employeeId: 'HR-001' },
  { name: 'Sarah Johnson', email: 'sarah@greenrecyclers.com', password: 'Sarah@123', role: 'BD', department: 'BD', employeeId: 'BD-001' },
  { name: 'James Williams', email: 'james@greenrecyclers.com', password: 'James@123', role: 'BD', department: 'BD', employeeId: 'BD-002' },
  { name: 'Emma Davis', email: 'emma@greenrecyclers.com', password: 'Emma@123', role: 'BD', department: 'BD', employeeId: 'BD-003' },
  { name: 'Michael Brown', email: 'michael@greenrecyclers.com', password: 'Michael@123', role: 'BD', department: 'BD', employeeId: 'BD-004' },
  { name: 'Sophia Miller', email: 'sophia@greenrecyclers.com', password: 'Sophia@123', role: 'BD', department: 'BD', employeeId: 'BD-005' },
  { name: 'Daniel Wilson', email: 'daniel@greenrecyclers.com', password: 'Daniel@123', role: 'BD', department: 'BD', employeeId: 'BD-006' },
  { name: 'Olivia Taylor', email: 'olivia@greenrecyclers.com', password: 'Olivia@123', role: 'BD', department: 'BD', employeeId: 'BD-007' },
  { name: 'William Anderson', email: 'william@greenrecyclers.com', password: 'William@123', role: 'BD', department: 'BD', employeeId: 'BD-008' },
  { name: 'Carol Martinez', email: 'carol@greenrecyclers.com', password: 'Carol@123', role: 'COMPLIANCE', department: 'COMPLIANCE', employeeId: 'COMP-001' },
  { name: 'Robert Thomas', email: 'robert@greenrecyclers.com', password: 'Robert@123', role: 'COMPLIANCE', department: 'COMPLIANCE', employeeId: 'COMP-002' },
  { name: 'David Clark', email: 'david@greenrecyclers.com', password: 'David@123', role: 'ACCOUNTS', department: 'ACCOUNTS', employeeId: 'ACC-001' },
  { name: 'Alice Green', email: 'alice@greenrecyclers.com', password: 'Alice@123', role: 'OSCM', department: 'OSCM', employeeId: 'OSCM-001' },
  { name: 'Refurb Manager', email: 'ref@greenrecyclers.com', password: 'Ref@Green2026', role: 'REFURB', department: 'REFURB', employeeId: 'REF-001' },
];

const seedDatabase = async () => {
  try {
    const existingUsers = await User.countDocuments();
    if (existingUsers > 0) {
      console.log('Database already seeded. Skipping...');
      return;
    }

    console.log('Seeding database...');

    const departmentDocs = await Department.insertMany(DEPARTMENTS);
    const deptMap = {};
    departmentDocs.forEach(d => { deptMap[d.code] = d._id; });
    console.log(`${departmentDocs.length} departments created.`);

    const hashedUsers = await Promise.all(
      USERS.map(async (user) => {
        const deptId = deptMap[user.department];
        if (!deptId) throw new Error(`Department code "${user.department}" not found for user ${user.email}`);
        return {
          ...user,
          department: deptId,
          password: await bcrypt.hash(user.password, 12),
          isActive: true,
        };
      })
    );

    const userDocs = await User.insertMany(hashedUsers);
    console.log(`${userDocs.length} users created.`);

    console.log('Database seeded successfully.');
  } catch (error) {
    console.error('Seeding failed:', error.message);
    throw error;
  }
};

module.exports = seedDatabase;
