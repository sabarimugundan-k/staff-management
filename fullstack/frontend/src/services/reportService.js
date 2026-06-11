import api from './api';

const reportService = {
  getLeadReport: (params) => api.get('/reports/leads', { params }),

  getRevenueReport: (params) => api.get('/reports/revenue', { params }),

  getComplianceReport: () => api.get('/reports/compliance'),

  getInventoryReport: () => api.get('/reports/inventory'),

  getWasteIntakeReport: () => api.get('/reports/waste-intake'),

  getRefurbishmentReport: () => api.get('/reports/refurbishment'),

  getDepartmentPerformanceReport: () => api.get('/reports/department-performance'),

  exportPdf: (params) =>
    api.get('/reports/export/pdf', { params, responseType: 'blob' }),

  exportExcel: (params) =>
    api.get('/reports/export/excel', { params, responseType: 'blob' }),
};

export default reportService;
