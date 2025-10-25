/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars, react-hooks/exhaustive-deps, react/no-unescaped-entities */
"use client";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* عنوان صفحه */}
      <h1 className="text-2xl font-bold text-gray-800">📊 داشبورد مدیریت</h1>

      {/* کارت‌های آمار */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-600">تعداد محصولات</h2>
          <p className="text-2xl font-bold text-purple-600">128</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-600">سفارشات امروز</h2>
          <p className="text-2xl font-bold text-green-600">32</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-600">کاربران فعال</h2>
          <p className="text-2xl font-bold text-blue-600">456</p>
        </div>
      </div>

      {/* جدول سفارشات اخیر */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">🛒 سفارشات اخیر</h2>
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="border-b">
              <th className="py-2 px-4">شناسه</th>
              <th className="py-2 px-4">مشتری</th>
              <th className="py-2 px-4">مبلغ</th>
              <th className="py-2 px-4">وضعیت</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="py-2 px-4">#1001</td>
              <td className="py-2 px-4">علی رضایی</td>
              <td className="py-2 px-4 text-green-600">450,000 تومان</td>
              <td className="py-2 px-4">پرداخت‌شده</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-4">#1002</td>
              <td className="py-2 px-4">زهرا کریمی</td>
              <td className="py-2 px-4 text-green-600">210,000 تومان</td>
              <td className="py-2 px-4">در حال پردازش</td>
            </tr>
            <tr>
              <td className="py-2 px-4">#1003</td>
              <td className="py-2 px-4">مهدی موسوی</td>
              <td className="py-2 px-4 text-green-600">890,000 تومان</td>
              <td className="py-2 px-4">ارسال‌شده</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
