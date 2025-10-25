"use client";

import { useState, useEffect } from 'react';

interface QuickStats {
  new_orders: number;
  new_messages: number;
  pending_tasks: number;
}

export default function HeaderQuickStats() {
  const [stats, setStats] = useState<QuickStats>({ 
    new_orders: 12, 
    new_messages: 5, 
    pending_tasks: 8 
  });

  useEffect(() => {
    // شبیه‌سازی به‌روزرسانی آمار
    const interval = setInterval(() => {
      setStats({
        new_orders: Math.floor(Math.random() * 20) + 1,
        new_messages: Math.floor(Math.random() * 10) + 1,
        pending_tasks: Math.floor(Math.random() * 15) + 1
      });
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden lg:flex items-center gap-4 mr-6">
      <div className="text-center group cursor-pointer">
        <div className="text-xl font-bold text-purple-600 group-hover:scale-110 transition-transform">
          {stats.new_orders}
        </div>
        <div className="text-xs text-gray-500">سفارش جدید</div>
      </div>
      <div className="w-px h-8 bg-gray-300"></div>
      <div className="text-center group cursor-pointer">
        <div className="text-xl font-bold text-green-600 group-hover:scale-110 transition-transform">
          {stats.new_messages}
        </div>
        <div className="text-xs text-gray-500">پیام</div>
      </div>
      <div className="w-px h-8 bg-gray-300"></div>
      <div className="text-center group cursor-pointer">
        <div className="text-xl font-bold text-orange-600 group-hover:scale-110 transition-transform">
          {stats.pending_tasks}
        </div>
        <div className="text-xs text-gray-500">کار باقی‌مانده</div>
      </div>
    </div>
  );
}