import axios from "axios";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });
export const registerRequest = (data) => api.post("/auth/signup", data);
export const verifyOtpRequest = (data) => api.post("/auth/verify-otp", data);
export const resendOtpRequest = (data) => api.post("/auth/resend-otp", data);
export const loginRequest = (data) => api.post("/auth/login", data);
export const forgotPasswordRequest = (data) => api.post("/auth/forgot-password", data);
export const resetPasswordRequest = (data) => api.post("/auth/reset-password", data);
export default api;