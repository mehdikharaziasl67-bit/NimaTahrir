'use client';

import { useState, useEffect } from 'react';
import { useInitialLoading } from '../contexts/InitialLoadingContext';
import { useCategoryContext } from '../contexts/CategoryContext';
import useAxiosPrivate from '../hooks/useAxiosPrivate';
import { Category } from '../contexts/CategoryContext';

const InitialLoadingScreen = () => {
  const { setIsInitialLoading } = useInitialLoading();
  const { setCategories } = useCategoryContext();
  const axiosPrivate = useAxiosPrivate();
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('در حال بارگذاری داده‌ها...');
  const [categoriesLoaded, setCategoriesLoaded] = useState(false);

  useEffect(() => {
    let progress = 0;
    
    // Fetch categories during loading
    const fetchCategories = async () => {
      try {
        setCurrentStep('در حال بارگذاری دسته‌بندی‌ها...');
        // This request will populate the cache for the useCategory hook
        const response = await axiosPrivate.get('/categories/tree');
        // Set the fetched categories in the context for MegaMenu
        setCategories(response.data as Category[]);
        console.log('Categories fetched and set successfully');
        setCategoriesLoaded(true);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
        setCategoriesLoaded(true); // Still complete even on error
      }
    };

    // Start fetching categories immediately
    fetchCategories();

    const interval = setInterval(() => {
      // Slow down progress when接近 completion to ensure categories are loaded
      if (progress >= 80 && !categoriesLoaded) {
        // Wait for categories to load before final progress
        return;
      }
      
      progress += Math.floor(Math.random() * 10) + 1;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        // Small delay to show 100% before hiding
        setTimeout(() => setIsInitialLoading(false), 300);
      }
      setLoadingProgress(progress);
    }, 200);

    return () => clearInterval(interval);
  }, [setIsInitialLoading, axiosPrivate, categoriesLoaded, setCategories]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-indigo-900 to-purple-800 flex items-center justify-center z-50">
      <div className="text-center text-white max-w-md px-4">
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto mb-6 relative">
            <div className="absolute inset-0 rounded-full bg-white/20 backdrop-blur-sm animate-pulse"></div>
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">N</span>
            </div>
          </div>
          
          <h1 className="text-3xl font-bold mb-2">نیما تحریر</h1>
          <p className="text-gray-300">فروشگاه آنلاین لوازم التحریر</p>
        </div>
        
        <div className="mb-6 flex flex-col items-center">
          <div className="relative w-32 h-32 mb-4">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(255, 255, 255, 0.2)"
                strokeWidth="8"
              />
              {/* Progress circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 45}
                strokeDashoffset={2 * Math.PI * 45 * (1 - loadingProgress / 100)}
                transform="rotate(-90 50 50)"
                className="transition-all duration-300 ease-out"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl font-bold text-white">{loadingProgress}%</span>
            </div>
          </div>
          <p className="text-sm text-gray-300">در حال بارگذاری...</p>
        </div>
        
        <p className="text-lg font-medium">{currentStep}</p>
        
        <div className="mt-8 flex justify-center">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-white/50 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-3 h-3 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InitialLoadingScreen;