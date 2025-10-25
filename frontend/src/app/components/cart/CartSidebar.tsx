"use client";

import { useState } from "react";
import { X, ShoppingCart, Plus, Minus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/app/hooks/useCart";
import { useRouter } from "next/navigation";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { cartItems, removeFromCart, updateQuantity, getTotalItems, getTotalPrice } = useCart();
  const router = useRouter();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // In a real app, you would redirect to checkout page
    router.push('/cart');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                سبد خرید ({getTotalItems()})
              </h2>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-grow overflow-y-auto p-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">سبد خرید شما خالی است</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map(({ product, quantity }) => {
                    const discountedPrice = product.discount_price
                      ? product.price * (1 - product.discount_price / 100)
                      : product.price;
                    
                    return (
                      <div key={product.id} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                        {/* Product Image */}
                        <div className="w-20 h-20 flex-shrink-0 bg-white rounded-lg overflow-hidden">
                          <img
                            src={product.image_url}
                            alt={product.title}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        
                        {/* Product Info */}
                        <div className="flex-grow">
                          <h3 className="font-medium text-gray-800 line-clamp-1">{product.title}</h3>
                          
                          {/* Price */}
                          <div className="mt-1">
                            {product.discount_price ? (
                              <div className="flex items-center gap-2">
                                <span className="text-green-600 font-bold">
                                  {discountedPrice.toLocaleString("fa-IR")} تومان
                                </span>
                                <span className="text-gray-400 line-through text-sm">
                                  {product.price.toLocaleString("fa-IR")} تومان
                                </span>
                              </div>
                            ) : (
                              <span className="text-gray-800 font-bold">
                                {product.price.toLocaleString("fa-IR")} تومان
                              </span>
                            )}
                          </div>
                          
                          {/* Quantity Controls */}
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border rounded-lg">
                              <button
                                onClick={() => updateQuantity(product.id, quantity - 1)}
                                className="p-1 text-gray-600 hover:bg-gray-100"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="px-3 py-1">{quantity}</span>
                              <button
                                onClick={() => updateQuantity(product.id, quantity + 1)}
                                className="p-1 text-gray-600 hover:bg-gray-100"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                            
                            <button
                              onClick={() => removeFromCart(product.id)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t p-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-600">جمع کل:</span>
                  <span className="text-xl font-bold text-gray-800">
                    {getTotalPrice().toLocaleString("fa-IR")} تومان
                  </span>
                </div>
                
                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg font-bold hover:from-purple-700 hover:to-indigo-700 transition-all disabled:opacity-50"
                >
                  {isCheckingOut ? "در حال انتقال..." : "ثبت سفارش"}
                </button>
                
                <button
                  onClick={onClose}
                  className="w-full mt-2 border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  ادامه خرید
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}