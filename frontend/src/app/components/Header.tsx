"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingCart, Search, Sun, Moon } from "lucide-react";
import { useCart } from "@/app/hooks/cart/useCart";
import useAuth from "../hooks/auth/useAuth";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import MegaMenu from "@/app/components/MegaMenu";
import UserMenu from './UserMenu';
import LoginModal from './auth/LoginModal';

export default function Header() {
  const { totalQuantity, fetchCart } = useCart();
  const axiosPrivate = useAxiosPrivate();
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isLoginOpen, setIsLoginOpen] = useState<boolean>(false);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [showNavbar, setShowNavbar] = useState(true);
  const {auth}=useAuth();

  useEffect(() => {
    const fetchLogo = async () => {
      try {
        const res = await axiosPrivate.get<string>(`/logo`);
        if (res.data) setLogoUrl(res.data);
      } catch (err) { 
        console.error("خطا در دریافت لوگو:", err); 
      }
    };
    fetchLogo();
  }, [axiosPrivate]);

  useEffect(() => {
    if (auth?.accessToken) {
      fetchCart();
    }
  }, [auth?.accessToken, fetchCart]);

  return (
    <>
      <header className="font-shabnam_l bg-white  fixed top-0 left-0 right-0 z-50">
        {/* ... (Promotional Banner and other header parts remain the same) ... */}
        <div className="font-shabnam_l bg-dark-blue text-white py-2 px-4">
          <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
            <p className="text-center md:text-right text-[15px] p-1 mb-2 md:mb-0">
              یک کوله پر از اسکناس! شروع تازه با جایزه ۱۰۰ میلیون تومانی
            </p>
            <button className="bg-yellow text-dark-blue font-bold py-1 px-6 rounded-[5px] text-sm hover:bg-yellow-400 transition">
              شروع
            </button>
          </div>
        </div>
        
        <div className="font-vazir mx-auto px-4">
          <div className="flex font-vazir items-center justify-between py-0.5">
            {/* Right side - Logo */}
            <div className="flex relative items-center mr-0.5 w-auto">
              <div className="md:flex hidden items-center justify-end py-2 pr-0.5">
                <Link href="/" className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-md bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">
                    S
                  </div>
                  <span className="hidden sm:inline font-semibold text-lg text-gray-800">
                    ShopName
                  </span>
                </Link>
              </div>
              <div className="md:flex hidden items-center justify-start py-2 mr-3.5 w-3xl">
                <div className="relative max-w-2xl w-full">
                  <input type="text" placeholder="محصول، برند یا دسته مورد نظرتان را جستجو کنید" className="w-full py-3 px-4 pr-[50px] rounded-[7px] border bg-gray-100 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
                  <Search className="absolute mr-[20px] top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Left side - User Actions */}
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2">
                {auth?.user ? (
                  <UserMenu />
                ) : (
                  <button onClick={() => setIsLoginOpen(true)} className="border border-black items-center justify-center px-[20px] pb-[5px] pt-[4px] rounded-[8px] text-[18px] font-medium transition-all duration-300 hover:cursor-pointer transform hover:scale-104">
                    ورود | ثبت‌ نام
                  </button>
                )}
              </div>
              <Link href="/cart" className="relative p-2 border border-gray-400 rounded-[15%]">
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                {totalQuantity > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {totalQuantity}
                  </span>
                )}
              </Link>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gray-700">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
          {isMenuOpen && (
            <div className="md:hidden pb-2">
              {/* Mobile category menu */}
              <div className="py-2">
                <MegaMenu />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Spacer to prevent content from being hidden behind fixed header */}
      <div className="h-[100px] md:h-[100px]"></div>

      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
      />
    </>
  );
}