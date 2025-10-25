/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars, react-hooks/exhaustive-deps, react/no-unescaped-entities */
'use client';
'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, EyeOff, ChevronDown, ChevronRight, Search, Filter, Layers, BarChart3 } from 'lucide-react';
import Link from 'next/link';
import { useAdminApi } from '@/app/hooks/admin/useAdminApi';
import { Category } from '@/app/models/Category';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [filteredCategories, setFilteredCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedCategories, setExpandedCategories] = useState<Set<number>>(new Set());
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const { adminApi } = useAdminApi();

  useEffect(() => {
    if (adminApi) {
      fetchCategories();
    }
  }, [adminApi]);

  useEffect(() => {
    filterCategories();
  }, [categories, searchTerm, statusFilter]);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      // Use the admin API index endpoint to fetch categories from the database
      // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
      const response = await adminApi.get<Category[]>('/categories');
      // Ensure we have an array before setting state
      const categoriesData = Array.isArray(response.data) ? response.data : [];
      // Convert flat list to tree structure
      const treeData = buildTree(categoriesData);
      setCategories(treeData);
    } catch (error: any) {
      console.error('Error fetching categories:', error);
      setCategories([]); // Set empty array on error
    } finally {
      setLoading(false);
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

  const filterCategories = () => {
    let result: Category[] = [...categories];
    
    // Apply search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      result = result.filter(category => 
        category.name.toLowerCase().includes(searchLower) ||
        (category.description && category.description.toLowerCase().includes(searchLower)) ||
        category.slug.toLowerCase().includes(searchLower)
      );
    }
    
    // Apply status filter using the status field from the database
    if (statusFilter !== 'all') {
      result = result.filter(category => category.status === statusFilter);
    }
    
    setFilteredCategories(result);
  };

  const toggleStatus = async (id: number) => {
    try {
      // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
      await adminApi.put(`/categories/${id}/toggle-status`);
      fetchCategories();
    } catch (error) {
      console.error('Error toggling status:', error);
      alert('خطا در تغییر وضعیت دسته‌بندی');
    }
  };

  const deleteCategory = async (id: number) => {
    try {
      // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
      await adminApi.delete(`/categories/${id}`);
      fetchCategories();
      setDeleteConfirm(null);
    } catch (error: any) {
      console.error('Error deleting category:', error);
      const errorMessage = error.response?.data?.error || 'خطا در حذف دسته‌بندی. ممکن است دارای زیردسته یا محصول باشد.';
      alert(errorMessage);
    }
  };

  const toggleExpanded = (id: number) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedCategories(newExpanded);
  };

  const expandAll = () => {
    const allCategoryIds = getAllCategoryIds(categories);
    setExpandedCategories(new Set(allCategoryIds));
  };

  const collapseAll = () => {
    setExpandedCategories(new Set());
  };

  const getAllCategoryIds = (categoryList: Category[]): number[] => {
    let ids: number[] = [];
    categoryList.forEach(category => {
      ids.push(category.id);
      if (category.children && category.children.length > 0) {
        ids = [...ids, ...getAllCategoryIds(category.children)];
      }
    });
    return ids;
  };

  const renderCategoryTree = (categoryList: Category[] | any, level = 0) => {
    // Ensure categoryList is an array before mapping
    if (!Array.isArray(categoryList)) {
      return null;
    }
    
    return categoryList.map((category) => (
      <div key={category.id} className="border-b border-gray-200">
        <div 
          className={`flex items-center justify-between p-4 hover:bg-gray-50 ${
            level > 0 ? 'bg-gray-50' : ''
          }`}
          style={{ paddingRight: `${level * 24 + 16}px` }}
        >
          <div className="flex items-center space-x-3 space-x-reverse">
            {category.children && category.children.length > 0 && (
              <button
                onClick={() => toggleExpanded(category.id)}
                className="p-1 hover:bg-gray-200 rounded"
              >
                {expandedCategories.has(category.id) ? (
                  <ChevronDown size={16} />
                ) : (
                  <ChevronRight size={16} />
                )}
              </button>
            )}
            
            {category.icon && (
              <span className="text-lg">{category.icon}</span>
            )}
            
            <div>
              <h3 className="font-medium text-gray-900">{category.name}</h3>
              {category.description && (
                <p className="text-sm text-gray-500 mt-1">{category.description}</p>
              )}
              <div className="flex items-center space-x-4 space-x-reverse mt-2">
                <span className="text-xs text-gray-400">Slug: {category.slug}</span>
                <span className="text-xs text-gray-400">ترتیب: {category.order}</span>
                {category.parent && (
                  <span className="text-xs text-blue-600">والد: {category.parent.name}</span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2 space-x-reverse">
            <span className={`px-2 py-1 text-xs rounded-full ${
              category.status === 'active' 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {category.status === 'active' ? 'فعال' : 'غیرفعال'}
            </span>

            <div className="flex items-center space-x-1 space-x-reverse">
              <button
                onClick={() => toggleStatus(category.id)}
                className="p-2 text-gray-400 hover:text-gray-600"
                title={category.status === 'active' ? 'غیرفعال کردن' : 'فعال کردن'}
              >
                {category.status === 'active' ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>

              <Link
                href={`/admin/categories/${category.id}/edit`}
                className="p-2 text-gray-400 hover:text-blue-600"
                title="ویرایش"
              >
                <Edit size={16} />
              </Link>

              <button
                onClick={() => setDeleteConfirm(category.id)}
                className="p-2 text-gray-400 hover:text-red-600"
                title="حذف"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>

        {expandedCategories.has(category.id) && category.children && (
          <div>
            {renderCategoryTree(category.children, level + 1)}
          </div>
        )}
      </div>
    ));
  };

  // Calculate statistics based on the status field from the database
  const activeCategoriesCount = categories.filter(cat => cat.status === 'active').length;
  const inactiveCategoriesCount = categories.filter(cat => cat.status === 'inactive').length;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">مدیریت دسته‌بندی‌ها</h1>
          <p className="text-gray-600 mt-1">مدیریت دسته‌ها، زیردسته‌ها و زیر زیردسته‌ها</p>
        </div>
        <Link
          href="/admin/categories/add"
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center space-x-2 space-x-reverse"
        >
          <Plus size={20} />
          <span>دسته جدید</span>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">کل دسته‌بندی‌ها</p>
              <p className="text-2xl font-bold text-indigo-600">{categories.length}</p>
            </div>
            <Layers className="text-indigo-600" size={32} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">فعال</p>
              <p className="text-2xl font-bold text-green-600">{activeCategoriesCount}</p>
            </div>
            <Eye className="text-green-600" size={32} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">غیرفعال</p>
              <p className="text-2xl font-bold text-red-600">{inactiveCategoriesCount}</p>
            </div>
            <EyeOff className="text-red-600" size={32} />
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="جستجو بر اساس نام، توضیحات یا slug..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          
          {/* Status Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-3 text-gray-400" size={20} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">همه وضعیت‌ها</option>
              <option value="active">فعال</option>
              <option value="inactive">غیرفعال</option>
            </select>
          </div>
          
          {/* Expand/Collapse Actions */}
          <div className="flex space-x-2 space-x-reverse">
            <button
              onClick={expandAll}
              className="flex-1 bg-gray-100 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-200 text-sm"
            >
              باز کردن همه
            </button>
            <button
              onClick={collapseAll}
              className="flex-1 bg-gray-100 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-200 text-sm"
            >
              بستن همه
            </button>
          </div>
        </div>
      </div>

      {/* Categories List */}
      <div className="bg-white rounded-lg shadow">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-12">
            <Layers className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-sm font-medium text-gray-900">هیچ دسته‌بندی‌ای یافت نشد</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' 
                ? 'هیچ دسته‌بندی با این فیلترها یافت نشد' 
                : 'دسته‌بندی‌ای برای نمایش وجود ندارد'}
            </p>
            <div className="mt-6">
              <Link
                href="/admin/categories/add"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
              >
                <Plus className="ml-2 -mr-1 h-5 w-5" aria-hidden="true" />
                ایجاد دسته‌بندی اولیه
              </Link>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {renderCategoryTree(filteredCategories)}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">تأیید حذف</h3>
            <p className="text-gray-600 mb-6">
              آیا مطمئن هستید که می‌خواهید این دسته‌بندی را حذف کنید؟
            </p>
            <div className="flex justify-end space-x-3 space-x-reverse">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                انصراف
              </button>
              <button
                onClick={() => deleteCategory(deleteConfirm)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                حذف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}