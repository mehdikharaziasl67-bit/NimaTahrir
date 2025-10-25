// AuthWrapper.tsx
"use client";
import { AuthProvider } from "@/app/components/Context/AuthContext";

const AuthWrapper = ({ children }: { children: React.ReactNode }) => {
  return <AuthProvider>{children}</AuthProvider>;
};

export default AuthWrapper;
