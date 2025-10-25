"use client";
import React, { useState } from "react";
import axios from "axios";

interface SendOtpFormProps {
  onSuccess: () => void;
  setMobile: (mobile: string) => void;
}

const SendOtpForm: React.FC<SendOtpFormProps> = ({ onSuccess, setMobile }) => {
  const [mobileInput, setMobileInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await axios.post('/send-otp', { phone: mobileInput });
      setMobile(mobileInput);
      onSuccess();
    } catch (err: any) {
      const msg = err.response?.data?.error || "خطا در ارسال کد";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="bg-red-100 text-red-700 p-2 rounded">{error}</div>}
      <input
        type="tel"
        className="w-full border rounded p-2"
        placeholder="شماره موبایل"
        value={mobileInput}
        onChange={e => setMobileInput(e.target.value)}
        required
      />
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded"
        disabled={loading}
      >
        {loading ? "در حال ارسال..." : "دریافت کد"}
      </button>
    </form>
  );
};

export default SendOtpForm;
