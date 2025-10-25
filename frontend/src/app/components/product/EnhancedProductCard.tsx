"use client";

import { useState } from "react";
import { ShoppingCart, Heart, Shuffle, Eye, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/app/models/Product";

interface EnhancedProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export default function EnhancedProductCard({ 
  product, 
  onAddToCart,
  onQuickView
}: EnhancedProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickView(product);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  // Calculate discounted price if applicable
  const discountedPrice = product.discount_price 
    ? product.price * (1 - product.discount_price / 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <div className="relative w-full h-56 overflow-hidden">
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img
            src={product.image_url}
            alt={product.title}
            className="w-full h-full object-contain bg-gray-50 p-4"
          />
        </motion.div>

        {/* Discount Badge */}
        {product.discount_price && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-3 right-3 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md"
          >
            {product.discount_price}% تخفیف
          </motion.span>
        )}

        {/* Action Buttons - Show on Hover */}
        <motion.div 
          className={`absolute top-3 left-3 flex flex-col gap-2 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleToggleFavorite}
            className={`p-2 rounded-full shadow-md transition-colors ${
              isFavorite 
                ? 'bg-red-500 text-white' 
                : 'bg-white text-gray-700 hover:bg-red-500 hover:text-white'
            }`}
          >
            <Heart className="w-4 h-4" fill={isFavorite ? "currentColor" : "none"} />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleQuickView}
            className="p-2 bg-white text-gray-700 rounded-full shadow-md hover:bg-purple-500 hover:text-white transition-colors"
          >
            <Eye className="w-4 h-4" />
          </motion.button>
        </motion.div>

        {/* Quick Add to Cart - Show on Hover */}
        <motion.div
          className={`absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-2 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all"
          >
            <ShoppingCart className="w-4 h-4" />
            افزودن به سبد
          </motion.button>
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 line-clamp-1">{product.title}</h3>
        
        {/* Rating */}
        <div className="flex items-center mt-2">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <span className="text-xs text-gray-500 mr-2">(4.5)</span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-2">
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

        {/* Stock Status */}
        <div className="mt-2">
          {product.stock > 0 ? (
            <span className="text-xs text-green-600 font-medium">موجود در انبار</span>
          ) : (
            <span className="text-xs text-red-600 font-medium">ناموجود</span>
          )}
        </div>
      </div>

      {/* Bottom Action Buttons - Always Visible */}
      <div className="px-4 pb-4 flex gap-2">
        <button
          onClick={handleAddToCart}
          className="flex-1 flex items-center justify-center gap-2 bg-purple-600 text-white py-2 rounded-lg font-medium hover:bg-purple-700 transition text-sm"
        >
          <ShoppingCart className="w-4 h-4" />
          <span className="hidden sm:inline">افزودن</span>
        </button>
        <button
          onClick={handleToggleFavorite}
          className={`p-2 rounded-lg transition-colors ${
            isFavorite 
              ? 'bg-red-100 text-red-600' 
              : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600'
          }`}
        >
          <Heart className="w-4 h-4" fill={isFavorite ? "currentColor" : "none"} />
        </button>
        <button
          onClick={handleQuickView}
          className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-purple-100 hover:text-purple-600 transition-colors"
        >
          <Shuffle className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}