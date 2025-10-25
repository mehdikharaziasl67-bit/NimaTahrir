"use client";

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Save, ArrowRight } from 'lucide-react';
import useAdminProducts from '@/app/hooks/admin/useAdminProducts';
import { Product } from '@/app/models/Product';
import { useAdminApi } from '@/app/hooks/admin/useAdminApi';

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;
  const { updateProduct } = useAdminProducts();
  const { adminApi } = useAdminApi();
  
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<Partial<Product>>({});

  useEffect(() => {
    const fetchProduct = async () => {
      if (!adminApi) {
        console.warn('⚠️ adminApi برای دریافت محصول آماده نیست');
        return;
      }
      
      try {
        console.log('🔍 دریافت محصول برای ویرایش:', productId);
        const response = await adminApi.get<Product>(`/products/${productId}`);
        setFormData(response.data);
        console.log('✅ محصول برای ویرایش دریافت شد');
      } catch (error) {
        console.error('❌ خطا در دریافت اطلاعات محصول:', error);
        router.push('/admin/products');
      } finally {
        setFetchLoading(false);
      }
    };

    if (productId && adminApi) {
      fetchProduct();
    }
  }, [productId, adminApi, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    setFormData(prev => {
      if (type === 'checkbox') {
        const checked = (e.target as HTMLInputElement).checked;
        return {
          ...prev,
          [name]: checked
        };
      } else if (type === 'number') {
        return {
          ...prev,
          [name]: parseFloat(value) || 0
        };
      } else {
        return {
          ...prev,
          [name]: value
        };
      }
    });
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title?.trim()) {
      newErrors.title = 'عنوان محصول اجباری است';
    }

    if (!formData.price || formData.price <= 0) {
      newErrors.price = 'قیمت باید بیشتر از صفر باشد';
    }

    if (!formData.stock || formData.stock < 0) {
      newErrors.stock = 'موجودی نمی‌تواند منفی باشد';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const success = await updateProduct(parseInt(productId), formData);
      if (success) {
        router.push('/admin/products');
      }
    } catch (error) {
      console.error('خطا در بروزرسانی محصول:', error);
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* هدر */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="text-gray-600 hover:text-gray-800"
        >
          <ArrowRight size={24} />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">✏️ ویرایش محصول</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* عنوان محصول */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              عنوان محصول *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title || ''}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                errors.title ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="عنوان محصول را وارد کنید"
            />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
          </div>

          {/* اسلاگ */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              اسلاگ (URL)
            </label>
            <input
              type="text"
              name="slug"
              value={formData.slug || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="product-slug"
            />
          </div>

          {/* کد محصول */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              کد محصول (SKU)
            </label>
            <input
              type="text"
              name="sku"
              value={formData.sku || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="PRD-001"
            />
          </div>

          {/* قیمت */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              قیمت (تومان) *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price || ''}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                errors.price ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="0"
            />
            {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
          </div>

          {/* قیمت تخفیفی */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              قیمت تخفیفی (تومان)
            </label>
            <input
              type="number"
              name="discount_price"
              value={formData.discount_price || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="0"
            />
          </div>

          {/* موجودی */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              موجودی *
            </label>
            <input
              type="number"
              name="stock"
              value={formData.stock || ''}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                errors.stock ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="0"
            />
            {errors.stock && <p className="text-red-500 text-sm mt-1">{errors.stock}</p>}
          </div>

          {/* برند */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              برند
            </label>
            <input
              type="text"
              name="brand"
              value={formData.brand || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="نام برند"
            />
          </div>

          {/* وزن */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              وزن (گرم)
            </label>
            <input
              type="number"
              name="weight"
              value={formData.weight || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="0"
            />
          </div>

          {/* ابعاد */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ابعاد
            </label>
            <input
              type="text"
              name="dimensions"
              value={formData.dimensions || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="10x20x30"
            />
          </div>

          {/* وضعیت */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              وضعیت محصول
            </label>
            <select
              name="status"
              value={formData.status || 'active'}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="active">فعال</option>
              <option value="inactive">غیرفعال</option>
            </select>
          </div>

          {/* نمایش در سایت */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نمایش در سایت
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="is_active"
                checked={formData.is_active || false}
                onChange={(e) => handleInputChange({
                  target: {
                    name: 'is_active',
                    type: 'checkbox',
                    value: e.target.checked
                  }
                } as any)}
                className="w-4 h-4 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500"
              />
              <span className="text-sm text-gray-600">
                {formData.is_active ? 'محصول قابل مشاهده توسط کاربران است' : 'محصول از نمایش مخفی شده'}
              </span>
            </div>
          </div>

          {/* توضیحات کوتاه */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              توضیحات کوتاه
            </label>
            <textarea
              name="short_description"
              value={formData.short_description || ''}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="توضیح کوتاه محصول..."
            />
          </div>

          {/* توضیحات کامل */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              توضیحات کامل
            </label>
            <textarea
              name="description"
              value={formData.description || ''}
              onChange={handleInputChange}
              rows={5}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="توضیحات تفصیلی محصول..."
            />
          </div>

          {/* تگ‌ها */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              تگ‌ها (با کاما جدا کنید)
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="تگ1, تگ2, تگ3"
            />
          </div>
        </div>

        {/* SEO بخش */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4">تنظیمات SEO</h3>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                عنوان SEO
              </label>
              <input
                type="text"
                name="meta_title"
                value={formData.meta_title || ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="عنوان برای موتورهای جستجو"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                توضیحات SEO
              </label>
              <textarea
                name="meta_description"
                value={formData.meta_description || ''}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="توضیحات برای موتورهای جستجو"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                کلیدواژه‌های SEO
              </label>
              <input
                type="text"
                name="meta_keywords"
                value={formData.meta_keywords || ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="کلیدواژه‌ی1, کلیدواژه‌ی2"
              />
            </div>
          </div>
        </div>

        {/* دکمه‌ها */}
        <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
          <button
            type="submit"
            disabled={loading}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 flex items-center gap-2 disabled:opacity-50"
          >
            <Save size={20} />
            {loading ? 'در حال بروزرسانی...' : 'بروزرسانی محصول'}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400"
          >
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
}