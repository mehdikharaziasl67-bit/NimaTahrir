"use client";

import { useState, useMemo } from "react";
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";
import useAuth from "@/app/hooks/auth/useAuth";
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import withReactContent from "sweetalert2-react-content";
import {AuthResponse, PropUser} from '@/app/Params';

interface VerifyOtpResponse {
  redirect: 'register' | 'home';
  message?: string;
  access_token: string;   // 👈 اضافه شد
  user?: PropUser;  
}
export function useOtpAuth() {
  const MySwal = withReactContent(Swal);
  const axiosPrivate = useAxiosPrivate();
  const router = useRouter();
  const { setAuth, login } = useAuth();
  
  // Local state for OTP process - separate from global auth state
  const [phone, setPhone] = useState<string>("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // اعتبارسنجی‌ها
  const phoneValid = useMemo(() => /^09\d{9}$/.test(phone.trim()), [phone]);
  const codeValid = useMemo(() => /^\d{4,6}$/.test(code.trim()), [code]);

  // ارسال OTP
  const sendOtp = async () => {
    if (!phoneValid) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await axiosPrivate.post<AuthResponse>('/send-otp',{ phone });
            
      setStep("code");
    } catch (err: any) {
      setErrorMsg(err?.response?.data?.message || "ارسال کد با خطا مواجه شد.");
    } finally {
      setSubmitting(false);
    }
  };

  // تأیید OTP
  const verifyOtp = async () => {
    if (!codeValid) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await axiosPrivate.post<VerifyOtpResponse>('/verify-otp',{ phone, code });
      const {redirect} = res.data;
      
      if (redirect == 'register') {
        router.push('/register');
      } else if (redirect === 'home') {
        const { user, access_token } = res.data;
        if (user) {
            setAuth({ user, accessToken: access_token });
            login(user, access_token);
            router.push('/');
          }
        }
        // ریست فرم بعد از موفقیت
        setPhone("");
        setCode("");
        setStep("phone");
    } catch (err: any) {
      setErrorMsg(err?.response?.data?.message || "کد وارد شده صحیح نیست.");
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setPhone("");
    setCode("");
    setStep("phone");
    setErrorMsg(null);
  };

  return {
    phone,
    setPhone,
    code,
    setCode,
    step,
    setStep,
    submitting,
    errorMsg,
    phoneValid,
    codeValid,
    sendOtp,
    verifyOtp,
    reset,
  };
}
