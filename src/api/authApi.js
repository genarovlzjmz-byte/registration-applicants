import api from './axiosConfig';

export const loginApi = (data) => api.post('/auth/login', data);
