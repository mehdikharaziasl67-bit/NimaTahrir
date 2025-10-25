"use client";

import { useState, useCallback, useEffect } from "react";
import useAxiosPrivate from '@/app/hooks/useAxiosPrivate';
import useAuth from '@/app/hooks/auth/useAuth';

export interface ProductItem {
  cart_item_id: number;
  product_id: number;
  title: string;
  slug: string;
  price: number;
  quantity: number;
  total_price: number;
  image?: string;
}

export interface Cart {
  cart_id: number;
  user_id?: number;
  total_price: number;
  products: ProductItem[];
}

export function useCart() {
  const axiosPrivate = useAxiosPrivate();
  const { auth } = useAuth();

  const [carts, setCarts] = useState<Cart[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 📌 محاسبه‌ی تعداد و قیمت کل
  const calculateTotals = (cartsData: Cart[]) => {
    let totalQty = 0;
    let totalPrice = 0;

    cartsData.forEach((cart) => {
      cart.products.forEach((item) => {
        totalQty += item.quantity;
        totalPrice += item.price * item.quantity;
      });
    });

    return { totalQty, totalPrice };
  };
  const updateQuantityLocal = (cartItemId: number, newQuantity: number) => {
    setCarts((prevCarts) =>
      prevCarts.map((cart) => ({
        ...cart,
        products: cart.products.map((item) =>
          item.cart_item_id === cartItemId
            ? { ...item, quantity: newQuantity }
            : item
        ),
      }))
    );
  };

  const removeItemLocal = (cartItemId: number) => {
    setCarts((prevCarts) =>
      prevCarts.map((cart) => ({
        ...cart,
        products: cart.products.filter(
          (item) => item.cart_item_id !== cartItemId
        ),
      }))
    );
  };


  const { totalQty, totalPrice } = calculateTotals(carts);

  // 📌 گرفتن سبد خرید از API
  const fetchCart = useCallback(async () => {
    if (!auth?.accessToken) {
      setCarts([]);
      return;
    }
    setLoading(true);
    try {
      const res = await axiosPrivate.get<{ carts: Cart[] }>("/cart", {
        withCredentials: true,
      });
      setCarts(res.data.carts || []);
    } catch (err) {
      console.error("خطا در دریافت سبد خرید:", err);
      setError("مشکل در دریافت سبد خرید.");
      setCarts([]);
    } finally {
      setLoading(false);
    }
  }, [axiosPrivate, auth?.accessToken]);

  // 📌 حذف آیتم
  const removeCartItem = useCallback(
    async (cartItemId: number) => {
      if (!auth?.accessToken) return;
      try {
        await axiosPrivate.delete(`/cart/item/${cartItemId}`);
        fetchCart();
      } catch (err) {
        console.error("خطا در حذف آیتم:", err);
      }
    },
    [axiosPrivate, auth?.accessToken, fetchCart]
  );

  // 📌 آپدیت تعداد آیتم
  const updateCartItemQuantity = useCallback(
    async (cartItemId: number, newQuantity: number) => {
      if (!auth?.accessToken) return;
      try {
        await axiosPrivate.put(`/cart/item/${cartItemId}`, {
          quantity: newQuantity,
        });
        fetchCart();
      } catch (err) {
        console.error("خطا در آپدیت تعداد:", err);
      }
    },
    [axiosPrivate, auth?.accessToken, fetchCart]
  );

  // 📌 گرفتن سبد بعد از لاگین
  useEffect(() => {
    if (auth?.accessToken) {
      fetchCart();
    } else {
      setCarts([]);
    }
  }, [auth?.accessToken, fetchCart]);

  return {
    carts,
    loading,
    error,
    totalQuantity: totalQty,
    totalPrice,
    fetchCart,
    removeCartItem,
    updateQuantityLocal,
    removeItemLocal,
    updateCartItemQuantity,
  };
}
