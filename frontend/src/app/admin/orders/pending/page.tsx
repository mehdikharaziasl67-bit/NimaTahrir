"use client";

import React from 'react';
import { useState } from 'react';
import { 
  Clock, 
  User, 
  MapPin, 
  Package, 
  CheckCircle, 
  AlertCircle, 
  Eye, 
  Filter, 
  Search,
  Calendar,
  Tag,
  CreditCard,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import useAdminOrders from '@/app/hooks/admin/useAdminOrders';
import type { Order } from '@/app/hooks/admin/useAdminOrders';

export default function PendingOrdersPage() {
  const { orders, loading, error, updateOrderStatus, refreshOrders } = useAdminOrders();
  const [searchTerm, setSearchTerm] = useState('');
  const [timeFilter, setTimeFilter] = useState<string>('all');
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null);

  // Filter orders to show only pending orders
  const pendingOrders = orders.filter(order => order.status === 'pending');

  // Apply additional filters
  const filteredOrders = pendingOrders.filter(order => {
    const matchesSearch = 
      order.id.toString().includes(searchTerm) ||
      order.user_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.user_phone?.includes(searchTerm);
      
    // Time filter logic
    const orderDate = new Date(order.created_at);
    const now = new Date();
    const diffHours = Math.abs(now.getTime() - orderDate.getTime()) / 36e5;
    
    let matchesTime = true;
    if (timeFilter === 'today') {
      matchesTime = orderDate.toDateString() === now.toDateString();
    } else if (timeFilter === 'yesterday') {
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      matchesTime = orderDate.toDateString() === yesterday.toDateString();
    } else if (timeFilter === 'week') {
      const weekAgo = new Date(now);
      weekAgo.setDate(weekAgo.getDate() - 7);
      matchesTime = orderDate >= weekAgo;
    } else if (timeFilter === 'hour') {
      matchesTime = diffHours <= 1;
    }
    
    return matchesSearch && matchesTime;
  });

  const handleStatusUpdate = async (orderId: number, newStatus: Order['status']) => {
    const success = await updateOrderStatus(orderId, newStatus);
    if (success) {
      refreshOrders();
    }
  };

  const toggleOrderExpansion = (orderId: number) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - date.getTime()) / 60000);
    
    if (diffMinutes < 60) {
      return `${diffMinutes} دقیقه پیش`;
    }
    
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) {
      return `${diffHours} ساعت پیش`;
    }
    
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} روز پیش`;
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
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-center gap-2 text-red-800 mb-2">
          <AlertCircle size={20} />
          <h3 className="font-medium">خطا در بارگذاری سفارشات</h3>
        </div>
        <p className="text-red-600 mb-4">{error}</p>
        <button 
          onClick={refreshOrders}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Clock className="text-amber-500" size={28} />
            سفارشات در انتظار
          </h1>
          <p className="text-gray-600 mt-1">
            مدیریت سفارشاتی که هنوز پردازش نشده‌اند
          </p>
        </div>
        
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="text-amber-600" size={20} />
            <span className="text-amber-800 font-medium">
              {pendingOrders.length} سفارش در انتظار پردازش
            </span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">امروز</p>
              <p className="text-2xl font-bold text-amber-600">
                {pendingOrders.filter(o => new Date(o.created_at).toDateString() === new Date().toDateString()).length}
              </p>
            </div>
            <Calendar className="text-amber-500" size={24} />
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">۱ ساعت گذشته</p>
              <p className="text-2xl font-bold text-blue-600">
                {pendingOrders.filter(o => {
                  const diffHours = Math.abs(new Date().getTime() - new Date(o.created_at).getTime()) / 36e5;
                  return diffHours <= 1;
                }).length}
              </p>
            </div>
            <Clock className="text-blue-500" size={24} />
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">دریافت شده</p>
              <p className="text-2xl font-bold text-green-600">
                {pendingOrders.filter(o => o.payment_status === 'paid').length}
              </p>
            </div>
            <CreditCard className="text-green-500" size={24} />
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">در انتظار پرداخت</p>
              <p className="text-2xl font-bold text-red-600">
                {pendingOrders.filter(o => o.payment_status === 'pending').length}
              </p>
            </div>
            <Tag className="text-red-500" size={24} />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute right-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="جستجو بر اساس شماره سفارش، نام یا شماره تماس..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute right-3 top-3 text-gray-400" size={20} />
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="all">همه زمان‌ها</option>
              <option value="hour">۱ ساعت گذشته</option>
              <option value="today">امروز</option>
              <option value="yesterday">دیروز</option>
              <option value="week">۷ روز گذشته</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={refreshOrders}
              className="flex-1 bg-amber-100 text-amber-700 px-4 py-2 rounded-lg hover:bg-amber-200 transition-colors"
            >
              بروزرسانی
            </button>
          </div>
        </div>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <Clock className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-4 text-lg font-medium text-gray-900">سفارش در انتظاری یافت نشد</h3>
          <p className="mt-1 text-gray-500">
            {searchTerm || timeFilter !== 'all' 
              ? 'هیچ سفارش در انتظاری با این فیلترها یافت نشد' 
              : 'در حال حاضر سفارش در انتظاری وجود ندارد'}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">سفارش</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">مشتری</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">زمان</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">مبلغ</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-550 uppercase tracking-wider">پرداخت</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredOrders.map((order) => (
                  <React.Fragment key={order.id}>
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-amber-100 rounded-lg flex items-center justify-center">
                            <Package className="h-6 w-6 text-amber-600" />
                          </div>
                          <div className="mr-4">
                            <div className="text-sm font-medium text-gray-900">#{order.id}</div>
                            <div className="text-sm text-gray-500">{order.items.length} آیتم</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center">
                            <User className="h-5 w-5 text-gray-600" />
                          </div>
                          <div className="mr-4">
                            <div className="text-sm font-medium text-gray-900">
                              {order.user_name || 'نام نامشخص'}
                            </div>
                            <div className="text-sm text-gray-500 flex items-center gap-1">
                              <MapPin size={14} />
                              {order.user_phone || 'شماره نامشخص'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{formatDate(order.created_at)}</div>
                        <div className="text-sm text-gray-500">{getTimeAgo(order.created_at)}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">{formatPrice(order.total_amount)}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          order.payment_status === 'paid' 
                            ? 'bg-green-100 text-green-800' 
                            : order.payment_status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {order.payment_status === 'paid' ? 'پرداخت شده' : 
                           order.payment_status === 'pending' ? 'در انتظار پرداخت' : 'ناموفق'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleOrderExpansion(order.id)}
                            className="text-amber-600 hover:text-amber-900"
                            title="مشاهده جزئیات"
                          >
                            {expandedOrder === order.id ? <ChevronUp size={18} /> : <Eye size={18} />}
                          </button>
                          <select
                            value={order.status}
                            onChange={(e) => handleStatusUpdate(order.id, e.target.value as Order['status'])}
                            className="text-xs rounded-lg px-2 py-1 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-amber-500"
                          >
                            <option value="pending">در انتظار</option>
                            <option value="processing">در حال پردازش</option>
                            <option value="shipped">ارسال شده</option>
                            <option value="delivered">تحویل داده شده</option>
                            <option value="cancelled">لغو شده</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                    {expandedOrder === order.id && (
                      <tr>
                        <td colSpan={6} className="px-6 py-4 bg-gray-50">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-medium text-gray-900 mb-2">جزئیات سفارش</h4>
                              <div className="space-y-2">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">شماره سفارش:</span>
                                  <span className="font-medium">#{order.id}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">تاریخ:</span>
                                  <span>{formatDate(order.created_at)}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">وضعیت:</span>
                                  <span className="font-medium">
                                    {order.status === 'pending' ? 'در انتظار' :
                                     order.status === 'processing' ? 'در حال پردازش' :
                                     order.status === 'shipped' ? 'ارسال شده' :
                                     order.status === 'delivered' ? 'تحویل داده شده' : 'لغو شده'}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">پرداخت:</span>
                                  <span className={
                                    order.payment_status === 'paid' ? 'text-green-600' :
                                    order.payment_status === 'pending' ? 'text-yellow-600' : 'text-red-600'
                                  }>
                                    {order.payment_status === 'paid' ? 'پرداخت شده' :
                                     order.payment_status === 'pending' ? 'در انتظار پرداخت' : 'ناموفق'}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900 mb-2">آیتم‌های سفارش</h4>
                              <div className="space-y-2 max-h-40 overflow-y-auto">
                                {order.items.map((item, index) => (
                                  <div key={index} className="flex justify-between items-center border-b border-gray-200 pb-2">
                                    <div>
                                      <div className="font-medium">{item.product_name}</div>
                                      <div className="text-sm text-gray-600">تعداد: {item.quantity}</div>
                                    </div>
                                    <div className="font-medium">{formatPrice(item.price * item.quantity)}</div>
                                  </div>
                                ))}
                              </div>
                              <div className="mt-2 pt-2 border-t border-gray-200 flex justify-between font-medium">
                                <span>مجموع:</span>
                                <span>{formatPrice(order.total_amount)}</span>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}