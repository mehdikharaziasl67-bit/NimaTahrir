'use client';

import Link from 'next/link';
import { Category } from '@/app/hooks/categories/useCategoryTree';

interface CategorySubcategoriesProps {
  subcategories: Category[];
}

const CategorySubcategories = ({ subcategories }: CategorySubcategoriesProps) => {
  if (!subcategories || subcategories.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-gray-800 mb-4">زیردسته‌بندی‌ها</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {subcategories.map((subcategory) => (
          <Link
            key={subcategory.id}
            href={`/categories/${subcategory.slug}`}
            className="group flex flex-col items-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
          >
            <div className="relative w-20 h-20 flex items-center justify-center mb-3">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded-full w-20 h-20 border-2 border-blue-500 group-hover:border-blue-600"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded-full w-[72px] h-[72px] bg-white flex items-center justify-center">
                  {subcategory.image ? (
                    <img
                      src={subcategory.image}
                      alt={subcategory.name}
                      className="w-12 h-12 object-contain"
                    />
                  ) : (
                    <div className="bg-gray-200 rounded-full w-12 h-12 flex items-center justify-center">
                      <span className="text-gray-500 text-xs">بدون تصویر</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <span className="text-sm font-medium text-gray-700 text-center group-hover:text-blue-600">
              {subcategory.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategorySubcategories;