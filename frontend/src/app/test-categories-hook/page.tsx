'use client';

import { useAllCategories } from '@/app/hooks/categories/useAllCategories';

export default function TestCategoriesHook() {
  const { categories, isLoading, error } = useAllCategories();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-lg">Loading categories...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center p-8 bg-red-100 rounded-lg">
          <h1 className="text-2xl font-bold text-red-800 mb-4">Error</h1>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Categories Test</h1>
      <p className="text-center mb-6">Total categories: {categories.length}</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <div key={category.id} className="border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-semibold mb-2">{category.name}</h2>
            <p className="text-gray-600">ID: {category.id}</p>
            <p className="text-gray-600">Slug: {category.slug}</p>
            <p className="text-gray-600">Children: {category.children_count}</p>
            <p className="text-gray-600">Image: {category.image || 'None'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}