'use client';

import { useState, useEffect } from 'react';
import { useAdminApi } from '@/app/hooks/admin/useAdminApi';

export interface AdminStats {
  // Basic stats
  total_products: number;
  total_orders: number;
  total_users: number;
  today_orders: number;
  today_revenue: number;
  pending_orders: number;
  low_stock_products: number;
  new_users_this_month: number;
  
  // Charts data
  sales_data: Array<{
    date: string;
    display_date: string;
    orders: number;
    revenue: number;
  }>;
  
  order_status_distribution: {
    pending: number;
    processing: number;
    shipped: number;
    delivered: number;
    cancelled: number;
  };
  
  monthly_revenue: Array<{
    month: string;
    revenue: number;
  }>;
  
  user_registration_data: Array<{
    date: string;
    display_date: string;
    registrations: number;
  }>;
  
  // Additional metrics
  average_order_value: number;
  top_selling_products: Array<{
    product_name: string;
    total_sold: number;
  }>;
  
  recent_orders: Array<{
    id: number;
    user_name: string;
    total_amount: number;
    status: string;
    created_at: string;
  }>;
}

export interface AdminDashboardHook {
  stats: AdminStats | null;
  loading: boolean;
  error: string | null;
  refreshStats: () => void;
}

export default function useAdminDashboard(): AdminDashboardHook {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { adminApi } = useAdminApi();

  const fetchStats = async () => {
    console.log('📊 useAdminDashboard: شروع دریافت آمار', { adminApi: !!adminApi });
    
    if (!adminApi) {
      console.warn('⚠️ adminApi آماده نیست');
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      console.log('🔄 درخواست آمار dashboard...');
      const response = await adminApi.get<AdminStats>('/dashboard/stats');
      console.log('✅ آمار دریافت شد:', response.data);
      setStats(response.data);
    } catch (err: any) {
      console.error('❌ خطا در دریافت آمار پنل:', err);
      setError(err.response?.data?.message || 'خطا در دریافت آمار پنل');
    } finally {
      setLoading(false);
    }
  };

  const refreshStats = () => {
    fetchStats();
  };

  useEffect(() => {
    // فقط زمانی API call کن که adminApi آماده باشد
    if (adminApi) {
      fetchStats();
    }
  }, [adminApi]);

  return {
    stats,
    loading,
    error,
    refreshStats
  };
}