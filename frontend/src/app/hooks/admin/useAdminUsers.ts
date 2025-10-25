'use client';

import { useState, useEffect } from 'react';
import { useAdminApi } from '@/app/hooks/admin/useAdminApi';

export interface User {
  id: number;
  full_name?: string;
  phone_number: string;
  email?: string;
  profile_image?: string;
  address?: string;
  postal_code?: string;
  is_verified: boolean;
  role?: 'admin' | 'customer';
  created_at: string;
  updated_at: string;
}

export interface AdminUsersHook {
  users: User[];
  loading: boolean;
  error: string | null;
  refreshUsers: () => void;
  deleteUser: (id: number) => Promise<boolean>;
  updateUserRole: (id: number, role: 'admin' | 'customer') => Promise<boolean>;
  getUserDetails: (id: number) => Promise<User | null>;
  searchUsers: (query: string) => void;
}

export default function useAdminUsers(): AdminUsersHook {
  const [users, setUsers] = useState<User[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { adminApi } = useAdminApi();

  const fetchUsers = async () => {
    console.log('👥 useAdminUsers: شروع دریافت کاربران', { adminApi: !!adminApi });
    
    if (!adminApi) {
      console.warn('⚠️ adminApi آماده نیست');
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      console.log('🔄 درخواست لیست کاربران...');
      const response = await adminApi.get<User[]>('/users');
      setUsers(response.data);
      setAllUsers(response.data);
      console.log('✅ کاربران دریافت شد:', response.data.length);
    } catch (err: any) {
      console.error('❌ خطا در دریافت کاربران:', err);
      setError(err.response?.data?.message || 'خطا در دریافت کاربران');
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id: number): Promise<boolean> => {
    if (!adminApi) {
      console.warn('⚠️ adminApi برای حذف کاربر آماده نیست');
      return false;
    }
    
    try {
      console.log('🗑️ حذف کاربر:', id);
      await adminApi.delete<{ message: string }>(`/users/${id}`);
      setUsers(prev => prev.filter(user => user.id !== id));
      setAllUsers(prev => prev.filter(user => user.id !== id));
      console.log('✅ کاربر با موفقیت حذف شد');
      return true;
    } catch (err: any) {
      console.error('❌ خطا در حذف کاربر:', err);
      setError(err.response?.data?.message || 'خطا در حذف کاربر');
      return false;
    }
  };

  const updateUserRole = async (id: number, role: 'admin' | 'customer'): Promise<boolean> => {
    if (!adminApi) {
      console.warn('⚠️ adminApi برای بروزرسانی نقش کاربر آماده نیست');
      return false;
    }
    
    try {
      console.log('✏️ بروزرسانی نقش کاربر:', id, 'به', role);
      await adminApi.put<{ message: string; user: User }>(`/users/${id}/role`, { role });
      const updateUserRole = (usersList: User[]) => 
        usersList.map(user => user.id === id ? { ...user, role } : user);
      
      setUsers(updateUserRole);
      setAllUsers(updateUserRole);
      console.log('✅ نقش کاربر با موفقیت بروزرسانی شد');
      return true;
    } catch (err: any) {
      console.error('❌ خطا در بروزرسانی نقش کاربر:', err);
      setError(err.response?.data?.message || 'خطا در بروزرسانی نقش کاربر');
      return false;
    }
  };

  const getUserDetails = async (id: number): Promise<User | null> => {
    if (!adminApi) {
      console.warn('⚠️ adminApi برای دریافت جزئیات کاربر آماده نیست');
      return null;
    }
    
    try {
      console.log('🔍 دریافت جزئیات کاربر:', id);
      const response = await adminApi.get<User>(`/users/${id}`);
      console.log('✅ جزئیات کاربر دریافت شد');
      return response.data;
    } catch (err: any) {
      console.error('❌ خطا در دریافت جزئیات کاربر:', err);
      setError(err.response?.data?.message || 'خطا در دریافت جزئیات کاربر');
      return null;
    }
  };

  const searchUsers = (query: string) => {
    if (!query.trim()) {
      setUsers(allUsers);
      return;
    }

    const filteredUsers = allUsers.filter(user => 
      user.full_name?.toLowerCase().includes(query.toLowerCase()) ||
      user.phone_number.includes(query) ||
      user.email?.toLowerCase().includes(query.toLowerCase())
    );
    setUsers(filteredUsers);
  };

  const refreshUsers = () => {
    fetchUsers();
  };

  useEffect(() => {
    // فقط زمانی API call کن که adminApi آماده باشد
    if (adminApi) {
      fetchUsers();
    }
  }, [adminApi]);

  return {
    users,
    loading,
    error,
    refreshUsers,
    deleteUser,
    updateUserRole,
    getUserDetails,
    searchUsers
  };
}