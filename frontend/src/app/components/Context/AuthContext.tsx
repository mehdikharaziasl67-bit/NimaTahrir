'use client';

import React, { createContext, useContext, useState } from 'react';
import { PropUser } from '@/app/Params';

// نوع داده برای Auth
export interface Auth {
  user?: PropUser;  // آبجکت کاربر
  accessToken?: string;
}

// نوع داده برای Context
interface AuthContextType {
  auth: Auth;
  token: string | null;
  phone: string | null;

  login: (userData: PropUser, token: string) => void;
  logout: () => void;

  setToken: React.Dispatch<React.SetStateAction<string | null>>;
  setPhone: React.Dispatch<React.SetStateAction<string | null>>;
}

// ایجاد Context
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [auth, setAuth] = useState<Auth>({});
  const [phone, setPhone] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // login
  const login = (userData: PropUser, newToken: string) => {
    setAuth({ user: userData, accessToken: newToken }); // ✅ اصلاح شد
    setPhone(userData.phone);
    setToken(newToken);
  };

  // logout
  const logout = () => {
    setAuth({});
    setPhone(null);
    setToken(null);
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  };

  return (
    <AuthContext.Provider value={{ auth, token, phone, login, logout, setPhone, setToken }}>
      {children}
    </AuthContext.Provider>
  );
};

// هوک سفارشی برای استفاده از Context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('⚠️ useAuth باید داخل AuthProvider استفاده شود.');
  }
  return context;
};

export default AuthContext;
