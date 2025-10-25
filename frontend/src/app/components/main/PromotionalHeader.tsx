"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, User, ShoppingCart, Menu, X } from "lucide-react";

const PromotionalHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="font-vazir">
      {/* Promotional Banner */}
      <div className="bg-dark-blue text-white py-2 px-4">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <p className="text-center md:text-right text-sm mb-2 md:mb-0">
            یک کوله پر از اسکناس! شروع تازه با جایزه ۱۰۰ میلیون تومانی
          </p>
          <button className="bg-yellow text-dark-blue font-bold py-1 px-6 rounded-full text-sm hover:bg-yellow-400 transition">
            شروع
          </button>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Right side - Logo */}
            <div className="flex items-center">
              <div className="bg-blue-600 w-8 h-8 rounded mr-2"></div>
              <Link href="/" className="text-2xl font-bold text-dark-blue">
                تکنولایف
              </Link>
            </div>

            {/* Center - Search Bar */}
            <div className="hidden md:flex flex-1 mx-8 max-w-2xl">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="محصول، برند یا دسته مورد نظرتان را جستجو کنید"
                  className="w-full py-3 px-4 pr-12 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
            </div>

            {/* Left side - User Actions */}
            <div className="flex items-center space-x-4">
              <Link href="/cart" className="relative p-2">
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  3
                </span>
              </Link>
              
              <div className="hidden md:flex items-center space-x-2">
                <button className="text-gray-500 hover:text-gray-700 px-3 py-1 rounded">
                  ثبت نام
                </button>
                <span className="text-gray-300">|</span>
                <button className="text-gray-900 hover:text-blue-600 px-3 py-1 rounded font-medium">
                  ورود
                </button>
              </div>
              
              {/* Mobile menu button */}
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-gray-700"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="md:hidden pb-4">
            <div className="relative">
              <input
                type="text"
                placeholder="محصول، برند یا دسته مورد نظرتان را جستجو کنید"
                className="w-full py-2 px-4 pr-10 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="flex flex-col space-y-3">
                <button className="text-gray-500 hover:text-gray-700 text-right py-2 border-b border-gray-100">
                  ثبت نام
                </button>
                <button className="text-gray-900 hover:text-blue-600 text-right py-2 border-b border-gray-100 font-medium">
                  ورود
                </button>
              </div>
            </div>
          )}
        </div>
      </header>
    </div>
  );
};

export default PromotionalHeader;