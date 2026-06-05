import api from './axios';

export const getMatches = () => api.get('/matches');
export const getLiveMatches = () => api.get('/matches/live');
export const getUpcomingMatches = () => api.get('/matches/upcoming');
export const getCompletedMatches = () => api.get('/matches/completed');
export const getMatch = (id) => api.get(`/matches/${id}`);
export const createMatch = (data) => api.post('/matches', data);
export const updateMatch = (id, data) => api.put(`/matches/${id}`, data);
export const deleteMatch = (id) => api.delete(`/matches/${id}`);
