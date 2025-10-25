'use client';

import { useState, useEffect } from 'react';
import { useAdminApi } from '@/app/hooks/admin/useAdminApi';
import { Product } from '@/app/models/Product';

export interface AdminProductsHook {
  products: Product[];
  loading: boolean;
  error: string | null;
  refreshProducts: () => void;
  deleteProduct: (id: number) => Promise<boolean>;
  createProduct: (productData: Partial<Product>) => Promise<boolean>;
  updateProduct: (id: number, productData: Partial<Product>) => Promise<boolean>;
}

export default function useAdminProducts(): AdminProductsHook {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { adminApi } = useAdminApi();

  const fetchProducts = async () => {
    console.log('📦 useAdminProducts: شروع دریافت محصولات', { adminApi: !!adminApi });
    
    if (!adminApi) {
      console.warn('⚠️ adminApi آماده نیست');
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      console.log('🔄 درخواست لیست محصولات...');
      // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
      const response = await adminApi.get<{ data: Product[] }>('/products');
      console.log('✅ محصولات دریافت شد:', response.data.data.length, 'محصول');
      // Updated to handle the response format from the backend
      setProducts(response.data.data);
    } catch (err: any) {
      console.error('❌ خطا در دریافت محصولات:', err);
      setError(err.response?.data?.message || 'خطا در دریافت محصولات');
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id: number): Promise<boolean> => {
    if (!adminApi) {
      console.warn('⚠️ adminApi برای حذف محصول آماده نیست');
      return false;
    }
    
    try {
      console.log('🗑️ حذف محصول:', id);
      // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
      await adminApi.delete<{ message: string }>(`/products/${id}`);
      setProducts(prev => prev.filter(product => product.id !== id));
      console.log('✅ محصول با موفقیت حذف شد');
      return true;
    } catch (err: any) {
      console.error('❌ خطا در حذف محصول:', err);
      setError(err.response?.data?.message || 'خطا در حذف محصول');
      return false;
    }
  };

  const createProduct = async (productData: Partial<Product>): Promise<boolean> => {
    if (!adminApi) {
      console.warn('⚠️ adminApi برای ایجاد محصول آماده نیست');
      return false;
    }
    
    try {
      console.log('➕ ایجاد محصول جدید:', productData.title);
      // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
      const response = await adminApi.post<Product>('/products', productData);
      setProducts(prev => [...prev, response.data]);
      console.log('✅ محصول با موفقیت ایجاد شد');
      return true;
    } catch (err: any) {
      console.error('❌ خطا در ایجاد محصول:', err);
      setError(err.response?.data?.message || 'خطا در ایجاد محصول');
      return false;
    }
  };

  const updateProduct = async (id: number, productData: Partial<Product>): Promise<boolean> => {
    if (!adminApi) {
      console.warn('⚠️ adminApi برای بروزرسانی محصول آماده نیست');
      return false;
    }
    
    try {
      console.log('✏️ بروزرسانی محصول:', id);
      // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
      const response = await adminApi.put<Product>(`/products/${id}`, productData);
      setProducts(prev => prev.map(product => 
        product.id === id ? { ...product, ...response.data } : product
      ));
      console.log('✅ محصول با موفقیت بروزرسانی شد');
      return true;
    } catch (err: any) {
      console.error('❌ خطا در بروزرسانی محصول:', err);
      setError(err.response?.data?.message || 'خطا در بروزرسانی محصول');
      return false;
    }
  };

  const refreshProducts = () => {
    fetchProducts();
  };

  useEffect(() => {
    // فقط زمانی API call کن که adminApi آماده باشد
    if (adminApi) {
      fetchProducts();
    }
  }, [adminApi]);

  return {
    products,
    loading,
    error,
    refreshProducts,
    deleteProduct,
    createProduct,
    updateProduct
  };
}