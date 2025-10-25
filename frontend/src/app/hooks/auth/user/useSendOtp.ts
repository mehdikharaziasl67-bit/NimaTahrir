'use client';
import { useState } from "react";
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";
import {AuthResponse} from '@/app/Params';
export const useSendOtp = () => {
  const axiosPrivate = useAxiosPrivate();
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const phoneValid = /^09\d{9}$/.test(phone);

  const sendOtp = async (): Promise<boolean> => {
    if (!phoneValid) {
      setErrorMsg("شماره موبایل معتبر نیست.");
      return false;
    }

    try {
      setSubmitting(true);
      setErrorMsg(null);
        const res = await axiosPrivate.post<AuthResponse>('/send-otp',
                 { phone },
                );
      

      return true; // ✅ موفقیت
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || "خطا در ارسال کد");
      return false; // ❌ خطا
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setPhone("");
    setErrorMsg(null);
    setSubmitting(false);
  };

  return {
    phone,
    setPhone,
    submitting,
    errorMsg,
    phoneValid,
    sendOtp,
    reset,
  };
};
