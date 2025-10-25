"use client";

import useAdminDashboard from '@/app/hooks/admin/useAdminDashboard';
import { Package, ShoppingCart, Users, TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react';
import SalesChart from '@/app/components/admin/SalesChart';
import DetailedStats from '@/app/components/admin/DetailedStats';
import RecentActivity from '@/app/components/admin/RecentActivity';
import DashboardSummary from '@/app/components/admin/DashboardSummary';
import PerformanceIndicators from '@/app/components/admin/PerformanceIndicators';

export default function AdminDashboard() {
  const { stats, loading, error, refreshStats } = useAdminDashboard();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">{error}</p>
        <button 
          onClick={refreshStats}
          className="mt-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  // Calculate growth percentages (mock data for demonstration - would be calculated from historical data)
  const orderGrowth = 12.5;
  const revenueGrowth = 8.3;
  const userGrowth = 5.7;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">📊 داشبورد مدیریت</h1>
        <button 
          onClick={refreshStats}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
          </svg>
          بروزرسانی
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* کارت‌ها */}
        <div className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-gray-600 text-sm">کل محصولات</h2>
              <p className="text-2xl font-bold text-purple-600 mt-1">{stats?.total_products ?? 0}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Package className="text-purple-600" size={24} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="text-green-500 ml-1" size={16} />
            <span className="text-green-600">2.5%</span>
            <span className="text-gray-500 mr-1">نسبت به ماه گذشته</span>
          </div>
        </div>
        
        <div className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-gray-600 text-sm">سفارشات امروز</h2>
              <p className="text-2xl font-bold text-green-600 mt-1">{stats?.today_orders || 0}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <ShoppingCart className="text-green-600" size={24} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="text-green-500 ml-1" size={16} />
            <span className="text-green-600">{orderGrowth}%</span>
            <span className="text-gray-500 mr-1">نسبت به دیروز</span>
          </div>
        </div>
        
        <div className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-gray-600 text-sm">کل کاربران</h2>
              <p className="text-2xl font-bold text-blue-600 mt-1">{stats?.total_users || 0}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Users className="text-blue-600" size={24} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="text-green-500 ml-1" size={16} />
            <span className="text-green-600">{userGrowth}%</span>
            <span className="text-gray-500 mr-1">نسبت به ماه گذشته</span>
          </div>
        </div>
        
        <div className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-gray-600 text-sm">درآمد امروز</h2>
              <p className="text-xl font-bold text-rose-600 mt-1">
                {stats?.today_revenue ? formatPrice(stats.today_revenue) : '0 تومان'}
              </p>
            </div>
            <div className="p-3 bg-rose-100 rounded-full">
              <TrendingUp className="text-rose-600" size={24} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="text-green-500 ml-1" size={16} />
            <span className="text-green-600">{revenueGrowth}%</span>
            <span className="text-gray-500 mr-1">نسبت به دیروز</span>
          </div>
        </div>
      </div>

      {/* آمار تکمیلی */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-700">سفارشات در انتظار</h3>
              <p className="text-3xl font-bold text-yellow-600 mt-2">{stats?.pending_orders || 0}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-full">
              <AlertTriangle className="text-yellow-600" size={24} />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-3">نیاز به بررسی فوری</p>
        </div>
        
        <div className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-700">محصولات کم موجود</h3>
              <p className="text-3xl font-bold text-red-600 mt-2">{stats?.low_stock_products || 0}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-full">
              <AlertTriangle className="text-red-600" size={24} />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-3">نیاز به تامین مجدد</p>
        </div>
        
        <div className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-700">کاربران جدید</h3>
              <p className="text-3xl font-bold text-indigo-600 mt-2">{stats?.new_users_this_month || 0}</p>
            </div>
            <div className="p-3 bg-indigo-100 rounded-full">
              <CheckCircle className="text-indigo-600" size={24} />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-3">در این ماه</p>
        </div>
      </div>

      {/* خلاصه داشبورد */}
      <div className="mt-10">
        <h2 className="text-xl font-bold text-gray-800 mb-4">📊 خلاصه عملکرد</h2>
        <DashboardSummary />
      </div>

      {/* شاخص‌های عملکرد */}
      <div className="mt-10">
        <h2 className="text-xl font-bold text-gray-800 mb-4">🎯 شاخص‌های عملکرد کلیدی</h2>
        <PerformanceIndicators />
      </div>

      {/* نمودارهای فروش */}
      <div className="mt-10">
        <SalesChart />
      </div>

      {/* آمار تفصیلی */}
      <div className="mt-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">📈 آمار تفصیلی</h2>
          <button className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center">
            مشاهده همه
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>
        <DetailedStats />
      </div>

      {/* فعالیت‌های اخیر */}
      <div className="mt-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">🕒 فعالیت‌های اخیر</h2>
          <button className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center">
            مشاهده همه
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>
        <RecentActivity />
      </div>

      {/* بخش تحلیل سریع */}
      <div className="mt-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-white">
        <h2 className="text-lg font-bold mb-4">🔍 تحلیل سریع عملکرد</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 p-4 rounded-lg">
            <h3 className="font-semibold">عملکرد فروش</h3>
            <p className="text-sm mt-1 opacity-90">
              {stats ? `درآمد امروز: ${formatPrice(stats.today_revenue)}` : 'در حال بارگذاری...'}
            </p>
          </div>
          <div className="bg-white/10 p-4 rounded-lg">
            <h3 className="font-semibold">رضايت مشتريان</h3>
            <p className="text-sm mt-1 opacity-90">
              {stats ? `سفارشات امروز: ${stats.today_orders} سفارش` : 'در حال بارگذاری...'}
            </p>
          </div>
          <div className="bg-white/10 p-4 rounded-lg">
            <h3 className="font-semibold">بهينه سازي</h3>
            <p className="text-sm mt-1 opacity-90">
              {stats ? `کاربران جدید: ${stats.new_users_this_month} نفر` : 'در حال بارگذاری...'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}