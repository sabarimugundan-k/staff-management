import api from './api';

const leadService = {
  getLeads: (params) => api.get('/leads', { params }),

  getLead: (id) => api.get(`/leads/${id}`),

  createLead: (data) => api.post('/leads', data),

  updateLead: (id, data) => api.put(`/leads/${id}`, data),

  updateLeadStatus: (id, status) => api.patch(`/leads/${id}/status`, { status }),

  deleteLead: (id) => api.delete(`/leads/${id}`),

  getLeadStats: () => api.get('/leads/stats/dashboard'),
};

export default leadService;
