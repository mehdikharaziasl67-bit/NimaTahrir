'use client';

import { useState } from 'react';
import { MotionDiv } from "@/app/components/motion-wrapper";
import SEO from "@/app/components/SEO";
import { ProductStructuredData } from "@/app/components/StructuredData";
import { Heart, ShoppingCart, Share2, Star, Truck, ShieldCheck, Clock, Package, RotateCcw } from 'lucide-react';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discount_price?: number;
  image_url: string;
  category: string;
  brand: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  features: string[];
  gallery: string[];
}

export default function ProductDetailPage() {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedTab, setSelectedTab] = useState('description');

  // Mock data - in a real app, this would come from an API based on the product ID
  const product: Product = {
    id: 1,
    title: "خودکار پنتر مشکی روان نویس",
    description: "خودکار پنتر با کیفیت بالا و نوشتار روان، مناسب برای دانش‌آموزان و دانشجویان. این خودکار با جوهر باکیفیت و نوک دقیق طراحی شده است که نوشتار شما را بسیار روان و زیبا می‌کند. جوهر این خودکار به سرعت خشک می‌شود و از لک شدن کاغذ جلوگیری می‌کند.",
    price: 15000,
    discount_price: 12000,
    image_url: "https://images.unsplash.com/photo-1627982808280-aa10a278c5bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    category: "خودکار",
    brand: "پنتر",
    rating: 4.5,
    reviews: 128,
    inStock: true,
    features: [
      "نوک دقیق 0.7 میلی‌متر",
      "جوهر باکیفیت و سریع‌الخشک",
      "طراحی ارگونومیک",
      "مقاوم در برابر فشار",
      "رنگ مشکی عمیق"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1627982808280-aa10a278c5bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
    ]
  };

  const finalPrice = product.discount_price || product.price;

  return (
    <>
      <SEO 
        title={`${product.title} - نیما تحریر`}
        description={`${product.description} - خرید آنلاین ${product.title} با بهترین قیمت`}
        keywords={`${product.title}, ${product.brand}, ${product.category}, خرید آنلاین, لوازم التحریر`}
      />
      <ProductStructuredData product={product} />
      
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8">
              {/* Product Images */}
              <div>
                <div className="rounded-2xl overflow-hidden mb-6">
                  <img
                    src={product.gallery[selectedImage]}
                    alt={product.title}
                    className="w-full h-96 object-cover"
                  />
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {product.gallery.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`rounded-xl overflow-hidden border-2 transition-colors ${
                        selectedImage === index ? 'border-indigo-600' : 'border-gray-200'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.title} ${index + 1}`}
                        className="w-full h-24 object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Product Info */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">
                    {product.category}
                  </span>
                  <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <Heart className="w-6 h-6 text-gray-600" />
                  </button>
                </div>
                
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.title}</h1>
                
                <div className="flex items-center mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(product.rating)
                            ? 'text-amber-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="mr-2 text-gray-600">
                    {product.rating} ({product.reviews} نظر)
                  </span>
                </div>
                
                <div className="mb-8">
                  {product.discount_price ? (
                    <>
                      <span className="text-3xl font-bold text-red-600">{product.discount_price.toLocaleString()} تومان</span>
                      <span className="text-lg text-gray-400 line-through mr-4">{product.price.toLocaleString()} تومان</span>
                      <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-medium mr-4">
                        {Math.round((1 - product.discount_price / product.price) * 100)}% تخفیف
                      </span>
                    </>
                  ) : (
                    <span className="text-3xl font-bold text-gray-900">{product.price.toLocaleString()} تومان</span>
                  )}
                </div>
                
                <p className="text-gray-700 mb-8 leading-relaxed">
                  {product.description}
                </p>
                
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">ویژگی‌ها:</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <svg className="w-5 h-5 text-green-500 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex items-center mb-8">
                  <span className="text-gray-700 ml-4">تعداد:</span>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      -
                    </button>
                    <span className="px-4 py-2">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  
                  <div className="mr-auto flex items-center">
                    {product.inStock ? (
                      <span className="text-green-600 font-medium flex items-center">
                        <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        موجود در انبار
                      </span>
                    ) : (
                      <span className="text-red-600 font-medium">ناموجود</span>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center">
                    <ShoppingCart className="w-6 h-6 ml-2" />
                    افزودن به سبد خرید
                  </button>
                  
                  <button className="px-6 py-4 border border-gray-300 rounded-2xl hover:bg-gray-50 transition-colors flex items-center">
                    <Share2 className="w-6 h-6 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Product Details Tabs */}
            <div className="border-t border-gray-200">
              <div className="flex border-b border-gray-200">
                <button
                  onClick={() => setSelectedTab('description')}
                  className={`px-6 py-4 font-medium ${
                    selectedTab === 'description'
                      ? 'text-indigo-600 border-b-2 border-indigo-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  توضیحات
                </button>
                <button
                  onClick={() => setSelectedTab('features')}
                  className={`px-6 py-4 font-medium ${
                    selectedTab === 'features'
                      ? 'text-indigo-600 border-b-2 border-indigo-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  ویژگی‌ها
                </button>
                <button
                  onClick={() => setSelectedTab('reviews')}
                  className={`px-6 py-4 font-medium ${
                    selectedTab === 'reviews'
                      ? 'text-indigo-600 border-b-2 border-indigo-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  نظرات ({product.reviews})
                </button>
              </div>
              
              <div className="p-8">
                {selectedTab === 'description' && (
                  <div className="prose max-w-none">
                    <p className="text-gray-700 leading-relaxed">
                      {product.description}
                    </p>
                    <h3 className="text-xl font-bold text-gray-900 mt-6 mb-4">مشخصات فنی</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <li className="flex">
                        <span className="text-gray-500 w-32">برند:</span>
                        <span className="font-medium">{product.brand}</span>
                      </li>
                      <li className="flex">
                        <span className="text-gray-500 w-32">دسته‌بندی:</span>
                        <span className="font-medium">{product.category}</span>
                      </li>
                      <li className="flex">
                        <span className="text-gray-500 w-32">رنگ:</span>
                        <span className="font-medium">مشکی</span>
                      </li>
                      <li className="flex">
                        <span className="text-gray-500 w-32">نوع نوک:</span>
                        <span className="font-medium">0.7 میلی‌متر</span>
                      </li>
                    </ul>
                  </div>
                )}
                
                {selectedTab === 'features' && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">ویژگی‌های محصول</h3>
                    <ul className="space-y-3">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <svg className="w-5 h-5 text-green-500 ml-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {selectedTab === 'reviews' && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold text-gray-900">نظرات کاربران</h3>
                      <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                        ثبت نظر
                      </button>
                    </div>
                    
                    <div className="space-y-6">
                      {[1, 2, 3].map((review) => (
                        <MotionDiv
                          key={review}
                          className="border-b border-gray-200 pb-6 last:border-0 last:pb-0"
                          whileHover={{ x: 5 }}
                        >
                          <div className="flex items-center mb-3">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-5 h-5 ${
                                    i < 4 ? 'text-amber-400 fill-current' : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="mr-3 font-medium text-gray-900">محمد رضایی</span>
                            <span className="mr-auto text-gray-500 text-sm">۱۴۰۴/۰۶/۱۵</span>
                          </div>
                          <p className="text-gray-700">
                            خودکار بسیار باکیفیت و روان هست. نوکش دقیق و جوهرش به سرعت خشک می‌شود. 
                            برای کارهای روزانه و نوشتارهای طولانی بسیار مناسب است.
                          </p>
                        </MotionDiv>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Product Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg flex items-start">
              <div className="bg-indigo-100 p-3 rounded-full mr-4">
                <Truck className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">ارسال سریع</h3>
                <p className="text-gray-600 text-sm">تحویل در کمتر از ۲۴ ساعت</p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg flex items-start">
              <div className="bg-green-100 p-3 rounded-full mr-4">
                <ShieldCheck className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">ضمانت کیفیت</h3>
                <p className="text-gray-600 text-sm">ضمانت بازگشت وجه تا ۷ روز</p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg flex items-start">
              <div className="bg-amber-100 p-3 rounded-full mr-4">
                <Clock className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">پشتیبانی ۲۴ ساعته</h3>
                <p className="text-gray-600 text-sm">پاسخگویی در تمام ساعات</p>
              </div>
            </div>
          </div>
          
          {/* Product Guarantees */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 my-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">تضمین‌های نیما تحریر</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start p-4 bg-white rounded-xl">
                <Package className="w-8 h-8 text-indigo-600 ml-4 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">ارسال رایگان</h3>
                  <p className="text-gray-600">برای خریدهای بالای ۵۰۰ هزار تومان در سراسر کشور</p>
                </div>
              </div>
              <div className="flex items-start p-4 bg-white rounded-xl">
                <RotateCcw className="w-8 h-8 text-indigo-600 ml-4 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">۷ روز ضمانت بازگشت</h3>
                  <p className="text-gray-600">امکان بازگشت کالا تا ۷ روز پس از دریافت</p>
                </div>
              </div>
              <div className="flex items-start p-4 bg-white rounded-xl">
                <ShieldCheck className="w-8 h-8 text-indigo-600 ml-4 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">ضمانت اصالت کالا</h3>
                  <p className="text-gray-600">تمامی محصولات اصل و دارای گارانتی هستند</p>
                </div>
              </div>
              <div className="flex items-start p-4 bg-white rounded-xl">
                <Clock className="w-8 h-8 text-indigo-600 ml-4 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">پشتیبانی ۲۴ ساعته</h3>
                  <p className="text-gray-600">تیم پشتیبانی ما همیشه آماده کمک به شماست</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Related Products */}
          <div className="bg-white rounded-3xl shadow-xl p-8 mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">محصولات مرتبط</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((item) => (
                <MotionDiv
                  key={item}
                  className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
                  whileHover={{ y: -5 }}
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={`https://images.unsplash.com/photo-1627982808280-aa10a278c5bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80&random=${item}`}
                      alt={`محصول مرتبط ${item}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">خودکار روان نویس {item}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-red-600 font-bold">۱۲,۰۰۰ تومان</span>
                      <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                        <ShoppingCart className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </MotionDiv>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}