"use client";

import { useEffect } from "react";
import { axiosPrivate } from "@/app/utils/axios";
import useRefreshToken from "./useRefreshToken";
import useAuth from "./auth/useAuth";

// تعریف نوع auth (بسته به نیازت می‌تونی کامل‌تر کنی)
interface Auth {
  accessToken?: string;
}

export default function useAxiosPrivate() {
  const refresh = useRefreshToken();
  const { auth } = useAuth();

  useEffect(() => {
    // 🎯 Interceptor برای درخواست‌ها
    const requestIntercept = axiosPrivate.interceptors.request.use(
      (config) => {
        return {
          ...config,
          headers: {
            ...config.headers,
            Authorization:
              config.headers?.Authorization ??
              `Bearer ${auth.accessToken}`,
          },
        };
      },
      (error) => Promise.reject(error)
    );

    // 🎯 Interceptor برای پاسخ‌ها
    const responseIntercept = axiosPrivate.interceptors.response.use(
      (response) => response,
      async (error) => {
        const prevRequest = error?.config as any;

        if (error?.response?.status === 403 && !prevRequest?.sent) {
          prevRequest.sent = true;
          const newAccessToken = await refresh();

          prevRequest.headers = {
            ...prevRequest.headers,
            Authorization: `Bearer ${newAccessToken}`,
          };

          return axiosPrivate(prevRequest);
        }

        return Promise.reject(error);
      }
    );

    // 🧹 پاک‌سازی interceptors
    return () => {
      axiosPrivate.interceptors.request.eject(requestIntercept);
      axiosPrivate.interceptors.response.eject(responseIntercept);
    };
  }, [auth, refresh]);

  return axiosPrivate;
};


