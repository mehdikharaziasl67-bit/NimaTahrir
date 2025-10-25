'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import useAxiosPrivate from '@/app/hooks/useAxiosPrivate';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

// Define response types for better type safety
interface CheckPhoneResponse {
  exists: boolean;
}

interface SendOtpResponse {
  status: boolean;
  message?: string;
}

interface SendOtpFormProps {
  phone: string;
  setPhone: (value: string) => void;
  onSuccess: () => void;
}

const SendOtpForm: React.FC<SendOtpFormProps> = ({ phone, setPhone, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const axiosPrivate = useAxiosPrivate();
  const router = useRouter();

  const handlePhoneSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      // 1. Check if the phone number exists
      const checkResponse = await axiosPrivate.post<CheckPhoneResponse>('/check-phone', { phone });

      if (checkResponse.data.exists) {
        // 2a. If user exists, send OTP
        const otpResponse = await axiosPrivate.post<SendOtpResponse>('/send-otp', { phone });
        if (otpResponse.data.status) {
          await MySwal.fire({
            title: <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#4CAF50' }}>کد تایید ارسال شد!</p>,
            html: <p style={{ fontSize: '1rem', marginTop: '0.5rem' }}>کد تایید به شماره شما ارسال شد.</p>,
            icon: 'success',
            showConfirmButton: false,
            timer: 2000,
            timerProgressBar: true,
            background: '#f0f9f1',
          });
          onSuccess(); // Proceed to verification step
        } else {
          setError(otpResponse.data.message || 'ارسال کد با مشکل مواجه شد.');
        }
      } else {
        // 2b. If user does not exist, redirect to registration page
        router.push(`/register?phone=${phone}`);
      }
    } catch (err: any) {
      console.error('❌ خطا در فرآیند ورود:', err);
      setError(err.response?.data?.message || 'یک خطای پیش‌بینی نشده رخ داد.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-900">ورود | ثبت‌نام</h2>
        <p className="mt-2 text-sm text-gray-600">
          برای ادامه، شماره موبایل خود را وارد کنید
        </p>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg 
            className="h-5 w-5 text-gray-400" 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 20 20" 
            fill="currentColor"
          >
            <path fillRule="evenodd" d="M10 2a1 1 0 00-1 1v1.333A7.002 7.002 0 003.333 10a1 1 0 102 0A5.002 5.002 0 0110 5.333V4a1 1 0 00-1-1zm0 16a1 1 0 001-1v-1.333a7.002 7.002 0 006.667-5.667a1 1 0 10-2 0A5.002 5.002 0 0110 14.667V16a1 1 0 001 1zm-7-7a1 1 0 00-1 1v.333A7.002 7.002 0 008.667 17a1 1 0 100-2A5.002 5.002 0 014.333 10H3a1 1 0 00-1 1zm14 0a1 1 0 00-1-1h-1.333a5.002 5.002 0 01-4.334 4.667a1 1 0 100 2A7.002 7.002 0 0016.667 11H17a1 1 0 001-1z" clipRule="evenodd" />
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm0 2a10 10 0 100-20 10 10 0 000 20z" clipRule="evenodd" />
          </svg>
        </div>
        <input
          type="tel"
          placeholder="شماره موبایل (مثال: 09123456789)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-center text-lg focus:ring-indigo-500 focus:border-indigo-500 transition"
          dir="ltr"
        />
      </div>

      {error && (
        <div className="flex items-center justify-center gap-2 text-red-600 bg-red-100 p-3 rounded-md text-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      <button
        onClick={handlePhoneSubmit}
        disabled={loading || !phone || !/09\d{9}/.test(phone)}
        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V4a10 10 0 00-10 10h2zm10 0a8 8 0 01-8 8v2a10 10 0 0010-10h-2z"
              />
            </svg>
            <span>در حال بررسی...</span>
          </span>
        ) : (
          'ادامه'
        )}
      </button>
    </div>
  );
};

export default SendOtpForm;
