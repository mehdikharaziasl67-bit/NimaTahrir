'use client';

import React from 'react';
import { TrendingUp, TrendingDown, Target, Award, Zap, Clock, ShoppingCart } from 'lucide-react';
import useAdminDashboard from '@/app/hooks/admin/useAdminDashboard';

const PerformanceIndicators: React.FC = () => {
  const { stats } = useAdminDashboard();

  // Mock targets - in a real implementation, these would come from settings or be configurable
  const targets = {
    monthlySalesTarget: 500000000, // 500 million Tomans
    orderTarget: 1000,
    customerSatisfactionTarget: 5,
    responseTimeTarget: 1 // hour
  };

  const calculatePercentage = (current: number, target: number) => {
    return Math.min(100, Math.round((current / target) * 100));
  };

  // Format data based on real stats
  const indicators = stats ? [
    {
      title: "هدف فروش ماهانه",
      current: stats.today_revenue * 30, // Estimating monthly from daily revenue
      target: targets.monthlySalesTarget,
      unit: "تومان",
      icon: <Target className="text-blue-500" size={20} />,
      color: "bg-blue-500"
    },
    {
      title: "هدف سفارشات",
      current: stats.today_orders * 30, // Estimating monthly from daily orders
      target: targets.orderTarget,
      unit: "سفارش",
      icon: <ShoppingCart className="text-green-500" size={20} />,
      color: "bg-green-500"
    },
    {
      title: "رضایت مشتریان",
      current: 4.7, // Mock value - would come from reviews in a real implementation
      target: targets.customerSatisfactionTarget,
      unit: "از 5",
      icon: <Award className="text-amber-500" size={20} />,
      color: "bg-amber-500"
    },
    {
      title: "زمان پاسخگویی",
      current: 2.4, // Mock value - would come from system metrics in a real implementation
      target: targets.responseTimeTarget,
      unit: "ساعت",
      icon: <Zap className="text-purple-500" size={20} />,
      color: "bg-purple-500"
    }
  ] : [];

  if (!stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="bg-white shadow rounded-xl p-6">
            <div className="flex justify-between items-start">
              <div>
                <div className="h-5 bg-gray-200 rounded w-32 mb-2"></div>
                <div className="h-6 bg-gray-200 rounded w-24"></div>
              </div>
              <div className="p-3 bg-gray-100 rounded-full">
                <div className="h-5 w-5 bg-gray-200 rounded"></div>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-1">
                <div className="h-4 bg-gray-200 rounded w-16"></div>
                <div className="h-4 bg-gray-200 rounded w-8"></div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-gray-300 h-2 rounded-full w-1/2"></div>
              </div>
            </div>
            <div className="mt-3 flex justify-between text-sm">
              <div className="h-4 bg-gray-200 rounded w-24"></div>
              <div className="h-4 bg-gray-200 rounded w-20"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {indicators.map((indicator, index) => (
        <div key={index} className="bg-white shadow rounded-xl p-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-bold text-gray-800">{indicator.title}</h3>
              <p className="text-2xl font-bold mt-2">
                {indicator.unit === "تومان" 
                  ? `${new Intl.NumberFormat('fa-IR').format(indicator.current)} ${indicator.unit}`
                  : `${indicator.current} ${indicator.unit}`}
              </p>
            </div>
            <div className="p-3 bg-gray-100 rounded-full">
              {indicator.icon}
            </div>
          </div>
          
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">پیشرفت</span>
              <span className="font-medium">{calculatePercentage(indicator.current, indicator.target)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`${indicator.color} h-2 rounded-full`} 
                style={{ width: `${calculatePercentage(indicator.current, indicator.target)}%` }}
              ></div>
            </div>
          </div>
          
          <div className="mt-3 flex justify-between text-sm">
            <span className="text-gray-500">هدف: {indicator.unit === "تومان" 
              ? `${new Intl.NumberFormat('fa-IR').format(indicator.target)} ${indicator.unit}`
              : `${indicator.target} ${indicator.unit}`}</span>
            <span className="text-gray-500">
              {indicator.current >= indicator.target ? (
                <span className="text-green-600 flex items-center">
                  <TrendingUp size={14} className="ml-1" />
                  هدف محقق شد
                </span>
              ) : (
                <span className="text-amber-600 flex items-center">
                  <Clock size={14} className="ml-1" />
                  {indicator.unit === "تومان" || indicator.unit === "ساعت"
                    ? `${new Intl.NumberFormat('fa-IR').format(indicator.target - indicator.current)} ${indicator.unit} باقی مانده`
                    : `${indicator.target - indicator.current} ${indicator.unit} باقی مانده`}
                </span>
              )}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PerformanceIndicators;