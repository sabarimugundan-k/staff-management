const { v4: uuidv4 } = require('uuid');

const idCounters = {};

const generateId = (prefix = 'ID') => {
  if (!idCounters[prefix]) {
    idCounters[prefix] = 1000;
  }
  idCounters[prefix] += 1;
  return `${prefix}-${idCounters[prefix]}`;
};

const paginate = async (query, page = 1, limit = 20) => {
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));
  const skip = (pageNum - 1) * limitNum;

  const [data, total] = await Promise.all([
    query.skip(skip).limit(limitNum),
    query.model.countDocuments(query.getFilter()),
  ]);

  return {
    data,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum),
      hasNextPage: pageNum * limitNum < total,
      hasPrevPage: pageNum > 1,
    },
  };
};

const sanitize = (obj) => {
  if (!obj || typeof obj !== 'object') return obj;
  const sanitized = { ...obj };
  const sensitiveFields = ['password', 'token', 'secret', 'authorization', 'privateKey'];
  sensitiveFields.forEach(field => {
    if (field in sanitized) delete sanitized[field];
  });
  return sanitized;
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount || 0);
};

module.exports = { generateId, paginate, sanitize, formatCurrency };
