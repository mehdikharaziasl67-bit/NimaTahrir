"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function UsersAdminsRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the main admins management page
    router.replace('/admin/admins');
  }, [router]);

  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
        <p className="text-gray-600">در حال انتقال به صفحه مدیریت ادمین‌ها...</p>
      </div>
    </div>
  );
}