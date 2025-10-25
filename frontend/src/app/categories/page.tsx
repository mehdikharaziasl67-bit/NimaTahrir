'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Home, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCategory } from '../hooks/categories/useCategoryTree';
import { Category } from '../hooks/categories/useCategoryTree';

const CategoriesPage = () => {
  const { categories, isLoading } = useCategory();
  const [expandedCategories, setExpandedCategories] = useState<Record<number, boolean>>({});

  const toggleCategory = (categoryId: number) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  // Render category tree recursively
  const renderCategoryTree = (category: Category, depth = 0) => {
    const hasChildren = category.children && category.children.length > 0;
    const isExpanded = expandedCategories[category.id] || depth < 1; // Auto-expand first level

    return (
      <div key={category.id} className="mb-2">
        <div 
          className={`flex items-center justify-between p-3 rounded-lg ${
            depth === 0 
              ? 'bg-gray-50 border border-gray-200' 
              : 'hover:bg-gray-50'
          }`}
        >
          <Link 
            href={`/categories/${category.slug}`}
            className="flex items-center flex-grow"
          >
            {depth > 0 && (
              <span className="text-gray-400 mr-2">
                {'└' + '─'.repeat(depth * 2)}
              </span>
            )}
            <span className={depth === 0 ? 'font-semibold text-gray-800' : 'text-gray-700'}>
              {category.name}
            </span>
          </Link>
          
          {hasChildren && (
            <button 
              onClick={() => toggleCategory(category.id)}
              className="p-1 text-gray-500 hover:text-indigo-600 rounded-full hover:bg-gray-200"
            >
              <ChevronLeft 
                size={16} 
                className={`transition-transform ${isExpanded ? 'rotate-90' : ''}`} 
              />
            </button>
          )}
        </div>
        
        {hasChildren && isExpanded && (
          <div className="ml-4 mt-2 border-r-2 border-gray-100 pr-4">
            {category.children?.map(child => renderCategoryTree(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-6 py-3 bg-white px-4 rounded-lg shadow-sm">
          <nav className="flex items-center text-sm text-gray-600">
            <Link href="/" className="flex items-center hover:text-indigo-600">
              <Home size={16} />
              <span className="mr-1">خانه</span>
            </Link>
            <ChevronRight size={16} className="mx-2" />
            <span className="text-gray-900 font-medium">دسته‌بندی‌ها</span>
          </nav>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">همه دسته‌بندی‌ها</h1>
          
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
            </div>
          ) : categories.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">دسته‌بندی‌ای یافت نشد</p>
            </div>
          ) : (
            <div className="space-y-2">
              {categories.map(category => renderCategoryTree(category))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;