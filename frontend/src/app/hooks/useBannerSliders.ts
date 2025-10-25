import { useState, useEffect } from 'react';
import axios from '@/app/utils/axios';

export interface BannerSlide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  link?: string;
  cta_text?: string;
  badge?: string;
  order?: number;
  rating?: number;
  price?: string;
  discount_price?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export const useBannerSliders = () => {
  const [sliders, setSliders] = useState<BannerSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSliders = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Try to fetch from API
        const response = await axios.get<BannerSlide[]>('/sliders');
        
        // Filter only active sliders and sort by order
        const activeSliders = response.data
          .filter(slider => slider.is_active)
          .sort((a, b) => (a.order || 0) - (b.order || 0));
        
        setSliders(activeSliders);
      } catch (err: any) {
        console.error('Error fetching sliders:', err);
        setError('Failed to fetch sliders');
        
        // Fallback to default sliders
        const defaultSliders: BannerSlide[] = [
          {
            id: 1,
            image: "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            title: "تخفیف ویژه تابستان",
            subtitle: "تا ۵۰٪ تخفیف روی تمام محصولات نوشت‌افزار",
            link: "/products",
            cta_text: "همین حالا خرید کن",
            badge: "ویژه",
            rating: 4.8,
            price: "۱۲۰,۰۰۰ تومان",
            discount_price: "۶۰,۰۰۰ تومان",
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            order: 1
          },
          {
            id: 2,
            image: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            title: "پک‌های ویژه دانش‌آموزی",
            subtitle: "کامل‌ترین مجموعه لوازم‌التحریر برای مدرسه",
            link: "/products",
            cta_text: "مشاهده پک‌ها",
            rating: 4.9,
            price: "۸۵,۰۰۰ تومان",
            discount_price: "۶۵,۰۰۰ تومان",
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            order: 2
          },
          {
            id: 3,
            image: "https://images.unsplash.com/photo-1629367494173-c78a56567877?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            title: "جدیدترین محصولات",
            subtitle: "معرفی جدیدترین لوازم‌التحریر با کیفیت بالا",
            link: "/products/new",
            cta_text: "مشاهده جدیدترین‌ها",
            badge: "جدید",
            rating: 4.7,
            price: "۹۵,۰۰۰ تومان",
            discount_price: "۷۵,۰۰۰ تومان",
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            order: 3
          }
        ];
        
        setSliders(defaultSliders);
      } finally {
        setLoading(false);
      }
    };

    fetchSliders();
  }, []);

  return { sliders, loading, error };
};

export default useBannerSliders;