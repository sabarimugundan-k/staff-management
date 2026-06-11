import api from './api';

const refurbService = {
  getDevices: (params) => api.get('/refurb/devices', { params }),

  getDevice: (id) => api.get(`/refurb/devices/${id}`),

  createDevice: (data) => api.post('/refurb/devices', data),

  updateDevice: (id, data) => api.put(`/refurb/devices/${id}`, data),

  updateDeviceStatus: (id, status) => api.patch(`/refurb/devices/${id}/status`, { status }),

  addTestingRecord: (id, data) => api.post(`/refurb/devices/${id}/testing`, data),

  addRepairRecord: (id, data) => api.post(`/refurb/devices/${id}/repair`, data),

  addQualityCheck: (id, data) => api.post(`/refurb/devices/${id}/quality`, data),

  addResale: (id, data) => api.post(`/refurb/devices/${id}/resale`, data),

  getRefurbDashboard: () => api.get('/refurb/dashboard'),

  getRefurbInventory: () => api.get('/refurb/inventory'),
};

export default refurbService;
