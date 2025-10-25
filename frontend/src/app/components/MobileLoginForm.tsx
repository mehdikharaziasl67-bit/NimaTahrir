"use client";
import React, { useContext, useState } from "react";
import SendOtpForm from "@/app/components/auth/SendOtpForm";
import VerifyOtpForm from "@/app/components/auth/VerifyOtpForm";
import AuthContext from "@/app/components/Context/AuthProvider";

export default function AuthPage() {
  const { auth } = useContext(AuthContext)!;
  const [phone, setPhone] = useState("");
  const [step, setStep] = useState<"send" | "verify">("send");

  return (
    <div className="max-w-md mx-auto mt-20 p-4 shadow rounded border">
      <h2 className="text-center text-xl font-bold mb-4">ورود با شماره موبایل</h2>

      {auth.user ? (
        <div className="bg-green-100 p-3 text-center rounded">
          خوش آمدید {auth.user.full_name || "کاربر عزیز"}!
        </div>
      ) : step === "send" ? (
        <SendOtpForm phone={phone} setPhone={setPhone} onSuccess={() => setStep("verify")} />
      ) : (
        <VerifyOtpForm phone={phone} />
      )}
    </div>
  );
}
