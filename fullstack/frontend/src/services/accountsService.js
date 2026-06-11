import api from './api';

const accountsService = {
  getPayments: (params) => api.get('/accounts/payments', { params }),

  createPayment: (data) => api.post('/accounts/payments', data),

  approvePayment: (id) => api.patch(`/accounts/payments/${id}/approve`),

  rejectPayment: (id) => api.patch(`/accounts/payments/${id}/reject`),

  getInvoices: () => api.get('/accounts/invoices'),

  generateInvoice: (data) => api.post('/accounts/invoices', data),

  updateInvoiceStatus: (id, status) => api.patch(`/accounts/invoices/${id}/status`, { status }),

  getRevenueSummary: () => api.get('/accounts/reports/summary'),
};

export default accountsService;
