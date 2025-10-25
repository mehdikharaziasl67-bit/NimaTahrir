// File: src/app/utils/adminAxios.ts
import axios, { AxiosInstance, AxiosRequestConfig } from "axios";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_ADMIN_URL || "http://localhost:8000/api/admin";

/**
 * ساخت axios instance برای پنل ادمین با JWT
 */
export function createAdminAxios(getToken: () => string | null): AxiosInstance {
  const instance = axios.create({
    baseURL: BASE_URL,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    timeout: 60000,
  });

  // اضافه کردن JWT Token قبل از ارسال درخواست
  instance.interceptors.request.use(
    (config: AxiosRequestConfig) => {
      config.headers = config.headers ?? {};
      const token = getToken();
      if (token) {
        (config.headers as any).Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  return instance;
}

/**
 * هندل کردن خطاهای API به شکل استاندارد
 */
export function handleApiError(error: any): never {
  if (error.response) {
    console.error("API Error:", error.response.data);
    throw new Error(error.response.data.message || "API Error");
  } else if (error.request) {
    console.error("No response received:", error.request);
    throw new Error("No response from server");
  } else {
    console.error("Error setting up request:", error.message);
    throw new Error(error.message);
  }
}
