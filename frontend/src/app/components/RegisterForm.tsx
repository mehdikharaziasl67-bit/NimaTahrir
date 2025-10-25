'use client';
import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm, SubmitHandler } from 'react-hook-form';
import { User, Mail, Phone, Image as ImageIcon, Loader2 } from 'lucide-react';
import { useRegister } from '@/app/hooks/useRegister';
import useAxiosPrivate from '@/app/hooks/useAxiosPrivate';
import VerifyOtpForm from './auth/VerifyOtpForm'; // Reusing the OTP form

type RegisterInputs = {
  fullName: string;
  email: string;
  profileImage: FileList;
};

const RegisterFormComponent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const axiosPrivate = useAxiosPrivate();
  const { register: registerUser, loading: isRegistering } = useRegister();

  const [step, setStep] = useState<'details' | 'verify'>('details');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterInputs>();

  useEffect(() => {
    const phoneFromQuery = searchParams.get('phone');
    if (phoneFromQuery) {
      setPhoneNumber(phoneFromQuery);
    } else {
      // Optional: redirect back to login if no phone number is provided
      router.push('/login');
    }
  }, [searchParams, router]);

  const profileImage = watch('profileImage');
  useEffect(() => {
    if (profileImage && profileImage.length > 0) {
      const file = profileImage[0];
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);

      return () => URL.revokeObjectURL(previewUrl);
    }
    setImagePreview(null);
  }, [profileImage]);

  const onSubmit: SubmitHandler<RegisterInputs> = async (data) => {
    const result = await registerUser({
      fullName: data.fullName,
      email: data.email,
      phoneNumber: phoneNumber,
      profileImage: data.profileImage.length > 0 ? data.profileImage[0] : null,
    });

    if (result.success) {
      // After successful registration, send OTP to start verification
      try {
        await axiosPrivate.post('/send-otp', { phone: phoneNumber });
        setStep('verify');
      } catch (error) {
        console.error('Failed to send OTP after registration', error);
      }
    }
  };

  if (!phoneNumber) {
    return <div className="text-center"><Loader2 className="animate-spin" /></div>;
  }

  if (step === 'verify') {
    return (
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">تایید شماره موبایل</h1>
          <p className="text-gray-500">کد ارسال شده به شماره {phoneNumber} را وارد کنید.</p>
        </div>
        <VerifyOtpForm phone={phoneNumber} />
      </div>
    );
  }

  return (
    <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-800">ایجاد حساب کاربری</h1>
        <p className="text-gray-500">اطلاعات خود را برای تکمیل ثبت‌نام وارد کنید.</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Phone Number Display */}
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="tel"
            value={phoneNumber}
            disabled
            className="w-full p-3 pl-10 text-left bg-gray-100 border border-gray-300 rounded-md"
            dir="ltr"
          />
        </div>

        {/* Full Name Input */}
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            {...register('fullName', { required: 'نام و نام خانوادگی الزامی است' })}
            placeholder="نام و نام خانوادگی"
            className={`w-full p-3 pl-10 border ${errors.fullName ? 'border-red-500' : 'border-gray-300'} rounded-md`}
          />
          {errors.fullName && <p className="text-sm text-red-600 mt-1">{errors.fullName.message}</p>}
        </div>

        {/* Email Input */}
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="email"
            {...register('email', {
              required: 'ایمیل الزامی است',
              pattern: {
                value: /^\S+@\S+$/i,
                message: 'فرمت ایمیل صحیح نیست',
              },
            })}
            placeholder="ایمیل"
            className={`w-full p-3 pl-10 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-md`}
          />
          {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
        </div>

        {/* Profile Image Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">عکس پروفایل (اختیاری)</label>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center border overflow-hidden">
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <ImageIcon className="h-8 w-8 text-gray-400" />
              )}
            </div>
            <label htmlFor="profileImage" className="cursor-pointer bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
              انتخاب فایل
            </label>
            <input
              id="profileImage"
              type="file"
              {...register('profileImage')}
              className="hidden"
              accept="image/*"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isRegistering}
          className="w-full flex justify-center items-center gap-2 bg-indigo-600 text-white p-3 rounded-md hover:bg-indigo-700 disabled:bg-indigo-400 transition-colors"
        >
          {isRegistering && <Loader2 className="animate-spin h-5 w-5" />}
          {isRegistering ? 'در حال ثبت نام...' : 'ادامه'}
        </button>
      </form>
    </div>
  );
};

// Wrap the component in Suspense to use useSearchParams
const RegisterForm = () => (
  <Suspense fallback={<div><Loader2 className="animate-spin" /></div>}>
    <RegisterFormComponent />
  </Suspense>
);

export default RegisterForm;
