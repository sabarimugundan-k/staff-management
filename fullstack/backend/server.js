require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./config/db');
const seedDatabase = require('./utils/seedData');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const leadRoutes = require('./routes/leadRoutes');
const complianceRoutes = require('./routes/complianceRoutes');
const refurbRoutes = require('./routes/refurbRoutes');
const kpiRoutes = require('./routes/kpiRoutes');
const reportRoutes = require('./routes/reportRoutes');
const accountsRoutes = require('./routes/accountsRoutes');
const oscmRoutes = require('./routes/oscmRoutes');
const uploadRoutes = require('./routes/uploadRoutes');

const app = express();

connectDB().then(async () => {
  try {
    await seedDatabase();
  } catch (err) {
    console.warn('Seed skipped or failed:', err.message);
  }
});

app.use(cors());
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      scriptSrcAttr: ["'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https:"],
      imgSrc: ["'self'", "data:"],
      fontSrc: ["'self'", "https:", "data:"],
      formAction: ["'self'"],
      frameAncestors: ["'self'"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: [],
    },
  },
}));
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use(express.static(path.join(__dirname, '..', '..')));

app.get('/api/v1/health', (req, res) => {
  res.json({ success: true, message: 'Green Era Recyclers API is running', timestamp: new Date() });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/leads', leadRoutes);
app.use('/api/v1/compliance', complianceRoutes);
app.use('/api/v1/refurb', refurbRoutes);
app.use('/api/v1/kpi', kpiRoutes);
app.use('/api/v1/reports', reportRoutes);
app.use('/api/v1/accounts', accountsRoutes);
app.use('/api/v1/oscm', oscmRoutes);
app.use('/api/v1/upload', uploadRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.stack || err.message);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n  🚀  Server running at http://localhost:${PORT}\n  📚  API Base: http://localhost:${PORT}/api/v1\n  💚  Green Era Recyclers\n`);
});

module.exports = app;
