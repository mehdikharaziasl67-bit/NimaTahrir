import React from 'react'
import CartDetail from '@/app/components/CartDetail'
import { CartProvider } from "@/app/components/Context/CartContext";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "سبد خرید - نیما شاپ | خرید آنلاین و پرداخت امن",
  description: "مدیریت سبد خرید شما در نیما شاپ. محصولات انتخابی شما برای پرداخت آنلاین یا کارت به کارت. ارسال رایگان و ضمانت بازگشت کالا.",
  keywords: "سبد خرید, خرید آنلاین, پرداخت آنلاین, کارت به کارت, نیما شاپ, ارسال رایگان",
  openGraph: {
    title: "سبد خرید - نیما شاپ",
    description: "مدیریت سبد خرید و پرداخت در نیما شاپ با ارسال رایگان و ضمانت بازگشت کالا",
    type: "website",
    locale: "fa_IR",
  },
};

const CartPage = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <CartDetail />
      </div>
    </CartProvider>
  )
}

export default CartPage