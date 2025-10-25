/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars, react-hooks/exhaustive-deps, react/no-unescaped-entities */
"use client";

import "@/app/styles/admin-layout.css";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAdmin } from "@/app/providers/AdminContext";
import { useAdminAuth } from "@/app/hooks/admin/useAdminAuth";
import HeaderQuickStats from "@/app/components/admin/HeaderQuickStats";
import { Shabnam_Light } from "../../../public/index";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Settings,
  ChevronDown,
  ChevronRight,
  LogOut,
  Bell,
  User,
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, admin } = useAdmin();
  const { logout } = useAdminAuth();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // بستن منو با کلیک خارج از آن
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    }

    if (showUserMenu) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showUserMenu]);

  // بررسی احراز هویت و هدایت و تنظیم منو
  useEffect(() => {
    console.log('🔍 AdminLayout: بررسی احراز هویت', { 
      pathname, 
      isAuthenticated, 
      admin: admin?.full_name 
    });
    
    // اگر در صفحه login هستیم و احراز هویت شده‌ایم، به داشبورد برو
    if (pathname === '/admin/login' && isAuthenticated) {
      console.log('✅ احراز هویت شده - هدایت به dashboard');
      router.replace('/admin');
      return;
    }
    
    // اگر در صفحه محافظت شده هستیم و احراز هویت نشده، به login برو
    if (pathname !== '/admin/login' && !isAuthenticated) {
      console.log('⚠️ احراز هویت نشده - هدایت به login');
      router.replace('/admin/login');
      return;
    }

    // تنظیم منوی باز بر اساس مسیر فعلی
    if (pathname.startsWith("/admin/products")) {
      setOpenMenu("products");
    } else if (pathname.startsWith("/admin/categories")) {
      setOpenMenu("categories");
    } else if (pathname.startsWith("/admin/orders")) {
      setOpenMenu("orders");
    } else if (pathname.startsWith("/admin/users") || pathname.startsWith("/admin/admins")) {
      setOpenMenu("users");
    } else if (pathname.startsWith("/admin/sliders")) {
      setOpenMenu("sliders");
    }
  }, [pathname, isAuthenticated, router, admin]);

  // اگر در صفحه login هستیم، layout نمایش نده
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // اگر احراز هویت نشده، loading نمایش بده
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">در حال بررسی احراز هویت...</p>
        </div>
      </div>
    );
  }

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <div className={`flex h-screen overflow-hidden ${Shabnam_Light.variable} font-shabnam_l`}>
      {/* سایدبار سمت راست */}
      <aside className="w-[280px] h-full bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col shadow-2xl">
        {/* هدر سایدبار */}
        <div className="p-6 border-b border-gray-700">
          <Link href="/admin" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-lg font-bold">نیما</span>
            </div>
            <div>
              <h1 className="text-xl font-bold">پنل مدیریت</h1>
              <p className="text-xs text-gray-400">نیما شاپ</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-6 space-y-3">
          {/* داشبورد */}
          <Link
            href="/admin"
            className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
              pathname === "/admin" 
                ? "bg-purple-600 text-white shadow-lg" 
                : "hover:bg-gray-700 hover:text-purple-300"
            }`}
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">داشبورد</span>
          </Link>

          {/* مدیریت محصولات */}
          <div>
            <button
              onClick={() => toggleMenu("products")}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                pathname.startsWith("/admin/products")
                  ? "bg-purple-600 text-white"
                  : "hover:bg-gray-700 hover:text-purple-300"
              }`}
            >
              <span className="flex items-center gap-3">
                <Package size={20} />
                <span className="font-medium">مدیریت محصولات</span>
              </span>
              {openMenu === "products" ? (
                <ChevronDown size={18} className="transition-transform" />
              ) : (
                <ChevronRight size={18} className="transition-transform" />
              )}
            </button>
            <div
              className={`mr-6 overflow-hidden transition-all duration-300 ${
                openMenu === "products"
                  ? "max-h-40 opacity-100 mt-3"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="space-y-2">
                <Link
                  href="/admin/products"
                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${
                    pathname === "/admin/products"
                      ? "bg-purple-500 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"
                  }`}
                >
                  📦 لیست محصولات
                </Link>
                <Link
                  href="/admin/products/add"
                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${
                    pathname === "/admin/products/add"
                      ? "bg-purple-500 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"
                  }`}
                >
                  ➕ افزودن محصول
                </Link>
              </div>
            </div>
          </div>

          {/* مدیریت دسته‌بندی‌ها */}
          <div>
            <button
              onClick={() => toggleMenu("categories")}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                pathname.startsWith("/admin/categories")
                  ? "bg-purple-600 text-white"
                  : "hover:bg-gray-700 hover:text-purple-300"
              }`}
            >
              <span className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
                <span className="font-medium">مدیریت دسته‌بندی‌ها</span>
              </span>
              {openMenu === "categories" ? (
                <ChevronDown size={18} className="transition-transform" />
              ) : (
                <ChevronRight size={18} className="transition-transform" />
              )}
            </button>
            <div
              className={`mr-6 overflow-hidden transition-all duration-300 ${
                openMenu === "categories"
                  ? "max-h-40 opacity-100 mt-3"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="space-y-2">
                <Link
                  href="/admin/categories"
                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${
                    pathname === "/admin/categories"
                      ? "bg-purple-500 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"
                  }`}
                >
                  📂 لیست دسته‌بندی‌ها
                </Link>
                <Link
                  href="/admin/categories/add"
                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${
                    pathname === "/admin/categories/add"
                      ? "bg-purple-500 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"
                  }`}
                >
                  ➕ افزودن دسته
                </Link>
              </div>
            </div>
          </div>

          {/* مدیریت اسلایدرها */}
          <div>
            <button
              onClick={() => toggleMenu("sliders")}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                pathname.startsWith("/admin/sliders")
                  ? "bg-purple-600 text-white"
                  : "hover:bg-gray-700 hover:text-purple-300"
              }`}
            >
              <span className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="3" y1="9" x2="21" y2="9"></line>
                  <line x1="9" y1="21" x2="9" y2="9"></line>
                </svg>
                <span className="font-medium">مدیریت اسلایدرها</span>
              </span>
              {openMenu === "sliders" ? (
                <ChevronDown size={18} className="transition-transform" />
              ) : (
                <ChevronRight size={18} className="transition-transform" />
              )}
            </button>
            <div
              className={`mr-6 overflow-hidden transition-all duration-300 ${
                openMenu === "sliders"
                  ? "max-h-40 opacity-100 mt-3"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="space-y-2">
                <Link
                  href="/admin/sliders"
                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${
                    pathname === "/admin/sliders"
                      ? "bg-purple-500 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"
                  }`}
                >
                  🖼️ لیست اسلایدرها
                </Link>
                <Link
                  href="/admin/sliders/add"
                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${
                    pathname === "/admin/sliders/add"
                      ? "bg-purple-500 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"
                  }`}
                >
                  ➕ افزودن اسلایدر
                </Link>
              </div>
            </div>
          </div>

          {/* سفارشات */}
          <div>
            <button
              onClick={() => toggleMenu("orders")}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                pathname.startsWith("/admin/orders")
                  ? "bg-purple-600 text-white"
                  : "hover:bg-gray-700 hover:text-purple-300"
              }`}
            >
              <span className="flex items-center gap-3">
                <ShoppingCart size={20} />
                <span className="font-medium">سفارشات</span>
              </span>
              {openMenu === "orders" ? (
                <ChevronDown size={18} className="transition-transform" />
              ) : (
                <ChevronRight size={18} className="transition-transform" />
              )}
            </button>
            <div
              className={`mr-6 overflow-hidden transition-all duration-300 ${
                openMenu === "orders"
                  ? "max-h-40 opacity-100 mt-3"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="space-y-2">
                <Link
                  href="/admin/orders"
                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${
                    pathname === "/admin/orders"
                      ? "bg-purple-500 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"
                  }`}
                >
                  📝 همه سفارشات
                </Link>
                <Link
                  href="/admin/orders/pending"
                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${
                    pathname === "/admin/orders/pending"
                      ? "bg-purple-500 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"
                  }`}
                >
                  ⏳ سفارشات در انتظار
                </Link>
              </div>
            </div>
          </div>

          {/* کاربران */}
          <div>
            <button
              onClick={() => toggleMenu("users")}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                pathname.startsWith("/admin/users") || pathname.startsWith("/admin/admins")
                  ? "bg-purple-600 text-white"
                  : "hover:bg-gray-700 hover:text-purple-300"
              }`}
            >
              <span className="flex items-center gap-3">
                <Users size={20} />
                <span className="font-medium">کاربران</span>
              </span>
              {openMenu === "users" ? (
                <ChevronDown size={18} className="transition-transform" />
              ) : (
                <ChevronRight size={18} className="transition-transform" />
              )}
            </button>
            <div
              className={`mr-6 overflow-hidden transition-all duration-300 ${
                openMenu === "users"
                  ? "max-h-50 opacity-100 mt-3"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="space-y-2">
                <Link
                  href="/admin/users"
                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${
                    pathname === "/admin/users"
                      ? "bg-purple-500 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"
                  }`}
                >
                  👤 همه کاربران
                </Link>
                <Link
                  href="/admin/admins"
                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${
                    pathname === "/admin/admins"
                      ? "bg-purple-500 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"
                  }`}
                >
                  🛡️ مدیران سیستم
                </Link>
                <Link
                  href="/admin/users/admins"
                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${
                    pathname === "/admin/users/admins"
                      ? "bg-purple-500 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"
                  }`}
                >
                  👑 مدیران
                </Link>
                <Link
                  href="/admin/users/customers"
                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${
                    pathname === "/admin/users/customers"
                      ? "bg-purple-500 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"
                  }`}
                >
                  🙋 مشتریان
                </Link>
              </div>
            </div>
          </div>

          {/* تنظیمات */}
          <Link
            href="/admin/settings"
            className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
              pathname === "/admin/settings"
                ? "bg-purple-600 text-white shadow-lg"
                : "hover:bg-gray-700 hover:text-purple-300"
            }`}
          >
            <Settings size={20} />
            <span className="font-medium">تنظیمات</span>
          </Link>
        </nav>

        {/* فوتر سایدبار - پروفایل مدیر */}
        <div className="p-6 border-t border-gray-700">
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                <User size={16} />
              </div>
              <div className="flex-1 text-right">
                <p className="text-sm font-medium">{admin?.full_name || 'مدیر سیستم'}</p>
                <p className="text-xs text-gray-400">{admin?.email || 'admin@nimashop.com'}</p>
              </div>
              <ChevronDown 
                size={16} 
                className={`transition-transform ${
                  showUserMenu ? "rotate-180" : ""
                }`} 
              />
            </button>
            
            {/* منوی کاربر */}
            {showUserMenu && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-gray-800 rounded-lg shadow-xl border border-gray-600 overflow-hidden">
                <Link
                  href="/admin/profile"
                  className="flex items-center gap-2 p-3 hover:bg-gray-700 transition-colors text-sm"
                >
                  <User size={16} />
                  پروفایل من
                </Link>
                <Link
                  href="/admin/notifications"
                  className="flex items-center gap-2 p-3 hover:bg-gray-700 transition-colors text-sm"
                >
                  <Bell size={16} />
                  اعلانات
                </Link>
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-2 p-3 hover:bg-red-600 transition-colors text-sm text-red-400 hover:text-white"
                >
                  <LogOut size={16} />
                  خروج از حساب
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* محتوای اصلی */}
      <main className="flex-1 overflow-y-auto bg-gray-50">
        {/* هدر محتوا - طراحی جدید */}
        <header className="bg-white shadow-lg border-b border-gray-200 header-shadow admin-header">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              {/* بخش عنوان و breadcrumb */}
              <div className="flex flex-col">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center hover-lift">
                    {pathname === "/admin" && <LayoutDashboard className="text-white" size={18} />}
                    {pathname.startsWith("/admin/products") && <Package className="text-white" size={18} />}
                    {pathname.startsWith("/admin/categories") && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                        <path d="M4 6h16M4 12h16M4 18h16"></path>
                      </svg>
                    )}
                    {pathname.startsWith("/admin/orders") && <ShoppingCart className="text-white" size={18} />}
                    {pathname.startsWith("/admin/users") && <Users className="text-white" size={18} />}
                    {pathname.startsWith("/admin/sliders") && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="3" y1="9" x2="21" y2="9"></line>
                        <line x1="9" y1="21" x2="9" y2="9"></line>
                      </svg>
                    )}
                    {pathname.startsWith("/admin/settings") && <Settings className="text-white" size={18} />}
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    {pathname === "/admin" && "داشبورد مدیریت"}
                    {pathname.startsWith("/admin/products") && "مدیریت محصولات"}
                    {pathname.startsWith("/admin/categories") && "مدیریت دسته‌بندی‌ها"}
                    {pathname.startsWith("/admin/orders") && "مدیریت سفارشات"}
                    {pathname.startsWith("/admin/users") && "مدیریت کاربران"}
                    {pathname.startsWith("/admin/sliders") && "مدیریت اسلایدرها"}
                    {pathname.startsWith("/admin/settings") && "تنظیمات سیستم"}
                  </h1>
                </div>
                
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-sm text-gray-500">
                  <Link href="/admin" className="hover:text-purple-600 transition-colors breadcrumb-item">
                    خانه
                  </Link>
                  {pathname !== "/admin" && (
                    <>
                      <span>/</span>
                      <span className="text-gray-900 font-medium">
                        {pathname === "/admin/products" && "محصولات"}
                        {pathname === "/admin/products/add" && "افزودن محصول"}
                        {pathname === "/admin/categories" && "دسته‌بندی‌ها"}
                        {pathname === "/admin/categories/add" && "افزودن دسته"}
                        {pathname.startsWith("/admin/categories/") && !pathname.includes("/add") && "ویرایش دسته"}
                        {pathname === "/admin/orders" && "سفارشات"}
                        {pathname === "/admin/users" && "کاربران"}
                        {pathname === "/admin/admins" && "مدیران"}
                        {pathname === "/admin/sliders" && "اسلایدرها"}
                        {pathname.startsWith("/admin/sliders/add") && "افزودن اسلایدر"}
                        {pathname.startsWith("/admin/sliders/") && !pathname.includes("/add") && "ویرایش اسلایدر"}
                        {pathname === "/admin/settings" && "تنظیمات"}
                      </span>
                    </>
                  )}
                </nav>
                
                {/* تاریخ و زمان */}
                <p className="text-gray-600 text-xs mt-2 flex items-center gap-2">
                  <span>📅</span>
                  {new Date().toLocaleDateString('fa-IR', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                  <span className="mx-2">•</span>
                  <span>🕐</span>
                  {new Date().toLocaleTimeString('fa-IR', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
              
              {/* بخش راست - اطلاعات کاربر و عملیات */}
              <div className="flex items-center gap-4">
                {/* نمایش آمار سریع */}
                <HeaderQuickStats />
                
                {/* دکمه‌های عملیات سریع */}
                <div className="flex items-center gap-2">
                  {/* اعلانات */}
                  <button className="relative p-3 rounded-full hover:bg-gray-100 transition-colors group quick-action-btn notification-pulse">
                    <Bell size={20} className="text-gray-600 group-hover:text-purple-600" />
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                      3
                    </span>
                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      اعلانات جدید
                    </span>
                  </button>
                  
                  {/* مشاهده سایت */}
                  <Link
                    href="/"
                    target="_blank"
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all duration-200 group"
                  >
                    <span>🌐</span>
                    <span>مشاهده سایت</span>
                    <svg className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                  
                  {/* جداکننده */}
                  <div className="w-px h-8 bg-gray-300 mx-2"></div>
                  
                  {/* پروفایل کاربر */}
                  <div className="relative" ref={userMenuRef}>
                    <button
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 transition-all duration-200 group"
                    >
                      {/* آواتار */}
                      <div className="relative">
                        <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-md avatar-gradient">
                          <span className="text-white font-bold text-sm">
                            {admin?.full_name?.charAt(0) || 'م'}
                          </span>
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                      </div>
                      
                      {/* اطلاعات کاربر */}
                      <div className="text-right hidden md:block">
                        <p className="text-sm font-semibold text-gray-900">
                          {admin?.full_name || 'مدیر سیستم'}
                        </p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          {admin?.is_super_admin && <span className="text-yellow-500">👑</span>}
                          {admin?.role === 'super_admin' ? 'سوپر ادمین' : 'مدیر'}
                        </p>
                      </div>
                      
                      {/* آیکون dropdown */}
                      <ChevronDown 
                        size={16} 
                        className={`text-gray-400 transition-transform duration-200 ${
                          showUserMenu ? "rotate-180" : ""
                        }`} 
                      />
                    </button>
                    
                    {/* منوی کاربر */}
                    {showUserMenu && (
                      <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50 user-menu user-menu-enter">
                        {/* هدر منو */}
                        <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 text-white">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                              <span className="text-lg font-bold">
                                {admin?.full_name?.charAt(0) || 'م'}
                              </span>
                            </div>
                            <div>
                              <p className="font-semibold">{admin?.full_name || 'مدیر سیستم'}</p>
                              <p className="text-xs opacity-90">{admin?.email || 'admin@nimashop.com'}</p>
                            </div>
                          </div>
                        </div>
                        
                        {/* آیتم‌های منو */}
                        <div className="py-2">
                          <Link
                            href="/admin/profile"
                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-sm text-gray-700 hover:text-purple-600"
                            onClick={() => setShowUserMenu(false)}
                          >
                            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                              <User size={16} className="text-purple-600" />
                            </div>
                            <div>
                              <div className="font-medium">پروفایل من</div>
                              <div className="text-xs text-gray-500">مشاهده و ویرایش اطلاعات</div>
                            </div>
                          </Link>
                          
                          <Link
                            href="/admin/notifications"
                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-sm text-gray-700 hover:text-purple-600"
                            onClick={() => setShowUserMenu(false)}
                          >
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center relative">
                              <Bell size={16} className="text-blue-600" />
                              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                            </div>
                            <div>
                              <div className="font-medium">اعلانات</div>
                              <div className="text-xs text-gray-500">3 اعلان جدید</div>
                            </div>
                          </Link>
                          
                          <div className="border-t border-gray-100 my-2"></div>
                          
                          <button
                            onClick={() => {
                              setShowUserMenu(false);
                              logout();
                            }}
                            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition-colors text-sm text-red-600 hover:text-red-700"
                          >
                            <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                              <LogOut size={16} className="text-red-600" />
                            </div>
                            <div>
                              <div className="font-medium">خروج از حساب</div>
                              <div className="text-xs text-red-400">پایان جلسه کاری</div>
                            </div>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
        
        {/* محتوای صفحه */}
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
/*


                




                  👤 همه کاربران

                </Link>

                <Link

                  href="/admin/admins"

                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${

                    pathname === "/admin/admins"

                      ? "bg-purple-500 text-white"

                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"

                  }`}

                >

                  🛡️ مدیران سیستم

                </Link>

                <Link

                  href="/admin/users/admins"

                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${

                    pathname === "/admin/users/admins"

                      ? "bg-purple-500 text-white"

                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"

                  }`}

                >

                  👑 مدیران

                </Link>

                <Link

                  href="/admin/users/customers"

                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${

                    pathname === "/admin/users/customers"

                      ? "bg-purple-500 text-white"

                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"

                  }`}

                >

                  🙋 مشتریان

                </Link>

              </div>

            </div>

          </div>



          {/* تنظیمات */}

          <Link

            href="/admin/settings"

            className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${

              pathname === "/admin/settings"

                ? "bg-purple-600 text-white shadow-lg"

                : "hover:bg-gray-700 hover:text-purple-300"

            }`}

          >

            <Settings size={20} />

            <span className="font-medium">تنظیمات</span>

          </Link>

        </nav>



        {/* فوتر سایدبار - پروفایل مدیر */}

        <div className="p-6 border-t border-gray-700">

          <div className="relative">

            <button

              onClick={() => setShowUserMenu(!showUserMenu)}

              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition-colors"

            >

              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">

                <User size={16} />

              </div>

              <div className="flex-1 text-right">

                <p className="text-sm font-medium">{admin?.full_name || 'مدیر سیستم'}</p>

                <p className="text-xs text-gray-400">{admin?.email || 'admin@nimashop.com'}</p>

              </div>

              <ChevronDown 

                size={16} 

                className={`transition-transform ${

                  showUserMenu ? "rotate-180" : ""

                }`} 

              />

            </button>

            

            {/* منوی کاربر */}

            {showUserMenu && (

              <div className="absolute bottom-full left-0 right-0 mb-2 bg-gray-800 rounded-lg shadow-xl border border-gray-600 overflow-hidden">

                <Link

                  href="/admin/profile"

                  className="flex items-center gap-2 p-3 hover:bg-gray-700 transition-colors text-sm"

                >

                  <User size={16} />

                  پروفایل من

                </Link>

                <Link

                  href="/admin/notifications"

                  className="flex items-center gap-2 p-3 hover:bg-gray-700 transition-colors text-sm"

                >

                  <Bell size={16} />

                  اعلانات

                </Link>

                <button

                  onClick={logout}

                  className="w-full flex items-center gap-2 p-3 hover:bg-red-600 transition-colors text-sm text-red-400 hover:text-white"

                >

                  <LogOut size={16} />

                  خروج از حساب

                </button>

              </div>

            )}

          </div>

        </div>

      </aside>



      {/* محتوای اصلی */}

      <main className="flex-1 overflow-y-auto bg-gray-50">

        {/* هدر محتوا - طراحی جدید */}

        <header className="bg-white shadow-lg border-b border-gray-200 header-shadow admin-header">

          <div className="px-6 py-4">

            <div className="flex items-center justify-between">

              {/* بخش عنوان و breadcrumb */}

              <div className="flex flex-col">

                <div className="flex items-center gap-3 mb-2">

                  <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center hover-lift">

                    {pathname === "/admin" && <LayoutDashboard className="text-white" size={18} />}

                    {pathname.startsWith("/admin/products") && <Package className="text-white" size={18} />}

                    {pathname.startsWith("/admin/orders") && <ShoppingCart className="text-white" size={18} />}

                    {pathname.startsWith("/admin/users") && <Users className="text-white" size={18} />}

                    {pathname.startsWith("/admin/sliders") && (

                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">

                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>

                        <line x1="3" y1="9" x2="21" y2="9"></line>

                        <line x1="9" y1="21" x2="9" y2="9"></line>

                      </svg>

                    )}

                    {pathname.startsWith("/admin/settings") && <Settings className="text-white" size={18} />}

                  </div>

                  <h1 className="text-2xl font-bold text-gray-900">

                    {pathname === "/admin" && "داشبورد مدیریت"}

                    {pathname.startsWith("/admin/products") && "مدیریت محصولات"}

                    {pathname.startsWith("/admin/orders") && "مدیریت سفارشات"}

                    {pathname.startsWith("/admin/users") && "مدیریت کاربران"}

                    {pathname.startsWith("/admin/sliders") && "مدیریت اسلایدرها"}

                    {pathname.startsWith("/admin/settings") && "تنظیمات سیستم"}

                  </h1>

                </div>

                

                {/* Breadcrumb */}

                <nav className="flex items-center gap-2 text-sm text-gray-500">

                  <Link href="/admin" className="hover:text-purple-600 transition-colors breadcrumb-item">

                    خانه

                  </Link>

                  {pathname !== "/admin" && (

                    <>

                      <span>/</span>

                      <span className="text-gray-900 font-medium">

                        {pathname === "/admin/products" && "محصولات"}

                        {pathname === "/admin/products/add" && "افزودن محصول"}

                        {pathname === "/admin/orders" && "سفارشات"}

                        {pathname === "/admin/users" && "کاربران"}

                        {pathname === "/admin/admins" && "مدیران"}

                        {pathname === "/admin/sliders" && "اسلایدرها"}

                        {pathname.startsWith("/admin/sliders/add") && "افزودن اسلایدر"}

                        {pathname.startsWith("/admin/sliders/") && !pathname.includes("/add") && "ویرایش اسلایدر"}

                        {pathname === "/admin/settings" && "تنظیمات"}

                      </span>

                    </>

                  )}

                </nav>

                

                {/* تاریخ و زمان */}

                <p className="text-gray-600 text-xs mt-2 flex items-center gap-2">

                  <span>📅</span>

                  {new Date().toLocaleDateString('fa-IR', {

                    weekday: 'long',

                    year: 'numeric',

                    month: 'long',

                    day: 'numeric'

                  })}

                  <span className="mx-2">•</span>

                  <span>🕐</span>

                  {new Date().toLocaleTimeString('fa-IR', {

                    hour: '2-digit',

                    minute: '2-digit'

                  })}

                </p>

              </div>

              

              {/* بخش راست - اطلاعات کاربر و عملیات */}

              <div className="flex items-center gap-4">

                {/* نمایش آمار سریع */}

                <HeaderQuickStats />

                

                {/* دکمه‌های عملیات سریع */}

                <div className="flex items-center gap-2">

                  {/* اعلانات */}

                  <button className="relative p-3 rounded-full hover:bg-gray-100 transition-colors group quick-action-btn notification-pulse">

                    <Bell size={20} className="text-gray-600 group-hover:text-purple-600" />

                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">

                      3

                    </span>

                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">

                      اعلانات جدید

                    </span>

                  </button>

                  

                  {/* مشاهده سایت */}

                  <Link

                    href="/"

                    target="_blank"

                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all duration-200 group"

                  >

                    <span>🌐</span>

                    <span>مشاهده سایت</span>

                    <svg className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 20 20">

                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />

                    </svg>

                  </Link>

                  

                  {/* جداکننده */}

                  <div className="w-px h-8 bg-gray-300 mx-2"></div>

                  

                  {/* پروفایل کاربر */}

                  <div className="relative" ref={userMenuRef}>

                    <button

                      onClick={() => setShowUserMenu(!showUserMenu)}

                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 transition-all duration-200 group"

                    >

                      {/* آواتار */}

                      <div className="relative">

                        <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-md avatar-gradient">

                          <span className="text-white font-bold text-sm">

                            {admin?.full_name?.charAt(0) || 'م'}

                          </span>

                        </div>

                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>

                      </div>

                      

                      {/* اطلاعات کاربر */}

                      <div className="text-right hidden md:block">

                        <p className="text-sm font-semibold text-gray-900">

                          {admin?.full_name || 'مدیر سیستم'}

                        </p>

                        <p className="text-xs text-gray-500 flex items-center gap-1">

                          {admin?.is_super_admin && <span className="text-yellow-500">👑</span>}

                          {admin?.role === 'super_admin' ? 'سوپر ادمین' : 'مدیر'}

                        </p>

                      </div>

                      

                      {/* آیکون dropdown */}

                      <ChevronDown 

                        size={16} 

                        className={`text-gray-400 transition-transform duration-200 ${

                          showUserMenu ? "rotate-180" : ""

                        }`} 

                      />

                    </button>

                    

                    {/* منوی کاربر */}

                    {showUserMenu && (

                      <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50 user-menu user-menu-enter">

                        {/* هدر منو */}

                        <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 text-white">

                          <div className="flex items-center gap-3">

                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">

                              <span className="text-lg font-bold">

                                {admin?.full_name?.charAt(0) || 'م'}

                              </span>

                            </div>

                            <div>

                              <p className="font-semibold">{admin?.full_name || 'مدیر سیستم'}</p>

                              <p className="text-xs opacity-90">{admin?.email || 'admin@nimashop.com'}</p>

                            </div>

                          </div>

                        </div>

                        

                        {/* آیتم‌های منو */}

                        <div className="py-2">

                          <Link

                            href="/admin/profile"

                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-sm text-gray-700 hover:text-purple-600"

                            onClick={() => setShowUserMenu(false)}

                          >

                            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">

                              <User size={16} className="text-purple-600" />

                            </div>

                            <div>

                              <div className="font-medium">پروفایل من</div>

                              <div className="text-xs text-gray-500">مشاهده و ویرایش اطلاعات</div>

                            </div>

                          </Link>

                          

                          <Link

                            href="/admin/notifications"

                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-sm text-gray-700 hover:text-purple-600"

                            onClick={() => setShowUserMenu(false)}

                          >

                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center relative">

                              <Bell size={16} className="text-blue-600" />

                              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>

                            </div>

                            <div>

                              <div className="font-medium">اعلانات</div>

                              <div className="text-xs text-gray-500">3 اعلان جدید</div>

                            </div>

                          </Link>

                          

                          <div className="border-t border-gray-100 my-2"></div>

                          

                          <button

                            onClick={() => {

                              setShowUserMenu(false);

                              logout();

                            }}

                            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition-colors text-sm text-red-600 hover:text-red-700"

                          >

                            <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">

                              <LogOut size={16} className="text-red-600" />

                            </div>

                            <div>

                              <div className="font-medium">خروج از حساب</div>

                              <div className="text-xs text-red-400">پایان جلسه کاری</div>

                            </div>

                          </button>

                        </div>

                      </div>

                    )}

                  </div>

                </div>

              </div>

            </div>

          </div>

        </header>

        

        {/* محتوای صفحه */}

        <div className="p-6">

          {children}

        </div>

      </main>

    </div>

  );

}



                </Link>

                <Link

                  href="/admin/admins"

                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${

                    pathname === "/admin/admins"

                      ? "bg-purple-500 text-white"

                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"

                  }`}

                >

                  🛡️ مدیران سیستم

                </Link>

                <Link

                  href="/admin/users/admins"

                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${

                    pathname === "/admin/users/admins"

                      ? "bg-purple-500 text-white"

                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"

                  }`}

                >

                  👑 مدیران

                </Link>

                <Link

                  href="/admin/users/customers"

                  className={`flex items-center gap-2 p-2 rounded-md text-sm transition-colors ${

                    pathname === "/admin/users/customers"

                      ? "bg-purple-500 text-white"

                      : "text-gray-300 hover:bg-gray-700 hover:text-purple-300"

                  }`}

                >

                  🙋 مشتریان

                </Link>

              </div>

            </div>

          </div>



          {/* تنظیمات */}

          <Link

            href="/admin/settings"

            className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${

              pathname === "/admin/settings"

                ? "bg-purple-600 text-white shadow-lg"

                : "hover:bg-gray-700 hover:text-purple-300"

            }`}

          >

            <Settings size={20} />

            <span className="font-medium">تنظیمات</span>

          </Link>

        </nav>



        {/* فوتر سایدبار - پروفایل مدیر */}

        <div className="p-6 border-t border-gray-700">

          <div className="relative">

            <button

              onClick={() => setShowUserMenu(!showUserMenu)}

              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition-colors"

            >

              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">

                <User size={16} />

              </div>

              <div className="flex-1 text-right">

                <p className="text-sm font-medium">{admin?.full_name || 'مدیر سیستم'}</p>

                <p className="text-xs text-gray-400">{admin?.email || 'admin@nimashop.com'}</p>

              </div>

              <ChevronDown 

                size={16} 

                className={`transition-transform ${

                  showUserMenu ? "rotate-180" : ""

                }`} 

              />

            </button>

            

            {/* منوی کاربر */}

            {showUserMenu && (

              <div className="absolute bottom-full left-0 right-0 mb-2 bg-gray-800 rounded-lg shadow-xl border border-gray-600 overflow-hidden">

                <Link

                  href="/admin/profile"

                  className="flex items-center gap-2 p-3 hover:bg-gray-700 transition-colors text-sm"

                >

                  <User size={16} />

                  پروفایل من

                </Link>

                <Link

                  href="/admin/notifications"

                  className="flex items-center gap-2 p-3 hover:bg-gray-700 transition-colors text-sm"

                >

                  <Bell size={16} />

                  اعلانات

                </Link>

                <button

                  onClick={logout}

                  className="w-full flex items-center gap-2 p-3 hover:bg-red-600 transition-colors text-sm text-red-400 hover:text-white"

                >

                  <LogOut size={16} />

                  خروج از حساب

                </button>

              </div>

            )}

          </div>

        </div>

      </aside>



      {/* محتوای اصلی */}

      <main className="flex-1 overflow-y-auto bg-gray-50">

        {/* هدر محتوا - طراحی جدید */}

        <header className="bg-white shadow-lg border-b border-gray-200 header-shadow admin-header">

          <div className="px-6 py-4">

            <div className="flex items-center justify-between">

              {/* بخش عنوان و breadcrumb */}

              <div className="flex flex-col">

                <div className="flex items-center gap-3 mb-2">

                  <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center hover-lift">

                    {pathname === "/admin" && <LayoutDashboard className="text-white" size={18} />}

                    {pathname.startsWith("/admin/products") && <Package className="text-white" size={18} />}

                    {pathname.startsWith("/admin/orders") && <ShoppingCart className="text-white" size={18} />}

                    {pathname.startsWith("/admin/users") && <Users className="text-white" size={18} />}

                    {pathname.startsWith("/admin/sliders") && (

                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">

                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>

                        <line x1="3" y1="9" x2="21" y2="9"></line>

                        <line x1="9" y1="21" x2="9" y2="9"></line>

                      </svg>

                    )}

                    {pathname.startsWith("/admin/settings") && <Settings className="text-white" size={18} />}

                  </div>

                  <h1 className="text-2xl font-bold text-gray-900">

                    {pathname === "/admin" && "داشبورد مدیریت"}

                    {pathname.startsWith("/admin/products") && "مدیریت محصولات"}

                    {pathname.startsWith("/admin/orders") && "مدیریت سفارشات"}

                    {pathname.startsWith("/admin/users") && "مدیریت کاربران"}

                    {pathname.startsWith("/admin/sliders") && "مدیریت اسلایدرها"}

                    {pathname.startsWith("/admin/settings") && "تنظیمات سیستم"}

                  </h1>

                </div>

                

                {/* Breadcrumb */}

                <nav className="flex items-center gap-2 text-sm text-gray-500">

                  <Link href="/admin" className="hover:text-purple-600 transition-colors breadcrumb-item">

                    خانه

                  </Link>

                  {pathname !== "/admin" && (

                    <>

                      <span>/</span>

                      <span className="text-gray-900 font-medium">

                        {pathname === "/admin/products" && "محصولات"}

                        {pathname === "/admin/products/add" && "افزودن محصول"}

                        {pathname === "/admin/orders" && "سفارشات"}

                        {pathname === "/admin/users" && "کاربران"}

                        {pathname === "/admin/admins" && "مدیران"}

                        {pathname === "/admin/sliders" && "اسلایدرها"}

                        {pathname.startsWith("/admin/sliders/add") && "افزودن اسلایدر"}

                        {pathname.startsWith("/admin/sliders/") && !pathname.includes("/add") && "ویرایش اسلایدر"}

                        {pathname === "/admin/settings" && "تنظیمات"}

                      </span>

                    </>

                  )}

                </nav>

                

                {/* تاریخ و زمان */}

                <p className="text-gray-600 text-xs mt-2 flex items-center gap-2">

                  <span>📅</span>

                  {new Date().toLocaleDateString('fa-IR', {

                    weekday: 'long',

                    year: 'numeric',

                    month: 'long',

                    day: 'numeric'

                  })}

                  <span className="mx-2">•</span>

                  <span>🕐</span>

                  {new Date().toLocaleTimeString('fa-IR', {

                    hour: '2-digit',

                    minute: '2-digit'

                  })}

                </p>

              </div>

              

              {/* بخش راست - اطلاعات کاربر و عملیات */}

              <div className="flex items-center gap-4">

                {/* نمایش آمار سریع */}

                <HeaderQuickStats />

                

                {/* دکمه‌های عملیات سریع */}

                <div className="flex items-center gap-2">

                  {/* اعلانات */}

                  <button className="relative p-3 rounded-full hover:bg-gray-100 transition-colors group quick-action-btn notification-pulse">

                    <Bell size={20} className="text-gray-600 group-hover:text-purple-600" />

                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">

                      3

                    </span>

                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">

                      اعلانات جدید

                    </span>

                  </button>

                  

                  {/* مشاهده سایت */}

                  <Link

                    href="/"

                    target="_blank"

                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all duration-200 group"

                  >

                    <span>🌐</span>

                    <span>مشاهده سایت</span>

                    <svg className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 20 20">

                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />

                    </svg>

                  </Link>

                  

                  {/* جداکننده */}

                  <div className="w-px h-8 bg-gray-300 mx-2"></div>

                  

                  {/* پروفایل کاربر */}

                  <div className="relative" ref={userMenuRef}>

                    <button

                      onClick={() => setShowUserMenu(!showUserMenu)}

                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 transition-all duration-200 group"

                    >

                      {/* آواتار */}

                      <div className="relative">

                        <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-md avatar-gradient">

                          <span className="text-white font-bold text-sm">

                            {admin?.full_name?.charAt(0) || 'م'}

                          </span>

                        </div>

                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>

                      </div>

                      

                      {/* اطلاعات کاربر */}

                      <div className="text-right hidden md:block">

                        <p className="text-sm font-semibold text-gray-900">

                          {admin?.full_name || 'مدیر سیستم'}

                        </p>

                        <p className="text-xs text-gray-500 flex items-center gap-1">

                          {admin?.is_super_admin && <span className="text-yellow-500">👑</span>}

                          {admin?.role === 'super_admin' ? 'سوپر ادمین' : 'مدیر'}

                        </p>

                      </div>

                      

                      {/* آیکون dropdown */}

                      <ChevronDown 

                        size={16} 

                        className={`text-gray-400 transition-transform duration-200 ${

                          showUserMenu ? "rotate-180" : ""

                        }`} 

                      />

                    </button>

                    

                    {/* منوی کاربر */}

                    {showUserMenu && (

                      <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50 user-menu user-menu-enter">

                        {/* هدر منو */}

                        <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 text-white">

                          <div className="flex items-center gap-3">

                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">

                              <span className="text-lg font-bold">

                                {admin?.full_name?.charAt(0) || 'م'}

                              </span>

                            </div>

                            <div>

                              <p className="font-semibold">{admin?.full_name || 'مدیر سیستم'}</p>

                              <p className="text-xs opacity-90">{admin?.email || 'admin@nimashop.com'}</p>

                            </div>

                          </div>

                        </div>

                        

                        {/* آیتم‌های منو */}

                        <div className="py-2">

                          <Link

                            href="/admin/profile"

                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-sm text-gray-700 hover:text-purple-600"

                            onClick={() => setShowUserMenu(false)}

                          >

                            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">

                              <User size={16} className="text-purple-600" />

                            </div>

                            <div>

                              <div className="font-medium">پروفایل من</div>

                              <div className="text-xs text-gray-500">مشاهده و ویرایش اطلاعات</div>

                            </div>

                          </Link>

                          

                          <Link

                            href="/admin/notifications"

                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-sm text-gray-700 hover:text-purple-600"

                            onClick={() => setShowUserMenu(false)}

                          >

                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center relative">

                              <Bell size={16} className="text-blue-600" />

                              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>

                            </div>

                            <div>

                              <div className="font-medium">اعلانات</div>

                              <div className="text-xs text-gray-500">3 اعلان جدید</div>

                            </div>

                          </Link>

                          

                          <div className="border-t border-gray-100 my-2"></div>

                          

                          <button

                            onClick={() => {

                              setShowUserMenu(false);

                              logout();

                            }}

                            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition-colors text-sm text-red-600 hover:text-red-700"

                          >

                            <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">

                              <LogOut size={16} className="text-red-600" />

                            </div>

                            <div>

                              <div className="font-medium">خروج از حساب</div>

                              <div className="text-xs text-red-400">پایان جلسه کاری</div>

                            </div>

                          </button>

                        </div>

                      </div>

                    )}

                  </div>

                </div>

              </div>

            </div>

          </div>

        </header>

        

        {/* محتوای صفحه */}

        <div className="p-6">

          {children}

        </div>

      </main>

    </div>

  );

}


