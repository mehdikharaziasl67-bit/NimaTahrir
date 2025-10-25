'use client';
import { PropUser } from "@/app/Params";
import { createContext, useState, useCallback, ReactNode } from "react";

export interface Auth {
  user?: PropUser;
  accessToken?: string;
}

export interface AuthContextType {
    auth: Auth; // به صورت پیش‌فرض حاوی وضعیت
    phone: string | null;
    login: (userData: PropUser, token: string) => void;
    logout: () => void;
    setAuth: React.Dispatch<React.SetStateAction<Auth>>;
    setPhone: React.Dispatch<React.SetStateAction<string | null>>;
    setToken: (token: string | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [auth, setAuth] = useState<Auth>({});
  const [phone, setPhone] = useState<string | null>("123456789");

  const login = useCallback((userData: PropUser, newToken: string) => {
    setAuth({ user: userData, accessToken: newToken });
    setPhone(userData.phone);
  }, []);

  const logout = useCallback(() => {
    setAuth({}); // وضعیت احراز هویت را پاک می‌کنیم
    setPhone(null);
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  }, []);

  const setToken = useCallback((token: string | null) => {
    setAuth(prev => ({ ...prev, accessToken: token || undefined }));
  }, []);

  return (
    <AuthContext.Provider value={{ auth, phone, setAuth, setPhone, logout, login, setToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;