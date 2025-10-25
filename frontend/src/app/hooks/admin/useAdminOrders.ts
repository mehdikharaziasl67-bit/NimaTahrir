'use client';

import { useState, useEffect } from 'react';
import { useAdminApi } from '@/app/hooks/admin/useAdminApi';

export interface Order {
  id: number;
  user_id: number;
  user_name?: string;
  user_phone?: string;
  total_amount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  payment_status: 'pending' | 'paid' | 'failed';
  shipping_address?: string;
  items: OrderItem[];
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  quantity: number;
  price: number;
}

export interface AdminOrdersHook {
  orders: Order[];
  loading: boolean;
  error: string | null;
  refreshOrders: () => void;
  deleteOrder: (id: number) => Promise<boolean>;
  updateOrderStatus: (id: number, status: Order['status']) => Promise<boolean>;
  getOrderDetails: (id: number) => Promise<Order | null>;
}

export default function useAdminOrders(): AdminOrdersHook {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { adminApi } = useAdminApi();

  const fetchOrders = async () => {
    console.log('📦 useAdminOrders: شروع دریافت سفارشات', { adminApi: !!adminApi });
    
    if (!adminApi) {
      console.warn('⚠️ adminApi آماده نیست');
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      console.log('🔄 درخواست لیست سفارشات...');
      // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
      const response = await adminApi.get<Order[]>('/orders');
      setOrders(response.data);
      console.log('✅ سفارشات دریافت شد:', response.data.length);
    } catch (err: any) {
      console.error('❌ خطا در دریافت سفارشات:', err);
      setError(err.response?.data?.message || 'خطا در دریافت سفارشات');
    } finally {
      setLoading(false);
    }
  };

  const deleteOrder = async (id: number): Promise<boolean> => {
    if (!adminApi) {
      console.warn('⚠️ adminApi برای حذف سفارش آماده نیست');
      return false;
    }
    
    try {
      console.log('🗑️ حذف سفارش:', id);
      // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
      await adminApi.delete<{ message: string }>(`/orders/${id}`);
      setOrders(prev => prev.filter(order => order.id !== id));
      console.log('✅ سفارش با موفقیت حذف شد');
      return true;
    } catch (err: any) {
      console.error('❌ خطا در حذف سفارش:', err);
      setError(err.response?.data?.message || 'خطا در حذف سفارش');
      return false;
    }
  };

  const updateOrderStatus = async (id: number, status: Order['status']): Promise<boolean> => {
    if (!adminApi) {
      console.warn('⚠️ adminApi برای بروزرسانی وضعیت سفارش آماده نیست');
      return false;
    }
    
    try {
      console.log('✏️ بروزرسانی وضعیت سفارش:', id, 'به', status);
      // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
      const response = await adminApi.put<{ message: string; order: Order }>(`/orders/${id}/status`, { status });
      setOrders(prev => prev.map(order => 
        order.id === id ? { ...order, status } : order
      ));
      console.log('✅ وضعیت سفارش با موفقیت بروزرسانی شد');
      return true;
    } catch (err: any) {
      console.error('❌ خطا در بروزرسانی وضعیت سفارش:', err);
      setError(err.response?.data?.message || 'خطا در بروزرسانی وضعیت سفارش');
      return false;
    }
  };

  const getOrderDetails = async (id: number): Promise<Order | null> => {
    if (!adminApi) {
      console.warn('⚠️ adminApi برای دریافت جزئیات سفارش آماده نیست');
      return null;
    }
    
    try {
      console.log('🔍 دریافت جزئیات سفارش:', id);
      // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
      const response = await adminApi.get<Order>(`/orders/${id}`);
      console.log('✅ جزئیات سفارش دریافت شد');
      return response.data;
    } catch (err: any) {
      console.error('❌ خطا در دریافت جزئیات سفارش:', err);
      setError(err.response?.data?.message || 'خطا در دریافت جزئیات سفارش');
      return null;
    }
  };

  const refreshOrders = () => {
    fetchOrders();
  };

  useEffect(() => {
    // فقط زمانی API call کن که adminApi آماده باشد
    if (adminApi) {
      fetchOrders();
    }
  }, [adminApi]);

  return {
    orders,
    loading,
    error,
    refreshOrders,
    deleteOrder,
    updateOrderStatus,
    getOrderDetails
  };
}