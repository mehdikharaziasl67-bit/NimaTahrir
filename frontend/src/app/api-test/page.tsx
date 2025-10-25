'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

interface Category {
  id: number;
  name: string;
  slug: string;
  image: string | null;
  children_count: number;
}

export default function ApiTestPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get<Category[]>('http://127.0.0.1:8000/api/categories/all');
        setCategories(response.data);
        setError(null);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch categories');
        console.error('Error fetching categories:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (isLoading) {
    return <div className="p-8">Loading categories...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">API Test - All Categories</h1>
      <p className="mb-4">Total categories: {categories.length}</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => (
          <div key={category.id} className="border p-4 rounded">
            <h2 className="font-bold">{category.name}</h2>
            <p>ID: {category.id}</p>
            <p>Slug: {category.slug}</p>
            <p>Children Count: {category.children_count}</p>
            <p>Image: {category.image || 'No image'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}