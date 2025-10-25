"use client";

import React from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Mail, Phone, Shield, Loader2, ArrowRight, ArrowLeft } from "lucide-react";
import { usePhoneAuth } from "@/app/hooks/auth/usePhoneAuth";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const {
    state,
    resetState,
    handlePhoneSubmit,
    handleRegisterSubmit,
    handleVerifySubmit
  } = usePhoneAuth();

  const handleClose = () => {
    onClose();
    resetState();
  };

  const onPhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const phone = formData.get('phone') as string;
    await handlePhoneSubmit(phone);
  };

  const onRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const fullName = formData.get('fullName') as string;
    const email = formData.get('email') as string;
    await handleRegisterSubmit(fullName, email);
  };

  const onVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const code = formData.get('code') as string;
    const success = await handleVerifySubmit(code);
    if (success) {
      handleClose();
    }
  };

  const getStepInfo = () => {
    switch (state.step) {
      case 'phone':
        return {
          title: 'ورود | ثبت‌نام',
          subtitle: 'شماره موبایل خود را وارد کنید',
          icon: Phone
        };
      case 'register':
        return {
          title: 'تکمیل ثبت‌نام',
          subtitle: `اطلاعات خود را برای شماره ${state.phone} کامل کنید`,
          icon: User
        };
      case 'verify':
        return {
          title: 'تایید کد',
          subtitle: `کد ارسال شده به ${state.phone} را وارد کنید`,
          icon: Shield
        };
    }
  };

  const stepInfo = getStepInfo();
  const IconComponent = stepInfo.icon;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 80, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-white/95 backdrop-blur-xl w-full max-w-[440px] rounded-3xl shadow-2xl relative border border-gray-200/50 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with gradient background */}
            <div className="relative bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-8 text-white">
              <button
                onClick={handleClose}
                className="absolute top-4 left-4 p-2 text-white/80 hover:text-white hover:bg-white/20 rounded-xl transition-all duration-200"
                aria-label="بستن"
              >
                <X size={20} />
              </button>

              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mx-auto mb-4 flex items-center justify-center">
                  <IconComponent className="text-white" size={28} />
                </div>
                <h2 className="text-2xl font-bold mb-2">{stepInfo.title}</h2>
                <p className="text-white/90 text-sm">{stepInfo.subtitle}</p>
              </div>

              {/* Progress indicator */}
              <div className="flex justify-center mt-6 space-x-2">
                {['phone', 'register', 'verify'].map((step, index) => (
                  <div
                    key={step}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      state.step === step
                        ? 'bg-white scale-125'
                        : index < ['phone', 'register', 'verify'].indexOf(state.step)
                        ? 'bg-white/70'
                        : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              {state.error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 text-sm rounded-2xl text-center flex items-center justify-center space-x-2"
                >
                  <span>{state.error}</span>
                </motion.div>
              )}

              {/* Phone Step */}
              {state.step === 'phone' && (
                <motion.form
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onSubmit={onPhoneSubmit}
                  className="space-y-6"
                >
                  <div className="relative">
                    <Phone className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      name="phone"
                      type="tel"
                      placeholder="مثلاً 09123456789"
                      className="w-full p-4 pr-12 border-2 border-gray-200/60 rounded-2xl text-center text-lg tracking-wider bg-gray-50/50 focus:border-indigo-500 focus:bg-white transition-all duration-200"
                      dir="ltr"
                      maxLength={11}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={state.loading}
                    className="w-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white py-4 rounded-2xl font-medium disabled:opacity-50 flex items-center justify-center space-x-2 hover:shadow-lg transition-all duration-200"
                  >
                    {state.loading ? (
                      <Loader2 className="animate-spin" size={20} />
                    ) : (
                      <>
                        <span>ادامه</span>
                        <ArrowLeft size={16} />
                      </>
                    )}
                  </button>
                </motion.form>
              )}

              {/* Register Step */}
              {state.step === 'register' && (
                <motion.form
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onSubmit={onRegisterSubmit}
                  className="space-y-4"
                >
                  <div className="relative">
                    <User className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      name="fullName"
                      type="text"
                      placeholder="نام و نام خانوادگی"
                      className="w-full p-4 pr-12 border-2 border-gray-200/60 rounded-2xl bg-gray-50/50 focus:border-indigo-500 focus:bg-white transition-all duration-200"
                      required
                    />
                  </div>
                  <div className="relative">
                    <Mail className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      name="email"
                      type="email"
                      placeholder="ایمیل"
                      className="w-full p-4 pr-12 border-2 border-gray-200/60 rounded-2xl bg-gray-50/50 focus:border-indigo-500 focus:bg-white transition-all duration-200"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={state.loading}
                    className="w-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white py-4 rounded-2xl font-medium disabled:opacity-50 flex items-center justify-center space-x-2 hover:shadow-lg transition-all duration-200"
                  >
                    {state.loading ? (
                      <Loader2 className="animate-spin" size={20} />
                    ) : (
                      <>
                        <span>ثبت‌نام و ارسال کد</span>
                        <ArrowLeft size={16} />
                      </>
                    )}
                  </button>
                </motion.form>
              )}

              {/* Verify Step */}
              {state.step === 'verify' && (
                <motion.form
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onSubmit={onVerifySubmit}
                  className="space-y-6"
                >
                  <div className="relative">
                    <Shield className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      name="code"
                      type="text"
                      placeholder="کد ۶ رقمی"
                      className="w-full p-4 pr-12 border-2 border-gray-200/60 rounded-2xl text-center text-2xl tracking-widest font-mono bg-gray-50/50 focus:border-indigo-500 focus:bg-white transition-all duration-200"
                      dir="ltr"
                      maxLength={6}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={state.loading}
                    className="w-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white py-4 rounded-2xl font-medium disabled:opacity-50 flex items-center justify-center space-x-2 hover:shadow-lg transition-all duration-200"
                  >
                    {state.loading ? (
                      <Loader2 className="animate-spin" size={20} />
                    ) : (
                      <>
                        <span>تایید و ورود</span>
                        <ArrowLeft size={16} />
                      </>
                    )}
                  </button>
                </motion.form>
              )}

              {/* Back button for register and verify steps */}
              {(state.step === 'register' || state.step === 'verify') && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={() => {
                    if (state.step === 'register') {
                      resetState();
                    } else if (state.step === 'verify') {
                      // Go back to register if user came from register, otherwise go to phone
                      resetState();
                    }
                  }}
                  className="w-full mt-4 text-gray-500 hover:text-gray-700 py-2 flex items-center justify-center space-x-2 transition-colors duration-200"
                >
                  <ArrowRight size={16} />
                  <span>بازگشت</span>
                </motion.button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
