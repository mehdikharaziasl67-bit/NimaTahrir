"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, User, ShoppingCart, Menu, X } from "lucide-react";

const TechnolifeExactDistinctiveHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Implement search functionality
    console.log("Searching for:", searchQuery);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top bar with contact info */}
      <div className="hidden md:block bg-blue-800 text-white text-sm">
        <div className="container mx-auto px-4 py-2 flex justify-between">
          <div className="flex items-center space-x-4">
            <span>تلفن پشتیبانی: 021-12345678</span>
            <span>|</span>
            <span>ایمیل: support@technolife.com</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>دنبال کنید:</span>
            <a href="#" className="hover:text-blue-200 transition">اینستاگرام</a>
            <a href="#" className="hover:text-blue-200 transition">تلگرام</a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-blue-800">
              تکنولایف
            </Link>
          </div>

          {/* Search bar - hidden on mobile */}
          <div className="hidden md:flex flex-1 mx-8">
            <form onSubmit={handleSearch} className="w-full max-w-2xl">
              <div className="relative">
                <input
                  type="text"
                  placeholder="جستجو در محصولات..."
                  className="w-full py-3 px-4 pr-12 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button 
                  type="submit"
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>

          {/* User actions */}
          <div className="flex items-center space-x-4">
            <Link href="/user" className="hidden md:flex items-center text-gray-700 hover:text-blue-600 transition">
              <User className="w-6 h-6 ml-1" />
              <span>ورود / ثبت نام</span>
            </Link>
            
            <Link href="/cart" className="relative flex items-center text-gray-700 hover:text-blue-600 transition">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                3
              </span>
              <span className="hidden md:inline mr-1">سبد خرید</span>
            </Link>
            
            {/* Mobile menu button */}
            <button 
              onClick={toggleMenu}
              className="md:hidden text-gray-700 focus:outline-none"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Navigation - hidden on mobile by default */}
        <nav className={`md:flex ${isMenuOpen ? 'block' : 'hidden'} pb-4 md:pb-0`}>
          <ul className="md:flex md:space-x-8 space-y-2 md:space-y-0">
            <li><Link href="/" className="block py-2 text-blue-800 font-medium border-b-2 border-blue-800">خانه</Link></li>
            <li><Link href="/categories" className="block py-2 text-gray-600 hover:text-blue-600 transition">دسته‌بندی‌ها</Link></li>
            <li><Link href="/products" className="block py-2 text-gray-600 hover:text-blue-600 transition">محصولات</Link></li>
            <li><Link href="/offers" className="block py-2 text-gray-600 hover:text-blue-600 transition">تخفیف‌ها</Link></li>
            <li><Link href="/blog" className="block py-2 text-gray-600 hover:text-blue-600 transition">مقالات</Link></li>
            <li><Link href="/contact" className="block py-2 text-gray-600 hover:text-blue-600 transition">تماس با ما</Link></li>
          </ul>
        </nav>
      </div>

      {/* Mobile search bar */}
      <div className="md:hidden px-4 pb-4">
        <form onSubmit={handleSearch}>
          <div className="relative">
            <input
              type="text"
              placeholder="جستجو در محصولات..."
              className="w-full py-2 px-4 pr-10 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button 
              type="submit"
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </header>
  );
};

export default TechnolifeExactDistinctiveHeader;