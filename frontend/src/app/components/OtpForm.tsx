import { useForm, FieldValues } from 'react-hook-form';
import axios from 'axios';
import { useState } from 'react';

export default function OtpForm() {
  const { register, handleSubmit } = useForm();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');

  const sendOtp = async (data: FieldValues) => {
    try {
      await axios.post('http://localhost:8000/api/send-otp', {
        phone_number: data.phone_number,
      });
      setPhone(data.phone_number);
      setStep(2);
    } catch (err) {
      alert('خطا در ارسال OTP');
    }
  };

  const verifyOtp = async (data: FieldValues) => {
    try {
      const res = await axios.post('http://localhost:8000/api/verify-otp', {
        phone_number: phone,
        otp: (data as any).otp || (data as any).otp_code,
      });
      alert('ورود موفق');
      console.log('توکن:', (res.data as any).token);
    } catch (err) {
      alert('کد اشتباه یا منقضی شده است');
    }
  };

  return (
    <div>
      {step === 1 && (
        <form onSubmit={handleSubmit(sendOtp)}>
          <input type="text" placeholder="شماره موبایل" {...register('phone_number')} />
          <button type="submit">ارسال کد</button>
        </form>
      )}
      {step === 2 && (
        <form onSubmit={handleSubmit(verifyOtp)}>
          <input type="text" placeholder="کد ارسال شده" {...register('otp_code')} />
          <button type="submit">تایید کد</button>
        </form>
      )}
    </div>
  );
}