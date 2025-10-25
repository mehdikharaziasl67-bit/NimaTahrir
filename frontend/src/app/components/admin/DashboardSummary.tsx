'use client';

import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import useAdminDashboard from '@/app/hooks/admin/useAdminDashboard';

const DashboardSummary: React.FC = () => {
  const { stats } = useAdminDashboard();

  // Calculate percentage changes (mock data for now, would be calculated from historical data in a real implementation)
  const orderGrowth = 12.5;
  const revenueGrowth = 8.3;
  const userGrowth = 5.7;
  const conversionRate = 3.8;

  // Format data for summary
  const summaryData = stats ? [
    {
      title: "درآمد کل این ماه",
      value: `${new Intl.NumberFormat('fa-IR').format(stats.today_revenue)} تومان`,
      change: revenueGrowth,
      icon: <TrendingUp className="text-indigo-500" size={24} />,
      description: "نسبت به ماه گذشته"
    },
    {
      title: "سفارشات امروز",
      value: new Intl.NumberFormat('fa-IR').format(stats.today_orders),
      change: orderGrowth,
      icon: <TrendingUp className="text-green-500" size={24} />,
      description: "نسبت به دیروز"
    },
    {
      title: "کاربران جدید",
      value: new Intl.NumberFormat('fa-IR').format(stats.new_users_this_month),
      change: userGrowth,
      icon: <TrendingUp className="text-amber-500" size={24} />,
      description: "نسبت به ماه گذشته"
    },
    {
      title: "نرخ تبدیل",
      value: `${conversionRate}%`,
      change: 5.2,
      icon: <TrendingUp className="text-purple-500" size={24} />,
      description: "نسبت به ماه گذشته"
    }
  ] : [];

  if (!stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="bg-gradient-to-br from-white to-gray-50 border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                <div className="h-6 bg-gray-200 rounded w-16"></div>
              </div>
              <div className="p-2 bg-gray-100 rounded-lg">
                <div className="h-6 w-6 bg-gray-200 rounded"></div>
              </div>
            </div>
            <div className="flex items-center mt-3">
              <div className="h-4 bg-gray-200 rounded w-16"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {summaryData.map((item, index) => (
        <div key={index} className="bg-gradient-to-br from-white to-gray-50 border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-600 text-sm">{item.title}</p>
              <p className="text-xl font-bold mt-1">{item.value}</p>
            </div>
            <div className="p-2 bg-gray-100 rounded-lg">
              {item.icon}
            </div>
          </div>
          <div className={`flex items-center mt-3 text-sm ${item.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {item.change >= 0 ? (
              <TrendingUp size={16} className="ml-1" />
            ) : (
              <TrendingDown size={16} className="ml-1" />
            )}
            <span>{Math.abs(item.change)}%</span>
            <span className="text-gray-500 mr-1">{item.description}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardSummary;