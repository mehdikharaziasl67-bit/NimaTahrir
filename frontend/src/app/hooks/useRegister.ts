// hooks/useRegister.ts
import { useState } from 'react';
import { axiosPrivate } from '@/app/utils/axios';
import { PropUser } from '@/app/Params';
import toast from 'react-hot-toast';

export const useRegister = () => {
  const [loading, setLoading] = useState(false);

  const register = async (form: {
    fullName: string;
    phoneNumber: string;
    email: string;
    profileImage: File | null;
  }) => {
    const formData = new FormData();
    formData.append('phone_number', form.phoneNumber);
    formData.append('full_name', form.fullName);
    formData.append('email', form.email);
    if (form.profileImage) {
      formData.append('profile_image', form.profileImage);
    }

    setLoading(true);
    try {
      const response = await axiosPrivate.post<PropUser>('/register', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      toast.success('ثبت‌نام اولیه با موفقیت انجام شد. لطفاً شماره خود را تایید کنید.', { duration: 4000 });
      return { success: true, data: response.data };
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'خطا در ثبت‌نام. ممکن است ایمیل یا شماره موبایل تکراری باشد.';
      toast.error(errorMessage);
      return { success: false, data: null };
    } finally {
      setLoading(false);
    }
  };

  return { register, loading };
};
