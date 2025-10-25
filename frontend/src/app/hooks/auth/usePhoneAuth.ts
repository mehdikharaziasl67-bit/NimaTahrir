"use client";

import { useState } from "react";
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";
import useAuth from "@/app/hooks/auth/useAuth";
import toast from 'react-hot-toast';
import { PropUser } from "@/app/Params";

// Define response types for better type safety
interface CheckPhoneResponse {
  exists: boolean;
}

interface SendOtpResponse {
  status: boolean;
  message?: string;
}

interface VerifyOtpResponse {
  redirect: 'register' | 'home';
  message?: string;
  access_token: string;
  user?: PropUser;
}

export interface PhoneAuthState {
  step: 'phone' | 'register' | 'verify';
  phone: string;
  fullName: string;
  email: string;
  code: string;
  loading: boolean;
  error: string;
}

export function usePhoneAuth() {
  const axiosPrivate = useAxiosPrivate();
  const { login } = useAuth();

  const [state, setState] = useState<PhoneAuthState>({
    step: 'phone',
    phone: '',
    fullName: '',
    email: '',
    code: '',
    loading: false,
    error: ''
  });

  const updateState = (updates: Partial<PhoneAuthState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const resetState = () => {
    setState({
      step: 'phone',
      phone: '',
      fullName: '',
      email: '',
      code: '',
      loading: false,
      error: ''
    });
  };

  const checkPhone = async (phone: string): Promise<boolean> => {
    try {
      updateState({ loading: true, error: '' });
      const res = await axiosPrivate.post<CheckPhoneResponse>('/check-phone', { phone });
      return res.data.exists;
    } catch (error) {
      updateState({ error: 'خطایی در بررسی شماره تلفن رخ داد.' });
      toast.error('خطایی رخ داد. لطفاً دوباره تلاش کنید.');
      return false;
    } finally {
      updateState({ loading: false });
    }
  };

  const sendOtp = async (phone: string): Promise<boolean> => {
    try {
      updateState({ loading: true, error: '' });
      await axiosPrivate.post<SendOtpResponse>('/send-otp', { phone });
      toast.success('کد تایید ارسال شد.');
      return true;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'خطایی در ارسال کد رخ داد.';
      updateState({ error: errorMessage });
      toast.error(errorMessage);
      return false;
    } finally {
      updateState({ loading: false });
    }
  };

  const handlePhoneSubmit = async (phone: string) => {
    if (!/^09\d{9}$/.test(phone)) {
      updateState({ error: 'شماره تلفن معتبر نیست.' });
      return;
    }

    updateState({ phone });
    const phoneExists = await checkPhone(phone);
    
    if (phoneExists) {
      const otpSent = await sendOtp(phone);
      if (otpSent) {
        updateState({ step: 'verify' });
      }
    } else {
      updateState({ step: 'register' });
    }
  };

  const handleRegisterSubmit = async (fullName: string, email: string) => {
    if (!fullName.trim()) {
      updateState({ error: 'نام و نام خانوادگی الزامی است.' });
      return;
    }

    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      updateState({ error: 'ایمیل معتبر وارد کنید.' });
      return;
    }

    try {
      updateState({ loading: true, error: '', fullName, email });
      
      const formData = new FormData();
      formData.append('phone_number', state.phone);
      formData.append('full_name', fullName);
      formData.append('email', email);

      await axiosPrivate.post('/register', formData);
      const otpSent = await sendOtp(state.phone);
      
      if (otpSent) {
        toast.success('ثبت‌نام با موفقیت انجام شد. لطفاً کد تایید را وارد کنید.');
        updateState({ step: 'verify' });
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'ثبت‌نام ناموفق بود.';
      updateState({ error: errorMessage });
      toast.error(errorMessage);
    } finally {
      updateState({ loading: false });
    }
  };

  const handleVerifySubmit = async (code: string) => {
    if (!code.trim() || code.length < 4) {
      updateState({ error: 'کد تایید معتبر وارد کنید.' });
      return;
    }

    try {
      updateState({ loading: true, error: '', code });
      
      const res = await axiosPrivate.post<VerifyOtpResponse>('/verify-otp', { 
        phone: state.phone, 
        code 
      });
      
      if (res.data.redirect === 'home' && res.data.user && res.data.access_token) {
        login(res.data.user, res.data.access_token);
        toast.success(`خوش آمدید ${res.data.user.full_name}!`);
        return true;
      } else {
        updateState({ error: 'کد تایید نامعتبر است.' });
        return false;
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'تایید کد ناموفق بود.';
      updateState({ error: errorMessage });
      toast.error(errorMessage);
      return false;
    } finally {
      updateState({ loading: false });
    }
  };

  return {
    state,
    updateState,
    resetState,
    handlePhoneSubmit,
    handleRegisterSubmit,
    handleVerifySubmit
  };
}
