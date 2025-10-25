"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

interface ConditionalLayoutProps {
  children: React.ReactNode;
}

export default function ConditionalLayout({ children }: ConditionalLayoutProps) {
  const pathname = usePathname();
  
  // اگر در صفحات پنل مدیریت هستیم، Header و Footer نمایش داده نشود
  const isAdminRoute = pathname.startsWith('/admin');

  if (isAdminRoute) {
    return <>{children}</>;
  }

  // برای سایر صفحات، Footer نمایش داده شود
  return (
    <>
      <main className="font-shabnam_l h-3/4 mb-96">
        {children}
      </main>
      <Footer />
    </>
  );
}