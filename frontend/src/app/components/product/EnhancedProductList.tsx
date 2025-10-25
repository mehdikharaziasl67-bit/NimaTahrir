"use client";

import { useState } from "react";
import ProductGrid from "./ProductGrid";
import ProductQuickView from "./ProductQuickView";
import { Product } from "@/app/models/Product";
import { toast } from "react-hot-toast";

interface EnhancedProductListProps {
  products: Product[];
  loading?: boolean;
  title?: string;
}

export default function EnhancedProductList({ 
  products, 
  loading = false, 
  title
}: EnhancedProductListProps) {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const handleAddToCart = (product: Product) => {
    // In a real app, this would connect to your cart system
    toast.success(`${product.title} به سبد خرید اضافه شد`);
    console.log("Adding to cart:", product);
  };

  const handleQuickView = (product: Product) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  return (
    <div className="container mx-auto px-4">
      <ProductGrid
        products={products}
        loading={loading}
        title={title}
        onAddToCart={handleAddToCart}
        onQuickView={handleQuickView}
      />
      
      <ProductQuickView
        product={quickViewProduct}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}