import { useState, useEffect } from 'react';
import axios from '@/app/utils/axios';

export interface Slider {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  link?: string;
  cta_text?: string;
  badge?: string;
  order: number;
  rating?: number;
  price?: string;
  discount_price?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export const useSliders = () => {
  const [sliders, setSliders] = useState<Slider[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSliders = async () => {
      try {
        setLoading(true);
        const response = await axios.get<Slider[]>('/sliders');
        // Filter only active sliders and sort by order
        const activeSliders = response.data
          .filter(slider => slider.is_active)
          .sort((a, b) => a.order - b.order);
        setSliders(activeSliders);
      } catch (err) {
        console.error('Error fetching sliders:', err);
        setError('Failed to fetch sliders');
      } finally {
        setLoading(false);
      }
    };

    fetchSliders();
  }, []);

  return { sliders, loading, error };
};

export default useSliders;