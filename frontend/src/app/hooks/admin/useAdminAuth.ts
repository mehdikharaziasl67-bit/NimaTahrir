"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { axiosPrivate } from '@/app/utils/axios';
import { useAdmin } from '@/app/providers/AdminContext';
import { CheckAdminResponse, SendOtpResponse, VerifyOtpResponse, ApiError } from '@/app/models/Admin';
import toast from 'react-hot-toast';

export function useAdminAuth() {
  const router = useRouter();
  const { setAuthData, clearAuth } = useAdmin();
  const [loading, setLoading] = useState(false);

  // بررسی وجود ادمین
  const checkAdmin = async (loginMethod: 'phone' | 'email', identifier: string): Promise<boolean> => {
    setLoading(true);
    try {
      const data = {
        login_method: loginMethod,
        [loginMethod === 'phone' ? 'phone_number' : 'email']: identifier
      };

      const response = await axiosPrivate.post<CheckAdminResponse>('/admin/check-admin', data);
      return response.data.exists;
    } catch (error) {
      const apiError = error as { response?: { data?: ApiError } };
      toast.error(apiError.response?.data?.message || 'خطا در بررسی اطلاعات');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // ارسال OTP
  const sendOtp = async (loginMethod: 'phone' | 'email', identifier: string): Promise<boolean> => {
    setLoading(true);
    try {
      const data = {
        login_method: loginMethod,
        [loginMethod === 'phone' ? 'phone_number' : 'email']: identifier
      };

      const response = await axiosPrivate.post<SendOtpResponse>('/admin/send-otp', data);
      toast.success(response.data.message);
      return true;
    } catch (error) {
      const apiError = error as { response?: { data?: ApiError } };
      toast.error(apiError.response?.data?.message || 'خطا در ارسال کد تایید');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // تایید OTP و ورود
  const verifyOtp = async (loginMethod: 'phone' | 'email', identifier: string, otp: string): Promise<boolean> => {
    setLoading(true);
    try {
      const data = {
        login_method: loginMethod,
        [loginMethod === 'phone' ? 'phone_number' : 'email']: identifier,
        otp: otp
      };

      console.log('🔐 ارسال درخواست تایید OTP:', data);
      const response = await axiosPrivate.post<VerifyOtpResponse>('/admin/verify-otp', data);
      console.log('✅ پاسخ موفق API:', response.data);
      
      // ذخیره توکن و اطلاعات ادمین در context
      console.log('💾 ذخیره اطلاعات در context...');
      setAuthData(response.data.access_token, response.data.admin);
      console.log('🎯 هدایت به /admin...');
      
      toast.success('با موفقیت وارد شدید');
      router.push('/admin');
      return true;
    } catch (error) {
      console.error('❌ خطا در تایید OTP:', error);
      const apiError = error as { response?: { data?: ApiError } };
      toast.error(apiError.response?.data?.message || 'کد تایید نادرست است');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // خروج از سیستم
  const logout = async (): Promise<void> => {
    setLoading(true);
    try {
      await axiosPrivate.post('/admin/logout');
    } catch (error) {
      // در صورت خطا، همچنان از سیستم خارج می‌شویم
      console.error('خطا در خروج از سیستم:', error);
    } finally {
      clearAuth();
      toast.success('با موفقیت خارج شدید');
      router.push('/admin/login');
      setLoading(false);
    }
  };

  return {
    checkAdmin,
    sendOtp,
    verifyOtp,
    logout,
    loading,
  };
}