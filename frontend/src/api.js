import axios from 'axios';

const API_URL = 'https://hrms-lite-backend-sliy.onrender.com';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getEmployees = () => api.get('/employees/');
export const createEmployee = (data) => api.post('/employees/', data);
export const deleteEmployee = (id) => api.delete(`/employees/${id}`);

export const getAttendance = (employee_id, date) => {
    let url = '/attendance/';
    const params = [];
    if (employee_id) params.push(`employee_id=${employee_id}`);
    if (date) params.push(`date=${date}`);

    if (params.length > 0) {
        url += `?${params.join('&')}`;
    }
    return api.get(url);
};

export const markAttendance = (data) => api.post('/attendance/', data);

export const getDashboardStats = () => api.get('/dashboard-stats');
export const getEmployeeStats = () => api.get('/stats/employee-presence');

export default api;
