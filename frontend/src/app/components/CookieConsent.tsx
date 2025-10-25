'use client';

import { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';

export default function CookieConsent() {
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    // Check if user has already consented
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      // Show consent banner after a short delay
      const timer = setTimeout(() => {
        setShowConsent(true);
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'true');
    setShowConsent(false);
    
    // Load analytics or other tracking scripts here
    // Example:
    // if (typeof window !== 'undefined') {
    //   // Load Google Analytics or other tracking scripts
    // }
  };

  const rejectCookies = () => {
    localStorage.setItem('cookieConsent', 'false');
    setShowConsent(false);
  };

  if (!showConsent) return null;

  return (
    <div className="fixed bottom-4 right-4 left-4 md:left-auto md:w-96 bg-white rounded-2xl shadow-xl p-6 border border-gray-200 z-50">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center">
          <Cookie className="w-6 h-6 text-amber-600 ml-2" />
          <h3 className="text-lg font-bold text-gray-900">کوکی‌ها</h3>
        </div>
        <button 
          onClick={rejectCookies}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      
      <p className="text-gray-600 text-sm mb-4">
        ما از کوکی‌ها برای بهبود تجربه شما در سایت استفاده می‌کنیم. 
        با استفاده از سایت ما، با استفاده از کوکی‌ها موافقت می‌کنید.
      </p>
      
      <div className="flex gap-3">
        <button
          onClick={acceptCookies}
          className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-2 px-4 rounded-lg font-medium text-sm transition-all duration-300"
        >
          پذیرفتن
        </button>
        <button
          onClick={rejectCookies}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg font-medium text-sm transition-colors"
        >
          رد کردن
        </button>
      </div>
      
      <div className="mt-3 text-center">
        <a href="/privacy-policy" className="text-indigo-600 hover:text-indigo-800 text-xs">
          سیاست حفظ حریم خصوصی
        </a>
      </div>
    </div>
  );
}