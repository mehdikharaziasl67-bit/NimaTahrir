'use client';
import { useState, useEffect } from "react";
import useAuth from "./useAuth";
import useAxiosPrivate from "./useAxiosPrivate";

export function useCartCount() {
  const [totalQuantity, setTotalQuantity] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { auth } = useAuth();
  const axiosPrivate = useAxiosPrivate();

  useEffect(() => {
    if (!auth?.accessToken) return;

    const fetchCart = async () => {
      setLoading(true);
      try {
        // فرض می‌کنیم بک‌اند خروجی این شکلی بده: { total_quantity: 5 }
        const res = await axiosPrivate.get<{ total_quantity: number }>("/cart/count");
        setTotalQuantity(res.data?.total_quantity || 0);
      } catch (err) {
        console.error("خطا در گرفتن تعداد آیتم‌های سبد خرید:", err);
        setError("خطا در گرفتن سبد خرید.");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [auth?.accessToken]);

  return { totalQuantity, loading, error };
}
