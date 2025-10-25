"use client";

import { useMemo, useEffect } from 'react';
import axios from 'axios';
import { useAdmin } from '@/app/providers/AdminContext';
import { createAdminAxios, handleApiError } from '@/app/utils/adminAxios';

export function useAdminApi() {
  const { token, clearAuth } = useAdmin();

  console.log('🔑 useAdminApi: token status:', { hasToken: !!token, tokenLength: token?.length });

  // ایجاد axios instance با توکن فعلی
  const adminApi = useMemo(() => {
    console.log('🚀 ایجاد adminApi instance با token:', { hasToken: !!token });
    return createAdminAxios(() => token);
  }, [token]);

  // اضافه کردن interceptor برای مدیریت خطاهای 401
  useMemo(() => {
    const responseInterceptor = adminApi.interceptors.response.use(
      (response: any) => response,
      (error: any) => {
        if (error.response?.status === 401) {
          // در صورت خطای 401، کاربر را از سیستم خارج کن
          clearAuth();
          
          // اختیاری: هدایت به صفحه لاگین
          if (typeof window !== 'undefined') {
            window.location.href = '/admin/login';
          }
        }
        return Promise.reject(error);
      }
    );

    // پاک کردن interceptor هنگام unmount
    return () => {
      adminApi.interceptors.response.eject(responseInterceptor);
    };
  }, [adminApi, clearAuth]);

  return {
    adminApi,
    handleApiError,
  };
}