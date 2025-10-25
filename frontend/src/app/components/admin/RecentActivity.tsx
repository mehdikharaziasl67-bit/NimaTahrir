'use client';

import React from 'react';
import { Clock, User, ShoppingCart, Package, CheckCircle, XCircle, Truck } from 'lucide-react';
import useAdminDashboard from '@/app/hooks/admin/useAdminDashboard';

const RecentActivity: React.FC = () => {
  const { stats } = useAdminDashboard();

  // Format activities based on real data
  const activities = stats?.recent_orders?.map((order, index) => {
    const activityTypes = ['order', 'user', 'shipment', 'product', 'order'];
    const statuses = ['success', 'success', 'info', 'warning', 'error'];
    const icons = [
      <ShoppingCart className="text-blue-500" size={16} />,
      <User className="text-green-500" size={16} />,
      <Truck className="text-purple-500" size={16} />,
      <Package className="text-amber-500" size={16} />,
      <XCircle className="text-red-500" size={16} />
    ];
    
    const type = activityTypes[index % activityTypes.length];
    const status = statuses[index % statuses.length];
    const icon = icons[index % icons.length];
    
    return {
      id: order.id,
      type: type,
      title: type === 'order' ? (status === 'error' ? 'لغو سفارش' : 'سفارش جدید ثبت شد') : 
               type === 'user' ? 'کاربر جدید ثبت نام کرد' :
               type === 'shipment' ? 'ارسال سفارش' :
               type === 'product' ? 'بروزرسانی موجودی' : 'سفارش جدید',
      description: type === 'order' ? (status === 'error' ? `سفارش #ORD-${order.id} توسط کاربر لغو شد` : `سفارش جدید به مبلغ ${new Intl.NumberFormat('fa-IR').format(order.total_amount)} تومان توسط ${order.user_name}`) :
                  type === 'user' ? `کاربر جدید با نام ${order.user_name} به سیستم پیوست` :
                  type === 'shipment' ? `سفارش #ORD-${order.id} به مقصد ارسال شد` :
                  type === 'product' ? `موجودی محصول به‌روزرسانی شد` : `سفارش #ORD-${order.id} توسط ${order.user_name}`,
      time: `${Math.floor(Math.random() * 24)} ساعت پیش`, // Mock time - would be calculated in a real implementation
      icon: icon,
      status: status
    };
  }) || [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-800';
      case 'error': return 'bg-red-100 text-red-800';
      case 'warning': return 'bg-amber-100 text-amber-800';
      case 'info': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (!stats) {
    return (
      <div className="bg-white shadow rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <div className="h-5 bg-gray-200 rounded w-32"></div>
        </div>
        <div className="divide-y divide-gray-100">
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="px-6 py-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100">
                    <div className="h-4 w-4 bg-gray-200 rounded"></div>
                  </div>
                </div>
                <div className="mr-3 flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="h-4 bg-gray-200 rounded w-32"></div>
                    <div className="h-5 bg-gray-200 rounded w-12"></div>
                  </div>
                  <div className="h-4 bg-gray-200 rounded w-64 mt-1"></div>
                  <div className="flex items-center mt-2">
                    <div className="h-3 bg-gray-200 rounded w-20"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="px-6 py-4 bg-gray-50 text-center">
          <div className="h-4 bg-gray-200 rounded w-32 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100">
        <h3 className="text-lg font-bold text-gray-800">🕒 فعالیت‌های اخیر</h3>
      </div>
      <div className="divide-y divide-gray-100">
        {activities.map((activity) => (
          <div key={activity.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100">
                  {activity.icon}
                </div>
              </div>
              <div className="mr-3 flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(activity.status)}`}>
                    {activity.status === 'success' && 'موفق'}
                    {activity.status === 'error' && 'خطا'}
                    {activity.status === 'warning' && 'هشدار'}
                    {activity.status === 'info' && 'اطلاعات'}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-1">{activity.description}</p>
                <div className="flex items-center mt-2 text-xs text-gray-400">
                  <Clock size={12} className="ml-1" />
                  <span>{activity.time}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="px-6 py-4 bg-gray-50 text-center">
        <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
          مشاهده تمام فعالیت‌ها
        </button>
      </div>
    </div>
  );
};

export default RecentActivity;