"use client";
import React, { useState } from "react";
import { AuthResponse } from "@/app/Params";
import api from "@/app/utils/axios";

const LoginAuth: React.FC = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    try {
      const response = await api.post<AuthResponse>(`${process.env.NEXT_PUBLIC_API_BASE_URL}/send-otp`, { email });
      setMessage(response.data.message || "کد OTP به ایمیل شما ارسال شد.");
    } catch (error: any) {
      setMessage(error.response?.data?.message || "خطایی رخ داد.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">ورود با ایمیل</h2>
      {message && <div className="bg-blue-100 text-blue-700 p-2 rounded mb-4">{message}</div>}
      <form onSubmit={handleSendOtp}>
        <input
          type="email"
          placeholder="ایمیل"
          className="w-full border p-2 mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
        >
          دریافت کد
        </button>
      </form>
    </div>
  );
};

export default LoginAuth;