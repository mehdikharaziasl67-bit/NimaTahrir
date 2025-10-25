"use client";

import { useState } from "react";
import EnhancedProductCard from "./EnhancedProductCard";
import { Product } from "@/app/models/Product";

interface RelatedProductsProps {
  products: Product[];
  title?: string;
}

export default function RelatedProducts({ products, title = "محصولات مرتبط" }: RelatedProductsProps) {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const handleAddToCart = (product: Product) => {
    // In a real app, this would connect to your cart system
    console.log("Adding to cart:", product);
  };

  const handleQuickView = (product: Product) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  if (products.length === 0) return null;

  return (
    <div className="my-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{title}</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.slice(0, 4).map((product) => (
          <EnhancedProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
            onQuickView={handleQuickView}
          />
        ))}
      </div>
      
      {/* Quick View Modal */}
      {/* In a real implementation, you would use the ProductQuickView component here */}
    </div>
  );
}