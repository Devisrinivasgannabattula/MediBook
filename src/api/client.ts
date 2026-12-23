import axios from 'axios';

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

api.interceptors.response.use(
    r => r,
    e => {
        const message = e.response?.data?.message ||
            'Unable to connect. Please try again.';
        return Promise.reject(new Error(message));
    }
);