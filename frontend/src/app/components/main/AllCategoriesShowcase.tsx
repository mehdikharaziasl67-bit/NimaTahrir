'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';

interface Category {
  id: number;
  name: string;
  slug: string;
  image: string | null;
  children_count: number;
}

const AllCategoriesShowcase = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsLoading(true);
        // Using the direct API endpoint to fetch all categories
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
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12 text-red-500">
        Error loading categories: {error}
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No categories found
      </div>
    );
  }

  return (
    <section className="py-10 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-8">All Categories</h2>
        
        {/* Grid layout for all categories */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {categories.map((category) => (
            <div key={category.id} className="flex flex-col items-center">
              {/* Category image circle */}
              <div className="relative w-24 h-24 rounded-full mb-3">
                <div className="absolute inset-0 rounded-full border-2 border-blue-500"></div>
                <div className="absolute inset-2 rounded-full bg-white border border-gray-300 flex items-center justify-center overflow-hidden">
                  {category.image ? (
                    <img 
                      src={category.image.startsWith('http') ? category.image : `/images/${category.slug}.jpg`} 
                      alt={category.name} 
                      className="w-20 h-20 object-contain p-1 rounded-full"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://placehold.co/100x100?text=No+Image';
                      }}
                    />
                  ) : (
                    <div className="bg-gray-100 rounded-full w-20 h-20 flex items-center justify-center">
                      <span className="text-lg font-bold text-gray-400">
                        {category.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Category name */}
              <Link 
                href={`/categories/${category.slug}`}
                className="text-sm font-medium text-gray-800 hover:text-blue-600 text-center transition-colors duration-200"
              >
                {category.name}
              </Link>
              
              {/* Children count */}
              <div className="text-xs text-gray-500 mt-1">
                {category.children_count} subcategories
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AllCategoriesShowcase;