import api from './api';

const oscmService = {
  getBatches: (params) => api.get('/oscm/batches', { params }),

  getBatch: (id) => api.get(`/oscm/batches/${id}`),

  updateBatchStatus: (id, status) => api.put(`/oscm/batches/${id}/status`, { status }),

  segregateBatch: (id, data) => api.post(`/oscm/batches/${id}/segregate`, data),

  getInventory: () => api.get('/oscm/inventory'),

  updateInventory: (id, data) => api.put(`/oscm/inventory/${id}`, data),

  getWarehouses: () => api.get('/oscm/warehouse'),

  getOscmDashboard: () => api.get('/oscm/dashboard'),
};

export default oscmService;
