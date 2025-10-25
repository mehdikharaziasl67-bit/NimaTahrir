"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";
import Navbar from "./Navbar";
import { useState, useEffect } from "react";
import InitialLoadingScreen from "./InitialLoadingScreen";
import { useInitialLoading } from "../contexts/InitialLoadingContext";

interface ConditionalLayoutProps {
  children: React.ReactNode;
}

export default function ConditionalLayout({ children }: ConditionalLayoutProps) {
  const pathname = usePathname();
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const { isInitialLoading, setIsInitialLoading } = useInitialLoading();

  // اگر در صفحات پنل مدیریت هستیم، Header و Footer نمایش داده نشود
  const isAdminRoute = pathname.startsWith('/admin');

  // مدیریت اسکرول برای مخفی/نمایان شدن نوار
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Always show navbar when category menu is open
      if (isCategoryMenuOpen) {
        setShowNavbar(true);
        setLastScrollY(currentScrollY);
        return;
      }
      
      // Show navbar when scrolling up, regardless of position
      if (currentScrollY < lastScrollY) {
        // اسکرول به بالا → نمایش بده
        setShowNavbar(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // اسکرول به پایین و بیشتر از 100px → مخفی کن
        setShowNavbar(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, isCategoryMenuOpen]);

  if (isAdminRoute) {
    return <>{children}</>;
  }

  // Show loading screen while initial data is being fetched
  if (isInitialLoading) {
    return <InitialLoadingScreen />;
  }

  // برای سایر صفحات، Header و Footer نمایش داده شود
  return (
    <>
      <div className="font-shabnam_l w-full overflow-x-hidden">
        <Header />
        {/* Navbar that hides/shows with sliding animation from beneath header */}
        <div className={`fixed top-[115px] left-0 right-0 bg-white shadow-sm transition-transform duration-300 z-40 ${showNavbar ? 'translate-y-0' : '-translate-y-full'}`}>
          
            <Navbar isMobile={false} setIsCategoryMenuOpen={setIsCategoryMenuOpen} />
          
        </div>
        <main className="w-full overflow-x-hidden pt-[79px]"> 
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
}