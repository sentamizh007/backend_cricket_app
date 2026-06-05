import api from './axios';

export const startInnings = (data) => api.post('/scoring/innings', data);
export const addDelivery = (inningsId, data) => api.post(`/scoring/innings/${inningsId}/delivery`, data);
export const getInnings = (id) => api.get(`/scoring/innings/${id}`);
export const undoLastDelivery = (inningsId) => api.delete(`/scoring/innings/${inningsId}/delivery/last`);
