"use client";

import { useState } from "react";
import { Heart, Share2, Truck, Shield, Star, ShoppingCart, Minus, Plus } from "lucide-react";
import { Product } from "@/app/models/Product";
import { useCart } from "@/app/hooks/useCart";
import { toast } from "react-hot-toast";

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.title} به سبد خرید اضافه شد`);
  };

  const discountedPrice = product.discount_price 
    ? product.price * (1 - product.discount_price / 100)
    : null;

  // Split description into paragraphs
  const descriptionParagraphs = product.description 
    ? product.description.split('\n').filter(p => p.trim() !== '')
    : [];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
          {/* Product Images */}
          <div>
            <div className="relative aspect-square bg-gray-50 rounded-xl overflow-hidden">
              <img
                src={product.image_url}
                alt={product.title}
                className="w-full h-full object-contain p-4"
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
            <h1 className="text-3xl font-bold text-gray-800">{product.title}</h1>
            
            {/* Rating */}
            <div className="flex items-center mt-3">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <span className="text-gray-500 mr-2">(4.5) 128 نظر</span>
            </div>

            {/* Price */}
            <div className="mt-6">
              {discountedPrice ? (
                <div className="flex items-center gap-4">
                  <span className="text-3xl font-bold text-green-600">
                    {discountedPrice.toLocaleString("fa-IR")} تومان
                  </span>
                  <span className="text-gray-400 line-through text-xl">
                    {product.price.toLocaleString("fa-IR")} تومان
                  </span>
                  <span className="bg-red-100 text-red-600 text-sm font-bold px-3 py-1 rounded-full">
                    {product.discount_price}% تخفیف
                  </span>
                </div>
              ) : (
                <span className="text-3xl font-bold text-gray-800">
                  {product.price.toLocaleString("fa-IR")} تومان
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div className="mt-4">
              {product.stock > 0 ? (
                <div className="flex items-center gap-2 text-green-600">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>موجود در انبار ({product.stock} عدد)</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-red-600">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span>ناموجود</span>
                </div>
              )}
            </div>

            {/* Description */}
            {product.short_description && (
              <p className="mt-6 text-gray-600">
                {product.short_description}
              </p>
            )}

            {/* Quantity Selector */}
            <div className="mt-8">
              <div className="flex items-center gap-4">
                <span className="text-gray-700">تعداد:</span>
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-6 py-2">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                    disabled={quantity >= product.stock}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all ${
                  product.stock <= 0
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {product.stock <= 0 ? 'ناموجود' : 'افزودن به سبد خرید'}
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
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Truck className="w-6 h-6 text-blue-600" />
                <div>
                  <div className="font-medium text-gray-800">ارسال رایگان</div>
                  <div className="text-sm text-gray-600">بالای ۵۰۰ هزار تومان</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <Shield className="w-6 h-6 text-green-600" />
                <div>
                  <div className="font-medium text-gray-800">ضمانت بازگشت</div>
                  <div className="text-sm text-gray-600">تا ۷ روز</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
                <Star className="w-6 h-6 text-amber-500" />
                <div>
                  <div className="font-medium text-gray-800">ضمانت کیفیت</div>
                  <div className="text-sm text-gray-600">تضمین اصالت</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Description Tabs */}
        <div className="border-t mt-8">
          <div className="border-b">
            <nav className="flex">
              <button className="px-6 py-4 font-medium text-purple-600 border-b-2 border-purple-600">
                توضیحات
              </button>
              <button className="px-6 py-4 font-medium text-gray-500 hover:text-gray-700">
                مشخصات
              </button>
              <button className="px-6 py-4 font-medium text-gray-500 hover:text-gray-700">
                نظرات (128)
              </button>
            </nav>
          </div>
          
          <div className="p-6">
            {descriptionParagraphs.length > 0 ? (
              <div className="prose max-w-none">
                {descriptionParagraphs.map((paragraph, index) => (
                  <p key={index} className="text-gray-700 mb-4">{paragraph}</p>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">توضیحاتی برای این محصول موجود نیست.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}