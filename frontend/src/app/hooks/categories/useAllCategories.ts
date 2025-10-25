'use client';

import { useState, useEffect } from 'react';
import useAxiosPrivate from '@/app/hooks/useAxiosPrivate';

export interface Category {
  id: number;
  name: string;
  slug: string;
  image: string | null;
  children_count: number;
}

export const useAllCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const axiosPrivate = useAxiosPrivate();
  useEffect(() => {
    let cancel = false;

    const fetchCategories = async () => {
      try {
        setIsLoading(true);
        const res = await axiosPrivate.get<Category[]>('/categories/all');
        console.log('Categories all=   : ',res.data);
        if (!cancel) {
          setCategories(res.data);
          
          setError(null);
        }
      } catch (err: any) {
        if (!cancel) {
          setError(err.message || 'Failed to fetch categories');
        }
      } finally {
        if (!cancel) {
          setIsLoading(false);
        }
      }
    };

    fetchCategories();

    return () => {
      cancel = true;
    };
  }, []);

  return { categories, isLoading, error };
};