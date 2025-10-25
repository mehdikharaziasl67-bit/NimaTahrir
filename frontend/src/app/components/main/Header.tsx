"use client";

import { useState, useEffect } from "react";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import { useCart } from "@/app/hooks/useCart";
import { useCartCount } from "@/app/hooks/useCartCount";
import useAuth from "@/app/hooks/auth/useAuth";
import ProductSearch from "@/app/components/product/ProductSearch";
import CartSidebar from "@/app/components/cart/CartSidebar";
import { Product } from "@/app/models/Product";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { getTotalItems } = useCart();
  const { cartCount } = useCartCount();
  const { auth } = useAuth();

  const handleProductSelect = (product: Product) => {
    // Handle product selection from search
    console.log("Selected product:", product);
  };

  // Determine which cart count to show
  const displayCartCount = auth?.user ? cartCount : getTotalItems();

  return (
    <header className="bg-white shadow-md sticky top-0 z-30 w-full">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-purple-600">
              نیما تحریر
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-purple-600 transition-colors">
              خانه
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-purple-600 transition-colors">
              محصولات
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-purple-600 transition-colors">
              دسته‌بندی‌ها
            </Link>
            <Link href="/blog" className="text-gray-700 hover:text-purple-600 transition-colors">
              مقالات
            </Link>
          </nav>

          {/* Search and Actions */}
          <div className="hidden md:flex items-center gap-4">
            <div className="w-64">
              <ProductSearch onProductSelect={handleProductSelect} />
            </div>
            
            <button className="p-2 text-gray-700 hover:text-purple-600 transition-colors">
              <User className="w-6 h-6" />
            </button>
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-700 hover:text-purple-600 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {displayCartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {displayCartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden p-2 text-gray-700"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden">
          <div className="fixed top-0 right-0 h-full w-4/5 bg-white shadow-xl z-50">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-xl font-bold">نیما تحریر</h2>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-4">
              <div className="mb-6">
                <ProductSearch onProductSelect={handleProductSelect} />
              </div>
              
              <nav className="space-y-4">
                <Link 
                  href="/" 
                  className="block py-2 text-gray-700 hover:text-purple-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  خانه
                </Link>
                <Link 
                  href="/products" 
                  className="block py-2 text-gray-700 hover:text-purple-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  محصولات
                </Link>
                <Link 
                  href="/categories" 
                  className="block py-2 text-gray-700 hover:text-purple-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  دسته‌بندی‌ها
                </Link>
                <Link 
                  href="/blog" 
                  className="block py-2 text-gray-700 hover:text-purple-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  مقالات
                </Link>
                <Link 
                  href="/login" 
                  className="block py-2 text-gray-700 hover:text-purple-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  ورود / ثبت نام
                </Link>
              </nav>
              
              <div className="mt-8 flex items-center justify-between">
                <button 
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsCartOpen(true);
                  }}
                  className="flex items-center gap-2 p-2 text-gray-700"
                >
                  <ShoppingCart className="w-6 h-6" />
                  سبد خرید
                  {displayCartCount > 0 && (
                    <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {displayCartCount}
                    </span>
                  )}
                </button>
                
                <button className="p-2 text-gray-700">
                  <User className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
    </header>
  );
}