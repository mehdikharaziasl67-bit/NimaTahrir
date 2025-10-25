'use client';

import { useAllCategories } from '@/app/hooks/categories/useAllCategories';

export default function ApiCategoriesTest() {
  const { categories, isLoading, error } = useAllCategories();

  if (isLoading) {
    return <div className="p-8 text-center">Loading categories...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-500">Error: {error}</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-center mb-8">API Categories Test</h1>
      <p className="text-center mb-4">Total categories: {categories.length}</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((category) => (
          <div key={category.id} className="border p-4 rounded-lg shadow-sm">
            <h2 className="font-bold text-lg">{category.name}</h2>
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