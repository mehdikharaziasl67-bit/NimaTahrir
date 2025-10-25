"use client";

import { useState, useEffect } from "react";
import { MotionDiv } from "@/app/components/motion-wrapper";
import axios from "@/app/utils/axios";

interface Banner {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  link?: string;
  cta_text?: string;
  badge?: string;
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

const SpecialBanners = () => {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        setLoading(true);
        const response = await axios.get<Banner[]>('/banners/special');
        setBanners(response.data);
      } catch (err) {
        console.error('Error fetching banners:', err);
        setError('Failed to fetch banners');
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {[1, 2].map((item) => (
          <div key={item} className="relative h-64 rounded-2xl overflow-hidden shadow-lg bg-gray-200 animate-pulse w-full"></div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg w-full">
        خطا در بارگذاری بنرها: {error}
      </div>
    );
  }

  if (banners.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded-lg w-full">
        هیچ بنر ویژه‌ای یافت نشد
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      {banners.map((banner) => (
        <MotionDiv
          key={banner.id}
          className="relative h-64 rounded-2xl overflow-hidden shadow-lg w-full"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <img 
            src={banner.image} 
            alt={banner.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-4 right-4 text-white">
            <h3 className="text-xl font-bold">{banner.title}</h3>
            <p className="mt-1">{banner.subtitle}</p>
            {banner.badge && (
              <span className="inline-block bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-full mt-2">
                {banner.badge}
              </span>
            )}
          </div>
        </MotionDiv>
      ))}
    </div>
  );
};

export default SpecialBanners;