'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../utils/axios';

export default function CompleteProfileForm() {
  const [form, setForm] = useState({
    address: '',
    postal_code: '',
  });

  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const token = localStorage.getItem('token');
    if (!token) return alert('ورود کاربر معتبر نیست.');

    try {
      setLoading(true);

      const res = await api.post(
        '/complete-profile',
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert('اطلاعات با موفقیت ذخیره شد.');
      router.push('/checkout'); // یا مسیر سبد خرید
    } catch (err: any) {
      console.error(err);
      alert('خطا در ذخیره اطلاعات.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h2 className="text-xl font-bold mb-4 text-center">تکمیل اطلاعات ارسال</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="address"
          onChange={handleChange}
          placeholder="آدرس کامل منزل"
          className="w-full border p-2 rounded"
          required
        />
        <input
          name="postal_code"
          onChange={handleChange}
          placeholder="کد پستی"
          className="w-full border p-2 rounded"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          {loading ? 'در حال ذخیره...' : 'ذخیره اطلاعات'}
        </button>
      </form>
    </div>
  );
}
