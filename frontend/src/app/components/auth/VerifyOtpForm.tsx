'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import useAuth from '@/app/hooks/auth/useAuth';
import useAxiosPrivate from '@/app/hooks/useAxiosPrivate';
import { PropUser } from '@/app/Params';

interface VerifyOtpFormProps {
  phone: string;
}

interface VerifyOtpResponse {
  redirect: 'register' | 'home';
  message?: string;
  access_token: string;   // 👈 اضافه شد
  user?: PropUser;  
}

const RESEND_INTERVAL = 60;

const VerifyOtpForm: React.FC<VerifyOtpFormProps> = ({ phone }) => {
  const axiosPrivate=useAxiosPrivate();
  const [code, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [timer, setTimer] = useState(RESEND_INTERVAL);
  const [isResendMode, setIsResendMode] = useState(false);
  const { setAuth,setPhone,login } = useAuth();
  const router = useRouter();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000);
    } else {
      setIsResendMode(true);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const resendCode = async () => 
    {
    setLoading(true);
    setError('');
    try {
      await axiosPrivate.post('/send-otp', { phone });
      setTimer(RESEND_INTERVAL);

      setIsResendMode(false);
    } catch (err: any) {
      setError('خطا در ارسال مجدد کد');
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axiosPrivate.post<VerifyOtpResponse>('/verify-otp',{ phone, code });
      const redirect = res.data.redirect;

      if (redirect === 'register') {
        setPhone(phone);
        router.push('/register');
      } else if (redirect === 'home') {
        const { user, access_token } = res.data;
        if (user) {
          setAuth({ user, accessToken: access_token });
          login(user, access_token);
          setPhone(user.phone);
          router.push('/');
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'کد وارد شده اشتباه است');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div>
      {!isResendMode && (
        <p className="text-gray-600 text-sm mb-2">ارسال مجدد کد تا {timer} ثانیه دیگر</p>
      )}

      <input
        type="text"
        placeholder="کد تایید"
        value={code}
        onChange={e => setOtp(e.target.value)}
        className="w-full border p-2 mb-2 rounded"
        disabled={isResendMode}
      />

      {error && <div className="text-red-500 text-sm mb-2">{error}</div>}

      {isResendMode ? (
        <button
          onClick={resendCode}
          disabled={loading}
          className="bg-yellow-500 text-white w-full p-2 rounded"
        >
          {loading ? 'در حال ارسال...' : 'ارسال مجدد کد'}
        </button>
      ) : (
        <button
          onClick={verifyOtp}
          disabled={loading || code.length < 4}
          className="bg-green-600 text-white w-full p-2 rounded"
        >
          {loading ? 'در حال تایید...' : 'تایید کد'}
        </button>
      )}
    </div>
  );
};

export default VerifyOtpForm;
