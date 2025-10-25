'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowRight, Save, X } from 'lucide-react';
import { useAdminApi } from '@/app/hooks/admin/useAdminApi';
import { Category as CategoryModel } from '@/app/models/Category';

// Update the Category interface to match the model
interface Category extends CategoryModel {
  children?: Category[];
}

interface CategoryFormData {
  name: string;
  parent_id: number | null;
  description: string;
  icon: string;
  image: string;
  order: number;
  status: 'active' | 'inactive';
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
}

export default function EditCategoryPage() {
  const router = useRouter();
  const params = useParams();
  const categoryId = params.id as string;
  const { adminApi } = useAdminApi();
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [formData, setFormData] = useState<CategoryFormData>({
    name: '',
    parent_id: null,
    description: '',
    icon: '',
    image: '',
    order: 0,
    status: 'active',
    meta_title: '',
    meta_description: '',
    meta_keywords: '',
  });

  useEffect(() => {
    fetchCategories();
    fetchCategory();
  }, [categoryId]);

  const fetchCategories = async () => {
    try {
      // Use the admin API index endpoint to fetch categories from the database
      // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
      const response = await adminApi.get<Category[]>('/categories');
      // Ensure we have an array before processing
      const categoriesData = Array.isArray(response.data) ? response.data : [];
      // Convert flat list to tree structure
      const treeData = buildTree(categoriesData);
      setCategories(treeData);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategories([]); // Set empty array on error
    }
  };

  // Function to convert flat category list to tree structure
  const buildTree = (categories: Category[]): Category[] => {
    // Create a map of all categories by ID
    const categoryMap: { [key: number]: Category } = {};
    categories.forEach(category => {
      categoryMap[category.id] = { ...category, children: [] };
    });

    // Build the tree structure
    const roots: Category[] = [];
    categories.forEach(category => {
      if (category.parent_id) {
        const parent = categoryMap[category.parent_id];
        if (parent) {
          parent.children = parent.children || [];
          parent.children.push(categoryMap[category.id]);
        }
      } else {
        roots.push(categoryMap[category.id]);
      }
    });

    return roots;
  };

  const fetchCategory = async () => {
    try {
      setInitialLoading(true);
      // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
      const response = await adminApi.get<Category>(`/categories/${categoryId}`);
      const category = response.data;
      
      setFormData({
        name: category.name || '',
        parent_id: category.parent_id || null,
        description: category.description || '',
        icon: category.icon || '',
        image: category.image || '',
        order: category.order || 0,
        status: category.status || 'active',
        meta_title: category.meta_title || '',
        meta_description: category.meta_description || '',
        meta_keywords: category.meta_keywords || '',
      });
    } catch (error) {
      console.error('Error fetching category:', error);
      alert('خطا در بارگذاری اطلاعات دسته‌بندی');
    } finally {
      setInitialLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
      await adminApi.put(`/categories/${categoryId}`, formData);
      router.push('/admin/categories');
    } catch (error) {
      console.error('Error updating category:', error);
      alert('خطا در به‌روزرسانی دسته‌بندی');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'parent_id' ? (value ? parseInt(value) : null) : value
    }));
  };

  const renderCategoryOptions = (categoryList: Category[], level = 0) => {
    return categoryList
      .filter(cat => cat.id !== parseInt(categoryId)) // حذف خود دسته از لیست والدین
      .map((category) => (
        <option key={category.id} value={category.id}>
          {'— '.repeat(level)} {category.name}
        </option>
      ));
  };

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4 space-x-reverse">
        <button
          onClick={() => router.back()}
          className="p-2 text-gray-400 hover:text-gray-600"
        >
          <ArrowRight size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">ویرایش دسته‌بندی</h1>
          <p className="text-gray-600 mt-1">ویرایش اطلاعات دسته‌بندی</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">اطلاعات اصلی</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                نام دسته <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="نام دسته‌بندی"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                دسته والد
              </label>
              <select
                name="parent_id"
                value={formData.parent_id || ''}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">بدون والد (دسته اصلی)</option>
                {renderCategoryOptions(categories)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ترتیب نمایش
              </label>
              <input
                type="number"
                name="order"
                value={formData.order}
                onChange={handleChange}
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                وضعیت
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="active">فعال</option>
                <option value="inactive">غیرفعال</option>
              </select>
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              توضیحات
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="توضیحات دسته‌بندی"
            />
          </div>
        </div>

        {/* Media Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">رسانه</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                آیکون
              </label>
              <input
                type="text"
                name="icon"
                value={formData.icon}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="نام آیکون (مثل: 🛍️ یا icon-name)"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                تصویر
              </label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="URL تصویر"
              />
            </div>
          </div>
        </div>

        {/* SEO Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">تنظیمات SEO</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                عنوان متا
              </label>
              <input
                type="text"
                name="meta_title"
                value={formData.meta_title}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="عنوان برای موتورهای جستجو"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                توضیحات متا
              </label>
              <textarea
                name="meta_description"
                value={formData.meta_description}
                onChange={handleChange}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="توضیحات برای موتورهای جستجو"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                کلمات کلیدی
              </label>
              <input
                type="text"
                name="meta_keywords"
                value={formData.meta_keywords}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="کلمات کلیدی (با کاما جدا کنید)"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-3 space-x-reverse">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 flex items-center space-x-2 space-x-reverse"
          >
            <X size={16} />
            <span>انصراف</span>
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex items-center space-x-2 space-x-reverse"
          >
            <Save size={16} />
            <span>{loading ? 'در حال ذخیره...' : 'ذخیره تغییرات'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}


