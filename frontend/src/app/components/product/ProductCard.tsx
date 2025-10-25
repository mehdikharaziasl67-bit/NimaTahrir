"use client";

import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/app/models/Product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { image_url, title, price, discount_price } = product;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
    >
      {/* عکس محصول */}
      <div className="relative w-full h-56 overflow-hidden">
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
        >
          {image_url ? (
            <Image
              src={image_url}
              alt={title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-full flex items-center justify-center">
              <span className="text-gray-500">بدون تصویر</span>
            </div>
          )}
        </motion.div>

        {discount_price && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md"
          >
            تخفیف
          </motion.span>
        )}
      </div>

      {/* متن */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 truncate">{title}</h3>

        <div className="mt-2 flex items-center gap-2">
          {discount_price ? (
            <>
              <span className="text-gray-400 line-through text-sm">{price.toLocaleString()} تومان</span>
              <span className="text-green-600 font-bold">{discount_price.toLocaleString()} تومان</span>
            </>
          ) : (
            <span className="text-gray-800 font-bold">{price.toLocaleString()} تومان</span>
          )}
        </div>

        {/* دکمه */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-4 w-full flex items-center justify-center gap-2 bg-purple-600 text-white py-2 rounded-xl font-semibold hover:bg-purple-700 transition"
        >
          <ShoppingCart className="w-5 h-5" />
          افزودن به سبد
        </motion.button>
      </div>
    </motion.div>
  );
}