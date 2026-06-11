import api from './api';

const kpiService = {
  getKpis: (params) => api.get('/kpis', { params }),

  createKpi: (data) => api.post('/kpis', data),

  updateKpi: (id, data) => api.put(`/kpis/${id}`, data),

  getKpiDashboard: () => api.get('/kpis/dashboard'),

  getUserKpiHistory: (userId) => api.get(`/kpis/user/${userId}`),

  calculateKpi: () => api.post('/kpis/calculate'),
};

export default kpiService;
