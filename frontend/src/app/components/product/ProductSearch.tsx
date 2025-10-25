"use client";

import { useState, useEffect } from "react";
import { Search, X } from "lucide-react";
import { Product } from "@/app/models/Product";
import axios from "@/app/utils/axios";

interface ProductSearchProps {
  onProductSelect?: (product: Product) => void;
}

export default function ProductSearch({ onProductSelect }: ProductSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.length > 2) {
      const delayDebounceFn = setTimeout(() => {
        searchProducts();
      }, 300);

      return () => clearTimeout(delayDebounceFn);
    } else {
      setResults([]);
    }
  }, [query]);

  const searchProducts = async () => {
    if (!query.trim()) return;
    
    try {
      setLoading(true);
      // This is a placeholder - you would need to implement search API endpoint
      const response = await axios.get<Product[]>('/products', {
        params: { search: query }
      });
      setResults(response.data.slice(0, 8)); // Limit to 8 results
      setIsOpen(true);
    } catch (error) {
      console.error("Search error:", error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (product: Product) => {
    setQuery("");
    setResults([]);
    setIsOpen(false);
    if (onProductSelect) {
      onProductSelect(product);
    }
  };

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length > 2 && setIsOpen(true)}
          placeholder="جستجوی محصولات..."
          className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-xl z-50 overflow-hidden">
          {loading ? (
            <div className="p-4 text-center">
              <div className="inline-block animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-purple-600"></div>
            </div>
          ) : results.length > 0 ? (
            <div className="max-h-96 overflow-y-auto">
              {results.map((product) => {
                const discountedPrice = product.discount_price
                  ? product.price * (1 - product.discount_price / 100)
                  : product.price;
                
                return (
                  <div
                    key={product.id}
                    onClick={() => handleSelect(product)}
                    className="flex items-center gap-4 p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                  >
                    <div className="w-12 h-12 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={product.image_url}
                        alt={product.title}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-grow min-w-0">
                      <h3 className="font-medium text-gray-800 truncate">{product.title}</h3>
                      <div className="mt-1">
                        {product.discount_price ? (
                          <div className="flex items-center gap-2">
                            <span className="text-green-600 font-bold text-sm">
                              {discountedPrice.toLocaleString("fa-IR")} تومان
                            </span>
                            <span className="text-gray-400 line-through text-xs">
                              {product.price.toLocaleString("fa-IR")} تومان
                            </span>
                          </div>
                        ) : (
                          <span className="text-gray-800 font-bold text-sm">
                            {product.price.toLocaleString("fa-IR")} تومان
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-8 text-center">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">محصولی یافت نشد</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}