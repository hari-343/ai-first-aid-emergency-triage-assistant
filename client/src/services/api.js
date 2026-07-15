// services/api.js
// Centralized Axios instance for all API calls, with JWT attached automatically

import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
});

// Attach the JWT token (if present) to every outgoing request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Global response interceptor - handle expired/invalid tokens gracefully
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token invalid or expired - clear local storage
      // (Redirect to login is handled by ProtectedRoute / AuthContext)
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
    return Promise.reject(error);
  }
);

// ---------------- Auth API ----------------
export const signupApi = (data) => api.post("/auth/signup", data);
export const loginApi = (data) => api.post("/auth/login", data);
export const getMeApi = () => api.get("/auth/me");

// ---------------- Analysis API ----------------
export const submitAnalysisApi = (formData) =>
  api.post("/analysis", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// ---------------- Reports API ----------------
export const getReportsApi = () => api.get("/reports");
export const getReportByIdApi = (id) => api.get(`/reports/${id}`);
export const deleteReportApi = (id) => api.delete(`/reports/${id}`);

// ---------------- Profile API ----------------
export const getProfileApi = () => api.get("/profile");
export const updateProfileApi = (data) => api.put("/profile", data);

export const API_BASE_URL = API_URL.replace(/\/api\/?$/, "");

export default api;
