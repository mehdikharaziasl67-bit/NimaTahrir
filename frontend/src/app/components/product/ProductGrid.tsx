"use client";

import { useState } from "react";
import EnhancedProductCard from "./EnhancedProductCard";
import { Product } from "@/app/models/Product";
import SkeletonCard from "./SkeletonCard";

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  title?: string;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductGrid({ 
  products, 
  loading = false, 
  title,
  onAddToCart,
  onQuickView
}: ProductGridProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  if (loading) {
    return (
      <div className="my-8">
        {title && (
          <h2 className="text-2xl font-bold text-gray-800 mb-6">{title}</h2>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="my-8">
      {/* Header with title and view options */}
      {(title || products.length > 0) && (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          {title && (
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          )}
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-gray-600 text-sm">نمایش:</span>
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`px-3 py-1 rounded-md text-sm transition-colors ${
                    viewMode === "grid"
                      ? "bg-white shadow-sm text-purple-600"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  شبکه
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`px-3 py-1 rounded-md text-sm transition-colors ${
                    viewMode === "list"
                      ? "bg-white shadow-sm text-purple-600"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  لیست
                </button>
              </div>
            </div>
            
            <div className="text-gray-500 text-sm">
              {products.length} محصول
            </div>
          </div>
        </div>
      )}

      {/* Products Grid/List */}
      {products.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">هیچ محصولی یافت نشد</div>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <EnhancedProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {products.map((product) => (
            <ProductListItem
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Product List Item Component
function ProductListItem({ 
  product, 
  onAddToCart,
  onQuickView
}: { 
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}) {
  const [isFavorite, setIsFavorite] = useState(false);
  
  const discountedPrice = product.discount_price 
    ? product.price * (1 - product.discount_price / 100)
    : null;

  return (
    <div className="bg-white rounded-xl shadow-md p-4 flex flex-col sm:flex-row gap-4 hover:shadow-lg transition-shadow">
      {/* Product Image */}
      <div className="relative w-full sm:w-32 h-32 flex-shrink-0">
        <img
          src={product.image_url}
          alt={product.title}
          className="w-full h-full object-contain bg-gray-50 rounded-lg"
        />
        {product.discount_price && (
          <span className="absolute top-2 right-2 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            {product.discount_price}% تخفیف
          </span>
        )}
      </div>
      
      {/* Product Info */}
      <div className="flex-grow">
        <h3 className="text-lg font-bold text-gray-800">{product.title}</h3>
        
        {/* Rating */}
        <div className="flex items-center mt-1">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <span className="text-xs text-gray-500 mr-2">(4.5)</span>
        </div>
        
        {/* Description */}
        {product.short_description && (
          <p className="text-gray-600 text-sm mt-2 line-clamp-2">
            {product.short_description}
          </p>
        )}
        
        {/* Price and Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-4 gap-4">
          <div className="flex items-center gap-3">
            {discountedPrice ? (
              <>
                <span className="text-gray-400 line-through text-sm">
                  {product.price.toLocaleString("fa-IR")} تومان
                </span>
                <span className="text-green-600 font-bold text-lg">
                  {discountedPrice.toLocaleString("fa-IR")} تومان
                </span>
              </>
            ) : (
              <span className="text-gray-800 font-bold text-lg">
                {product.price.toLocaleString("fa-IR")} تومان
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => onAddToCart(product)}
              className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition text-sm"
            >
              <ShoppingCart className="w-4 h-4" />
              افزودن به سبد
            </button>
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className={`p-2 rounded-lg transition-colors ${
                isFavorite 
                  ? 'bg-red-100 text-red-600' 
                  : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600'
              }`}
            >
              <Heart className="w-4 h-4" fill={isFavorite ? "currentColor" : "none"} />
            </button>
            <button
              onClick={() => onQuickView(product)}
              className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-purple-100 hover:text-purple-600 transition-colors"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Icons for the list view
function Star({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function ShoppingCart({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}

function Heart({ className, fill }: { className?: string; fill?: string }) {
  return (
    <svg className={className} fill={fill || "none"} stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}

function Eye({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  );
}