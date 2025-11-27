import api from './auth';

export const propertiesAPI = {
  getAll: async (filters = {}) => {
    const response = await api.get('/properties', { params: filters });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/properties/${id}`);
    return response.data;
  },

  create: async (propertyData) => {
    const response = await api.post('/properties', propertyData);
    return response.data;
  },

  update: async (id, propertyData) => {
    const response = await api.put(`/properties/${id}`, propertyData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/properties/${id}`);
    return response.data;
  },

  getByHost: async (hostId) => {
    const response = await api.get(`/properties/host/${hostId}`);
    return response.data;
  },

  search: async (query, filters = {}) => {
    const response = await api.get('/properties/search', {
      params: { q: query, ...filters },
    });
    return response.data;
  },
};

