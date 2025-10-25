/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars, react-hooks/exhaustive-deps, react/no-unescaped-entities */
"use client";

import React from 'react';
import useAdminDashboard from '@/app/hooks/admin/useAdminDashboard';
import SalesChart from '@/app/components/admin/SalesChart';

export default function DashboardPage() {
  const { stats, loading, error, refreshStats } = useAdminDashboard();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">📊 داشبورد مدیریت</h1>
          <p className="text-sm text-gray-500 mt-1">آمار و گزارشات واقعی استخراج‌شده از دیتابیس</p>
        </div>
        <div>
          <button
            onClick={refreshStats}
            className="bg-gray-100 text-gray-700 px-3 py-2 rounded hover:bg-gray-200"
          >بازنشانی آمار</button>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center h-40">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {!loading && stats && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-lg font-semibold text-gray-600">تعداد محصولات</h2>
              <p className="text-2xl font-bold text-purple-600">{stats.total_products}</p>
            </div>
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-lg font-semibold text-gray-600">سفارشات</h2>
              <p className="text-2xl font-bold text-green-600">{stats.total_orders}</p>
            </div>
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-lg font-semibold text-gray-600">کاربران</h2>
              <p className="text-2xl font-bold text-blue-600">{stats.total_users}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-lg font-semibold text-gray-700 mb-4">📈 نمودار سفارشات (آخرین روزها)</h2>
              <div className="h-96">
                <SalesChart />
              </div>
            </div>

            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-lg font-semibold text-gray-700 mb-4">آمار کلی</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">سفارشات امروز</span>
                  <span className="font-semibold">{stats.today_orders}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">درآمد امروز</span>
                  <span className="font-semibold">{new Intl.NumberFormat('fa-IR').format(Math.round(stats.today_revenue))} تومان</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">سفارشات در انتظار</span>
                  <span className="font-semibold">{stats.pending_orders}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">میانگین مبلغ سفارش</span>
                  <span className="font-semibold">{new Intl.NumberFormat('fa-IR').format(Math.round(stats.average_order_value))} تومان</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">سفارشات اخیر</h2>
            <div className="overflow-auto">
              <table className="w-full text-right">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-xs font-medium text-gray-500">شناسه</th>
                    <th className="px-6 py-3 text-xs font-medium text-gray-500">مشتری</th>
                    <th className="px-6 py-3 text-xs font-medium text-gray-500">مبلغ</th>
                    <th className="px-6 py-3 text-xs font-medium text-gray-500">وضیعت</th>
                    <th className="px-6 py-3 text-xs font-medium text-gray-500">تاریخ</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {stats.recent_orders.map((o: any) => (
                    <tr key={o.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">#{o.id}</td>
                      <td className="px-6 py-4">{o.user_name}</td>
                      <td className="px-6 py-4">{new Intl.NumberFormat('fa-IR').format(Math.round(o.total_amount))} تومان</td>
                      <td className="px-6 py-4">{o.status}</td>
                      <td className="px-6 py-4">{o.created_at}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
