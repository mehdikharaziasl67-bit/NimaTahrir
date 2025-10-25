'use client';

import { useAllCategories } from '@/app/hooks/categories/useAllCategories';

export default function TestRawData() {
  const { categories, isLoading, error } = useAllCategories();

  if (isLoading) {
    return <div>Loading categories...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>Raw Category Data</h1>
      <p>Total categories: {categories.length}</p>
      <ul>
        {categories.map((category) => (
          <li key={category.id}>
            ID: {category.id}, Name: {category.name}, Children Count: {category.children_count}
          </li>
        ))}
      </ul>
    </div>
  );
}