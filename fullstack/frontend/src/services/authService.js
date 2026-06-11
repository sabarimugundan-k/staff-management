import api from './api';

const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),

  firebaseLogin: (idToken) => api.post('/auth/firebase-login', { idToken }),

  getMe: () => api.get('/auth/me'),

  logout: () => api.post('/auth/logout'),

  register: (userData) => api.post('/auth/register', userData),

  changePassword: (currentPassword, newPassword) =>
    api.post('/auth/change-password', { currentPassword, newPassword }),
};

export default authService;
