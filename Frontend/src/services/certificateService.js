import api from './api';

export const certificateService = {
  apply: async (data) => {
    const response = await api.post('/certificates/apply', data);
    return response.data;
  },

  getMyApplications: async () => {
    const response = await api.get('/certificates/my');
    return response.data;
  },

  getHodPending: async () => {
    const response = await api.get('/certificates/hod/pending');
    return response.data;
  },

  getAdminPending: async () => {
    const response = await api.get('/certificates/admin/pending');
    return response.data;
  },

  hodAction: async (id, action, remark = '') => {
    const response = await api.put(`/certificates/hod/${id}/action`, {
      action,
      remark,
    });
    return response.data;
  },

  adminAction: async (id, action) => {
    const response = await api.put(`/certificates/admin/${id}/action`, {
      action,
    });
    return response.data;
  },
};

