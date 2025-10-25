"use client";

import { useState, useEffect } from "react";
import { X, Heart, ShoppingCart, Star, Share2, Truck, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/app/models/Product";

interface ProductQuickViewProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductQuickView({ 
  product, 
  isOpen, 
  onClose,
  onAddToCart
}: ProductQuickViewProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedImage(0);
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const handleAddToCart = () => {
    onAddToCart(product);
    onClose();
  };

  const discountedPrice = product.discount_price 
    ? product.price * (1 - product.discount_price / 100)
    : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-bold text-gray-800">مشاهده سریع</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Product Images */}
                <div>
                  <div className="relative aspect-square bg-gray-50 rounded-xl overflow-hidden">
                    <img
                      src={product.image_url}
                      alt={product.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  
                  {/* Thumbnails */}
                  <div className="flex gap-3 mt-4">
                    <div className="relative aspect-square w-20 bg-gray-100 rounded-lg overflow-hidden cursor-pointer border-2 border-purple-500">
                      <img
                        src={product.image_url}
                        alt={product.title}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">{product.title}</h1>
                  
                  {/* Rating */}
                  <div className="flex items-center mt-2">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current" />
                      ))}
                    </div>
                    <span className="text-gray-500 mr-2">(4.5) 128 نظر</span>
                  </div>

                  {/* Price */}
                  <div className="mt-4">
                    {discountedPrice ? (
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-bold text-green-600">
                          {discountedPrice.toLocaleString("fa-IR")} تومان
                        </span>
                        <span className="text-gray-400 line-through text-lg">
                          {product.price.toLocaleString("fa-IR")} تومان
                        </span>
                        <span className="bg-red-100 text-red-600 text-sm font-bold px-2 py-1 rounded">
                          {product.discount_price}% تخفیف
                        </span>
                      </div>
                    ) : (
                      <span className="text-2xl font-bold text-gray-800">
                        {product.price.toLocaleString("fa-IR")} تومان
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  {product.short_description && (
                    <p className="mt-4 text-gray-600">
                      {product.short_description}
                    </p>
                  )}

                  {/* Stock Status */}
                  <div className="mt-4">
                    {product.stock > 0 ? (
                      <div className="flex items-center gap-2 text-green-600">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span>موجود در انبار</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-red-600">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span>ناموجود</span>
                      </div>
                    )}
                  </div>

                  {/* Quantity Selector */}
                  <div className="mt-6">
                    <div className="flex items-center gap-4">
                      <span className="text-gray-700">تعداد:</span>
                      <div className="flex items-center border rounded-lg">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="px-3 py-2 text-gray-600 hover:bg-gray-100"
                        >
                          -
                        </button>
                        <span className="px-4 py-2">{quantity}</span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="px-3 py-2 text-gray-600 hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={handleAddToCart}
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg font-bold hover:from-purple-700 hover:to-indigo-700 transition-all"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      افزودن به سبد خرید
                    </button>
                    <button
                      onClick={() => setIsFavorite(!isFavorite)}
                      className={`p-3 rounded-lg transition-colors ${
                        isFavorite 
                          ? 'bg-red-100 text-red-600' 
                          : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600'
                      }`}
                    >
                      <Heart className="w-5 h-5" fill={isFavorite ? "currentColor" : "none"} />
                    </button>
                    <button className="p-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Features */}
                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      <Truck className="w-5 h-5 text-purple-600" />
                      <span className="text-sm">ارسال رایگان</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-green-600" />
                      <span className="text-sm">ضمانت بازگشت</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 text-amber-500" />
                      <span className="text-sm">ضمانت کیفیت</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}