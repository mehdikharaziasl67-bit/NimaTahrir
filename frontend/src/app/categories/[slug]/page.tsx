'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Home, ChevronRight, Grid, List, Filter, Search, Star } from 'lucide-react';
import { useCategory, Category } from '@/app/hooks/categories/useCategoryTree';
import useProductsByCategorySlug from '@/app/hooks/product/useProductsByCategorySlug';
import ProductCard from '@/app/components/product/ProductCard';
import CategorySubcategories from '@/app/components/category/CategorySubcategories';

interface Product {
  id: number;
  title: string;
  slug: string;
  price: number;
  discount_price?: number;
  image_url?: string;
  category_id: number;
}

const CategoryPage = () => {
  const pathname = usePathname();
  const slug = pathname.split('/').pop();
  const { categories, isLoading: categoriesLoading } = useCategory();
  const { products, loading: productsLoading } = useProductsByCategorySlug(slug || '');
  const [category, setCategory] = useState<Category | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Find category by slug
  useEffect(() => {
    if (categories.length > 0 && slug) {
      const findCategory = (cats: Category[]): Category | null => {
        for (const cat of cats) {
          if (cat.slug === slug) return cat;
          if (cat.children) {
            const found = findCategory(cat.children);
            if (found) return found;
          }
        }
        return null;
      };

      const foundCategory = findCategory(categories);
      setCategory(foundCategory);
    }
  }, [categories, slug]);

  // Get breadcrumb path
  const getBreadcrumbPath = (): Category[] => {
    if (!category) return [];
    
    const path: Category[] = [];
    const findPath = (cats: Category[], targetId: number): boolean => {
      for (const cat of cats) {
        if (cat.id === targetId) {
          path.unshift(cat);
          return true;
        }
        if (cat.children) {
          if (findPath(cat.children, targetId)) {
            path.unshift(cat);
            return true;
          }
        }
      }
      return false;
    };
    
    findPath(categories, category.id);
    return path;
  };

  const breadcrumbPath = getBreadcrumbPath();

  if (categoriesLoading || productsLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">دسته‌بندی یافت نشد</h1>
            <p className="text-gray-600 mb-6">دسته‌بندی مورد نظر شما وجود ندارد یا حذف شده است.</p>
            <Link 
              href="/categories" 
              className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              مشاهده همه دسته‌بندی‌ها
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
            <Link href="/categories" className="hover:text-indigo-600">
              دسته‌بندی‌ها
            </Link>
            {breadcrumbPath.map((cat, index) => (
              <span key={cat.id}>
                <ChevronRight size={16} className="mx-2" />
                {index === breadcrumbPath.length - 1 ? (
                  <span className="text-gray-900 font-medium">{cat.name}</span>
                ) : (
                  <Link 
                    href={`/categories/${cat.slug}`} 
                    className="hover:text-indigo-600"
                  >
                    {cat.name}
                  </Link>
                )}
              </span>
            ))}
          </nav>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          {/* Category Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{category.name}</h1>
              <p className="text-gray-600 mt-2">
                {products.length} محصول در این دسته‌بندی
              </p>
            </div>
            
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-500 hover:bg-gray-50'}`}
                >
                  <Grid size={20} />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-500 hover:bg-gray-50'}`}
                >
                  <List size={20} />
                </button>
              </div>
              
              <div className="relative">
                <input
                  type="text"
                  placeholder="جستجو در محصولات..."
                  className="pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              </div>
              
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Filter size={20} />
                <span>فیلتر</span>
              </button>
            </div>
          </div>

          {/* Subcategories */}
          {category.children && category.children.length > 0 && (
            <CategorySubcategories subcategories={category.children} />
          )}

          {/* Products Grid */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            // List View
            <div className="space-y-4">
              {products.map(product => (
                <div key={product.id} className="flex items-center gap-6 p-4 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                  <div className="bg-gray-100 w-24 h-24 flex items-center justify-center rounded-lg">
                    {product.image_url ? (
                      <img 
                        src={product.image_url} 
                        alt={product.title} 
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                    )}
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-medium text-gray-800">{product.title}</h3>
                    <div className="flex items-center mt-1">
                      <div className="flex text-amber-400">
                        <Star size={16} fill="currentColor" />
                        <Star size={16} fill="currentColor" />
                        <Star size={16} fill="currentColor" />
                        <Star size={16} fill="currentColor" />
                        <Star size={16} />
                      </div>
                      <span className="text-gray-500 text-sm mr-2">(127)</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {product.discount_price ? (
                      <div className="flex flex-col items-end">
                        <span className="text-red-600 font-bold">{product.discount_price.toLocaleString()} تومان</span>
                        <span className="text-gray-400 text-sm line-through">{product.price.toLocaleString()} تومان</span>
                      </div>
                    ) : (
                      <span className="font-bold text-gray-800">{product.price.toLocaleString()} تومان</span>
                    )}
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                      افزودن به سبد
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {products.length > 0 && (
            <div className="flex justify-center mt-12">
              <div className="flex items-center gap-2">
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  قبلی
                </button>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg">1</button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">2</button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">3</button>
                <span className="px-2">...</span>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">10</button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  بعدی
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;