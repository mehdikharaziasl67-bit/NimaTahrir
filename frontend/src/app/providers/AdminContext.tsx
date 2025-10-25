"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Admin } from '@/app/models/Admin';

interface AdminContextType {
  token: string | null;
  admin: Admin | null;
  isAuthenticated: boolean;
  setAuthData: (token: string, admin: Admin) => void;
  clearAuth: () => void;
  updateAdmin: (admin: Admin) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

interface AdminProviderProps {
  children: ReactNode;
}

export function AdminProvider({ children }: AdminProviderProps) {
  const [token, setToken] = useState<string | null>(null);
  const [admin, setAdmin] = useState<Admin | null>(null);

  // تنظیم داده‌های احراز هویت
  const setAuthData = (newToken: string, adminData: Admin) => {
    setToken(newToken);
    setAdmin(adminData);
  };

  // پاک کردن داده‌های احراز هویت
  const clearAuth = () => {
    setToken(null);
    setAdmin(null);
  };

  // به‌روزرسانی اطلاعات ادمین
  const updateAdmin = (updatedAdmin: Admin) => {
    setAdmin(updatedAdmin);
  };

  // محاسبه وضعیت احراز هویت
  const isAuthenticated = !!token && !!admin;

  const value: AdminContextType = {
    token,
    admin,
    isAuthenticated,
    setAuthData,
    clearAuth,
    updateAdmin,
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
}

// Hook برای استفاده از AdminContext
export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}

// Hook برای بررسی مجوزهای ادمین
export function useAdminPermissions() {
  const { admin } = useAdmin();
  
  const hasPermission = (permission: string): boolean => {
    if (!admin) return false;
    
    // سوپر ادمین همه مجوزها را دارد
    if (admin.is_super_admin) return true;
    
    // بررسی مجوز خاص
    return admin.permissions.includes(permission);
  };

  const isSuperAdmin = (): boolean => {
    return admin?.is_super_admin || false;
  };

  return {
    hasPermission,
    isSuperAdmin,
    permissions: admin?.permissions || [],
  };
}