import axios from 'axios';

// Base URL configuration with fallback
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

// Default axios instance (public)
export default axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000, // 60 seconds timeout
});

// Private axios instance with authentication (cookies)
export const axiosPrivate = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true, // Send cookies with requests
  timeout: 60000,
});

// Request interceptor (no localStorage needed)
axiosPrivate.interceptors.request.use(
  (config) => {
    // توکن داخل کوکی هست → نیازی به دستکاری دستی هدر Authorization نیست
    // اگر بک‌اند نیاز به Authorization header داره، می‌تونی از کوکی سرور بگیری و سرور خودش اضافه کنه
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
axiosPrivate.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // 401 Unauthorized → معمولاً به خاطر منقضی شدن توکن
      // تلاش برای رفرش توکن
      try {
        await axios.post(
          `${BASE_URL}/auth/refresh`,
          {},
          { withCredentials: true }
        );

        // بعد از رفرش، درخواست اصلی رو دوباره اجرا می‌کنیم
        return axiosPrivate(error.config);
      } catch (refreshError) {
        // اگر رفرش شکست خورد → کاربر باید دوباره لاگین کنه
        if (typeof window !== 'undefined') {
          const currentPath = window.location.pathname;
          if (currentPath.includes('/admin')) {
            window.location.href = '/admin/login';
          } else {
            window.location.href = '/login';
          }
        }
      }
    }

    return Promise.reject(error);
  }
);
