"use client";

import { useState, useEffect } from "react";
import EnhancedProductList from "./EnhancedProductList";
import { Filter, ChevronDown, Grid, List, SlidersHorizontal } from "lucide-react";
import { Product } from "@/app/models/Product";

interface ProductCategoryPageProps {
  products: Product[];
  loading?: boolean;
  categoryName?: string;
}

export default function ProductCategoryPage({ 
  products, 
  loading = false, 
  categoryName
}: ProductCategoryPageProps) {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000000]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  useEffect(() => {
    setFilteredProducts(products);
  }, [products]);

  // Get unique brands from products
  const brands = Array.from(new Set(products.map(p => p.brand).filter(Boolean))) as string[];

  // Apply filters and sorting
  useEffect(() => {
    let result = [...products];

    // Apply price filter
    result = result.filter(p => {
      const price = p.discount_price 
        ? p.price * (1 - p.discount_price / 100)
        : p.price;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    // Apply brand filter
    if (selectedBrands.length > 0) {
      result = result.filter(p => p.brand && selectedBrands.includes(p.brand));
    }

    // Apply sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => {
          const priceA = a.discount_price 
            ? a.price * (1 - a.discount_price / 100)
            : a.price;
          const priceB = b.discount_price 
            ? b.price * (1 - b.discount_price / 100)
            : b.price;
          return priceA - priceB;
        });
        break;
      case "price-high":
        result.sort((a, b) => {
          const priceA = a.discount_price 
            ? a.price * (1 - a.discount_price / 100)
            : a.price;
          const priceB = b.discount_price 
            ? b.price * (1 - b.discount_price / 100)
            : b.price;
          return priceB - priceA;
        });
        break;
      case "newest":
        result.sort((a, b) => 
          new Date(b.created_at || "").getTime() - new Date(a.created_at || "").getTime()
        );
        break;
      default:
        break;
    }

    setFilteredProducts(result);
  }, [products, priceRange, selectedBrands, sortBy]);

  const handleBrandToggle = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand) 
        : [...prev, brand]
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="md:w-1/4">
          <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Filter className="w-5 h-5" />
                فیلترها
              </h2>
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden p-2 rounded-lg bg-gray-100"
              >
                <SlidersHorizontal className="w-5 h-5" />
              </button>
            </div>

            <div className={`space-y-6 ${showFilters ? 'block' : 'hidden md:block'}`}>
              {/* Price Range */}
              <div>
                <h3 className="font-bold text-gray-800 mb-3">محدوده قیمت</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>{priceRange[0].toLocaleString("fa-IR")} تومان</span>
                    <span>{priceRange[1].toLocaleString("fa-IR")} تومان</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1000000"
                    step="10000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Brands */}
              {brands.length > 0 && (
                <div>
                  <h3 className="font-bold text-gray-800 mb-3">برندها</h3>
                  <div className="space-y-2">
                    {brands.map(brand => (
                      <div key={brand} className="flex items-center">
                        <input
                          type="checkbox"
                          id={`brand-${brand}`}
                          checked={selectedBrands.includes(brand)}
                          onChange={() => handleBrandToggle(brand)}
                          className="rounded text-purple-600 focus:ring-purple-500"
                        />
                        <label 
                          htmlFor={`brand-${brand}`} 
                          className="mr-2 text-gray-700 text-sm"
                        >
                          {brand}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="md:w-3/4">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
            <div>
              {categoryName && (
                <h1 className="text-2xl font-bold text-gray-800">{categoryName}</h1>
              )}
              <p className="text-gray-600 mt-1">
                {filteredProducts.length} محصول یافت شد
              </p>
            </div>

            {/* Sort Options */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-gray-600">مرتب‌سازی:</span>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-white border border-gray-300 rounded-lg py-2 pl-4 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="newest">جدیدترین</option>
                    <option value="price-low">ارزان‌ترین</option>
                    <option value="price-high">گران‌ترین</option>
                  </select>
                  <ChevronDown className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Products List */}
          <EnhancedProductList
            products={filteredProducts}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}