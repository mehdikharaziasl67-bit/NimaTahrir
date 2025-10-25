/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars, react-hooks/exhaustive-deps, react/no-unescaped-entities */
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Phone, Shield, ArrowRight, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAdminAuth } from '@/app/hooks/admin/useAdminAuth';
import { CheckAdminResponse, SendOtpResponse, VerifyOtpResponse, ApiError } from '@/app/models/Admin';
import { axiosPrivate } from '@/app/utils/axios';
import { useAdmin } from '@/app/providers/AdminContext';

interface AdminLoginStep {
  step: 'method' | 'contact' | 'otp';
  method: 'phone' | 'email' | null;
  contact: string;
  isVerified: boolean;
}

export default function AdminLoginPage() {
  const router = useRouter();
  const { setAuthData } = useAdmin();
  const { checkAdmin: checkAdminHook, sendOtp: sendOtpHook, verifyOtp: verifyOtpHook, loading } = useAdminAuth();
  
  const [loginState, setLoginState] = useState<AdminLoginStep>({
    step: 'method',
    method: null,
    contact: '',
    isVerified: false
  });
  
  const [formData, setFormData] = useState({
    phone_number: '',
    email: '',
    otp: ''
  });
  
  const [otpSent, setOtpSent] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // انتخاب روش ورود
  const handleMethodSelect = (method: 'phone' | 'email') => {
    setLoginState({
      ...loginState,
      method,
      step: 'contact'
    });
  };

  // بررسی وجود ادمین
  const checkAdmin = async () => {
    if (!validateContact()) return;

    const identifier = loginState.method === 'phone' ? formData.phone_number : formData.email;
    const exists = await checkAdminHook(loginState.method!, identifier);
    
    if (exists) {
      setLoginState({
        ...loginState,
        contact: identifier,
        step: 'otp'
      });
      sendOtp();
    }
  };

  // ارسال OTP
  const sendOtp = async () => {
    const identifier = loginState.method === 'phone' ? formData.phone_number : formData.email;
    const success = await sendOtpHook(loginState.method!, identifier);
    
    if (success) {
      setOtpSent(true);
      startResendTimer();
    }
  };

  // تایید OTP و ورود
  const verifyOtp = async () => {
    if (!formData.otp || formData.otp.length !== 5) {
      setErrors({ otp: 'کد تایید باید 5 رقم باشد' });
      return;
    }

    const success = await verifyOtpHook(loginState.method!, loginState.contact, formData.otp);
    
    if (!success) {
      setErrors({ otp: 'کد تایید نادرست است' });
    }
  };

  // شروع تایمر ارسال مجدد
  const startResendTimer = () => {
    setResendTimer(120); // 2 دقیقه
    const timer = setInterval(() => {
      setResendTimer(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // اعتبارسنجی اطلاعات تماس
  const validateContact = () => {
    const newErrors: Record<string, string> = {};
    
    if (loginState.method === 'phone') {
      if (!formData.phone_number || formData.phone_number.length !== 11) {
        newErrors.phone_number = 'شماره موبایل باید 11 رقم باشد';
      }
    } else {
      if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'ایمیل معتبر وارد کنید';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // بازگشت به مرحله قبل
  const goBack = () => {
    if (loginState.step === 'contact') {
      setLoginState({ step: 'method', method: null, contact: '', isVerified: false });
    } else if (loginState.step === 'otp') {
      setLoginState({ ...loginState, step: 'contact' });
      setOtpSent(false);
      setFormData({ ...formData, otp: '' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4" style={{ fontFamily: 'Yekan, Tahoma, Arial, sans-serif' }}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* هدر */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-8 text-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="text-purple-600" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">پنل مدیریت</h1>
          <p className="text-purple-100">ورود به سیستم مدیریت نیما شاپ</p>
        </div>

        <div className="p-6">
          {/* مرحله انتخاب روش ورود */}
          {loginState.step === 'method' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-center text-gray-800 mb-6">
                روش ورود خود را انتخاب کنید
              </h2>
              
              <div className="space-y-4">
                <button
                  onClick={() => handleMethodSelect('phone')}
                  className="w-full flex items-center justify-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all group"
                >
                  <Phone className="text-purple-600 group-hover:text-purple-700" size={24} />
                  <span className="font-medium text-gray-700 group-hover:text-purple-700">
                    ورود با شماره موبایل
                  </span>
                </button>

                <button
                  onClick={() => handleMethodSelect('email')}
                  className="w-full flex items-center justify-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all group"
                >
                  <Mail className="text-purple-600 group-hover:text-purple-700" size={24} />
                  <span className="font-medium text-gray-700 group-hover:text-purple-700">
                    ورود با ایمیل
                  </span>
                </button>
              </div>

              <div className="text-center">
                <button
                  onClick={() => router.push('/')}
                  className="text-sm text-gray-600 hover:text-purple-600 transition-colors"
                >
                  بازگشت به سایت اصلی
                </button>
              </div>
            </div>
          )}

          {/* مرحله وارد کردن اطلاعات تماس */}
          {loginState.step === 'contact' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <button onClick={goBack} className="text-gray-600 hover:text-purple-600">
                  <ArrowRight size={20} />
                </button>
                <h2 className="text-lg font-semibold text-gray-800">
                  {loginState.method === 'phone' ? 'شماره موبایل' : 'ایمیل'} خود را وارد کنید
                </h2>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {loginState.method === 'phone' ? 'شماره موبایل' : 'ایمیل'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    {loginState.method === 'phone' ? (
                      <Phone className="text-gray-400" size={20} />
                    ) : (
                      <Mail className="text-gray-400" size={20} />
                    )}
                  </div>
                  <input
                    type={loginState.method === 'phone' ? 'tel' : 'email'}
                    value={loginState.method === 'phone' ? formData.phone_number : formData.email}
                    onChange={(e) => {
                      const field = loginState.method === 'phone' ? 'phone_number' : 'email';
                      setFormData({ ...formData, [field]: e.target.value });
                      if (errors[field]) setErrors({ ...errors, [field]: '' });
                    }}
                    placeholder={loginState.method === 'phone' ? '09123456789' : 'admin@example.com'}
                    className={`w-full pr-10 pl-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors ${
                      errors[loginState.method === 'phone' ? 'phone_number' : 'email'] ? 'border-red-500' : 'border-gray-300'
                    }`}
                    dir="ltr"
                  />
                </div>
                {errors[loginState.method === 'phone' ? 'phone_number' : 'email'] && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors[loginState.method === 'phone' ? 'phone_number' : 'email']}
                  </p>
                )}
              </div>

              <button
                onClick={checkAdmin}
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    در حال بررسی...
                  </div>
                ) : (
                  'ادامه'
                )}
              </button>
            </div>
          )}

          {/* مرحله وارد کردن OTP */}
          {loginState.step === 'otp' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <button onClick={goBack} className="text-gray-600 hover:text-purple-600">
                  <ArrowRight size={20} />
                </button>
                <h2 className="text-lg font-semibold text-gray-800">کد تایید را وارد کنید</h2>
              </div>

              {otpSent && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-2 text-green-700">
                    <CheckCircle size={20} />
                    <span className="text-sm">
                      کد تایید به {loginState.method === 'phone' ? 'شماره موبایل' : 'ایمیل'} شما ارسال شد
                    </span>
                  </div>
                  <p className="text-xs text-green-600 mt-1">
                    {loginState.method === 'phone' ? 
                      `${loginState.contact.slice(0, 4)}***${loginState.contact.slice(-3)}` :
                      `${loginState.contact.slice(0, 3)}***@${loginState.contact.split('@')[1]}`
                    }
                  </p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  کد تایید (5 رقمی)
                </label>
                <input
                  type="text"
                  maxLength={5}
                  value={formData.otp}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    setFormData({ ...formData, otp: value });
                    if (errors.otp) setErrors({ ...errors, otp: '' });
                  }}
                  placeholder="12345"
                  className={`w-full px-4 py-3 border rounded-lg text-center text-2xl font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors ${
                    errors.otp ? 'border-red-500' : 'border-gray-300'
                  }`}
                  dir="ltr"
                />
                {errors.otp && (
                  <p className="text-red-500 text-sm mt-1">{errors.otp}</p>
                )}
              </div>

              <button
                onClick={verifyOtp}
                disabled={loading || formData.otp.length !== 5}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    در حال تایید...
                  </div>
                ) : (
                  'ورود به پنل'
                )}
              </button>

              {/* ارسال مجدد کد */}
              <div className="text-center">
                {resendTimer > 0 ? (
                  <p className="text-sm text-gray-600">
                    ارسال مجدد کد تا {Math.floor(resendTimer / 60)}:{(resendTimer % 60).toString().padStart(2, '0')} دیگر
                  </p>
                ) : (
                  <button
                    onClick={sendOtp}
                    disabled={loading}
                    className="text-sm text-purple-600 hover:text-purple-700 transition-colors"
                  >
                    ارسال مجدد کد تایید
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}