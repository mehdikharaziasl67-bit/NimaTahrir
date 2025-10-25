'use client';

import { useAllCategories } from '@/app/hooks/categories/useAllCategories';

export default function TestCategoriesPage() {
  const { categories, isLoading, error } = useAllCategories();

  if (isLoading) {
    return <div>Loading categories...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>All Categories</h1>
      <ul>
        {categories.map((category) => (
          <li key={category.id}>
            {category.name} (ID: {category.id}, Children: {category.children_count})
          </li>
        ))}
      </ul>
    </div>
  );
}
