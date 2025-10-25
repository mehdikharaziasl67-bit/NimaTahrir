"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";
import useAuth from "@/app/hooks/auth/useAuth";
import { PropUser } from "@/app/Params";

interface VerifyOtpResponse {
  redirect: "register" | "home";
  message?: string;
  access_token: string;
  user?: PropUser;
}

export function useVerifyOtp(phone: string) {
  const axiosPrivate = useAxiosPrivate();
  const router = useRouter();
  const { setAuth, login } = useAuth();

  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // اعتبارسنجی کد
  const codeValid = useMemo(() => /^\d{4,6}$/.test(code.trim()), [code]);

  const verifyOtp = async () => {
    if (!codeValid || !phone) return;
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await axiosPrivate.post<VerifyOtpResponse>("/verify-otp", { phone, code });
      const { redirect, user, access_token } = res.data;

      if (redirect === "register") {
        router.push("/register");
      } else if (redirect === "home" && user) {
        setAuth({ user, accessToken: access_token });
        login(user, access_token);
        router.push("/");
        return true; // ✅ موفقیت
      }

      // reset بعد از موفقیت
      setCode("");
    } catch (err: any) {
      setErrorMsg(err?.response?.data?.message || "کد وارد شده صحیح نیست.");
    } finally {
      setSubmitting(false);
    }
  };
 const reset = () => {
    setCode("");
    setErrorMsg(null);
    setSubmitting(false);
  };
  return {
    code,
    setCode,
    codeValid,
    submitting,
    errorMsg,
    verifyOtp,
    reset,
  };
}
