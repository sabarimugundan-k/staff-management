require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/greenera')
  .then(async () => {
    const db = mongoose.connection.db;
    const hash = await bcrypt.hash('Admin@123', 10);
    const r = await db.collection('users').updateMany({}, { $set: { password: hash } });
    console.log('Updated ' + r.modifiedCount + ' users');
    mongoose.disconnect();
  });
