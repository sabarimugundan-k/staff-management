import api from './api';

const complianceService = {
  getTasks: (params) => api.get('/compliance/tasks', { params }),

  getTask: (id) => api.get(`/compliance/tasks/${id}`),

  createTask: (data) => api.post('/compliance/tasks', data),

  updateTask: (id, data) => api.put(`/compliance/tasks/${id}`, data),

  updateTaskStatus: (id, status) => api.patch(`/compliance/tasks/${id}/status`, { status }),

  uploadEvidence: (id, formData) =>
    api.post(`/compliance/tasks/${id}/evidence`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  getComplianceDashboard: () => api.get('/compliance/dashboard'),
};

export default complianceService;
