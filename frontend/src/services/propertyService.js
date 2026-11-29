import api from './api';

export const fetchProperties = async () => {
    const response = await api.get('/api/properties');
    return response.data;
};