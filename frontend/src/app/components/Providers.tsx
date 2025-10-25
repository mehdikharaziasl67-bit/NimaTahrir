'use client';

import { ReactNode } from 'react';
import { AuthProvider } from '@/app/components/Context/AuthProvider';
import { AdminProvider } from '@/app/providers/AdminContext';
import { Toaster } from 'react-hot-toast';

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <AuthProvider>
      <AdminProvider>
        {children}
        <Toaster position="top-center" reverseOrder={false} />
      </AdminProvider>
    </AuthProvider>
  );
}
