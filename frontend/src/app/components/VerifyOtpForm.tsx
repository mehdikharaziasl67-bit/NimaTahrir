"use client";
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

interface VerifyOtpFormProps {
  mobile: string;
  onLoginSuccess: (user: any) => void;
}

const VerifyOtpForm: React.FC<VerifyOtpFormProps> = ({ mobile, onLoginSuccess }) => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(120);
  const [isResending, setIsResending] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleResend = async () => {
    setError(null);
    setIsResending(true);
    try {
      await axios.post('/api/send-otp', { phone: mobile });
      setSecondsLeft(120);
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setSecondsLeft(prev => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err: any) {
      const msg = err.response?.data?.error || "خطا در ارسال مجدد کد";
      setError(msg);
    } finally {
      setIsResending(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const res = await axios.post('/api/login', { phone: mobile, otp });
      const data = res.data;

      if (data.status === "register_required") {
        localStorage.setItem("pending_phone", mobile);
        router.push("/register");
      } else if (data.status === "login_success") {
        onLoginSuccess(data.user);
        router.push("/");
      } else {
        setError("پاسخ نامعتبر از سرور");
      }
    } catch (err: any) {
      const msg = err.response?.data?.error || "کد وارد شده صحیح نیست";
      setError(msg);
    }
  };

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60).toString().padStart(2, "0");
    const sec = (seconds % 60).toString().padStart(2, "0");
    return `${min}:${sec}`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="bg-red-100 text-red-700 p-2 rounded">{error}</div>}
      <input
        type="text"
        className="w-full border rounded p-2"
        placeholder="کد پیامک شده"
        value={otp}
        onChange={e => setOtp(e.target.value)}
        required
      />
      {secondsLeft > 0 ? (
        <p className="text-center text-gray-600 text-sm">
          زمان باقی‌مانده: <span className="font-bold">{formatTime(secondsLeft)}</span>
        </p>
      ) : (
        <div className="text-center text-sm text-gray-600">
          کد منقضی شده است.
          <br />
          <button
            type="button"
            className="mt-2 text-blue-600 underline"
            onClick={handleResend}
            disabled={isResending}
          >
            {isResending ? "در حال ارسال..." : "ارسال مجدد کد"}
          </button>
        </div>
      )}
      <button
        type="submit"
        className="w-full bg-green-600 text-white py-2 rounded"
        disabled={secondsLeft === 0}
      >
        تایید و ورود
      </button>
    </form>
  );
};

export default VerifyOtpForm;
