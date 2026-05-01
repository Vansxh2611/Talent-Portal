import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5001/api',
});

// Attach JWT token to every request if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Auth ──────────────────────────────────────────────────────────────────────
export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);

// ── Jobs ──────────────────────────────────────────────────────────────────────
export const getAllJobs = () => API.get('/jobs');
export const getMyJobs = () => API.get('/jobs/my');
export const getJobById = (id) => API.get(`/jobs/${id}`);
export const createJob = (data) => API.post('/jobs', data);
export const updateJob = (id, data) => API.put(`/jobs/${id}`, data);
export const deleteJob = (id) => API.delete(`/jobs/${id}`);

// ── Applications ──────────────────────────────────────────────────────────────
export const applyToJob = (formData) =>
  API.post('/applications/apply', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
export const getMyApplications = () => API.get('/applications/my');
export const getApplicantsForJob = (jobId) => API.get(`/applications/job/${jobId}`);
export const updateApplicationStatus = (id, status) => API.patch(`/applications/${id}/status`, { status });

// ── Admin ─────────────────────────────────────────────────────────────────────
export const getAdminStats = () => API.get('/admin/stats');
export const getAdminUsers = () => API.get('/admin/users');
export const deleteUser = (id) => API.delete(`/admin/users/${id}`);
export const getAdminJobs = () => API.get('/admin/jobs');
export const deleteAdminJob = (id) => API.delete(`/admin/jobs/${id}`);
