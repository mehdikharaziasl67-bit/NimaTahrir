// app/hooks/useFetchProducts.ts
'use client';

import { useState, useEffect } from 'react';
import useAxiosPrivate from '@/app/hooks/useAxiosPrivate';
import { Product } from '@/app/models/Product';

export default function useFetchProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const axiosPrivate = useAxiosPrivate();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await axiosPrivate.get<Product[]>('/products');
        setProducts(res.data);
      } catch (err) {
        console.error('خطا در دریافت محصولات:', err);
        setError('خطا در دریافت محصولات');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [axiosPrivate]);

  return { products, loading, error };
}
