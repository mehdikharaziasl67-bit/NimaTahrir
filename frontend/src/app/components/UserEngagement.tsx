'use client';

import { useState, useEffect } from 'react';
import { Heart, Bell, Gift, Star } from 'lucide-react';

interface UserEngagementProps {
  userId?: string;
}

export default function UserEngagement({ userId }: UserEngagementProps) {
  const [showEngagement, setShowEngagement] = useState(false);
  const [engagementType, setEngagementType] = useState<'loyalty' | 'notification' | 'feedback' | 'welcome'>('welcome');

  useEffect(() => {
    // Check if user has visited before
    const hasVisited = localStorage.getItem('hasVisited');
    const lastEngagement = localStorage.getItem('lastEngagement');
    const now = new Date().getTime();
    const oneDay = 24 * 60 * 60 * 1000;

    // Show engagement after 30 seconds of being on the site
    const timer = setTimeout(() => {
      if (!hasVisited) {
        // First time visitor
        setEngagementType('welcome');
        localStorage.setItem('hasVisited', 'true');
        setShowEngagement(true);
      } else if (!lastEngagement || (now - parseInt(lastEngagement)) > oneDay) {
        // Return visitor, show engagement once per day
        const types: Array<'loyalty' | 'notification' | 'feedback'> = ['loyalty', 'notification', 'feedback'];
        const randomType = types[Math.floor(Math.random() * types.length)];
        setEngagementType(randomType);
        setShowEngagement(true);
        localStorage.setItem('lastEngagement', now.toString());
      }
    }, 30000);

    return () => clearTimeout(timer);
  }, [userId]);

  const handleClose = () => {
    setShowEngagement(false);
  };

  const handleAction = () => {
    switch (engagementType) {
      case 'welcome':
        // Track welcome action
        break;
      case 'loyalty':
        // Redirect to loyalty program
        window.location.href = '/loyalty';
        break;
      case 'notification':
        // Request notification permissions
        if ('Notification' in window && Notification.permission === 'default') {
          Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
              // Show success message
            }
          });
        }
        break;
      case 'feedback':
        // Redirect to feedback page
        window.location.href = '/feedback';
        break;
    }
    handleClose();
  };

  if (!showEngagement) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl p-4 max-w-sm border border-gray-100">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center">
            {engagementType === 'welcome' && <Heart className="w-5 h-5 text-red-500 ml-2" />}
            {engagementType === 'loyalty' && <Gift className="w-5 h-5 text-purple-500 ml-2" />}
            {engagementType === 'notification' && <Bell className="w-5 h-5 text-blue-500 ml-2" />}
            {engagementType === 'feedback' && <Star className="w-5 h-5 text-amber-500 ml-2" />}
            <h3 className="font-bold text-gray-900">
              {engagementType === 'welcome' && 'به نیما تحریر خوش آمدید!'}
              {engagementType === 'loyalty' && 'برنامه وفاداری'}
              {engagementType === 'notification' && 'اعلان‌ها'}
              {engagementType === 'feedback' && 'نظرات شما'}
            </h3>
          </div>
          <button 
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <p className="text-gray-600 text-sm mb-4">
          {engagementType === 'welcome' && 'از انتخاب نیما تحریر سپاسگزاریم. برای تجربه بهتر، عضو خبرنامه ما شوید.'}
          {engagementType === 'loyalty' && 'با هر خرید امتیاز کسب کنید و از تخفیف‌های ویژه ما بهره‌مند شوید.'}
          {engagementType === 'notification' && 'برای دریافت اعلان‌های مهم و پیشنهادات ویژه، اعلان‌ها را فعال کنید.'}
          {engagementType === 'feedback' && 'نظرات شما برای ما ارزشمند است. لطفاً تجربه خرید خود را با ما به اشتراک بگذارید.'}
        </p>
        
        <div className="flex gap-2">
          <button
            onClick={handleAction}
            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-2 px-4 rounded-lg font-medium text-sm transition-all duration-300"
          >
            {engagementType === 'welcome' && 'عضویت در خبرنامه'}
            {engagementType === 'loyalty' && 'مشاهده امتیازها'}
            {engagementType === 'notification' && 'فعال‌سازی اعلان‌ها'}
            {engagementType === 'feedback' && 'ثبت نظر'}
          </button>
          <button
            onClick={handleClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 text-sm transition-colors"
          >
            بعداً
          </button>
        </div>
      </div>
    </div>
  );
}