const ActivityLog = require('../models/ActivityLog');

const logActivity = async (userId, action, module, details = {}, req = null) => {
  try {
    const logEntry = {
      userId,
      action,
      module,
      details,
      timestamp: new Date(),
    };

    if (req) {
      logEntry.ipAddress = req.ip || req.connection?.remoteAddress || null;
      logEntry.userAgent = req.get('User-Agent') || null;
    }

    await ActivityLog.create(logEntry);
  } catch (error) {
    console.error(`Activity logging failed [${module}:${action}]:`, error.message);
  }
};

module.exports = { logActivity };
