/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars, react-hooks/exhaustive-deps, react/no-unescaped-entities */
"use client";

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowRight, Edit, Trash2, Eye, Calendar, Package, DollarSign, Tag, AlertTriangle, CheckCircle, XCircle, Star, TrendingUp, Award } from 'lucide-react';
import useAdminProducts from '@/app/hooks/admin/useAdminProducts';
import { useAdminApi } from '@/app/hooks/admin/useAdminApi';
import { Product } from '@/app/models/Product';
import Link from 'next/link';

export default function ProductDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;
  const { adminApi } = useAdminApi();
  const { deleteProduct } = useAdminProducts();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!adminApi) {
        console.warn('⚠️ adminApi برای دریافت جزئیات محصول آماده نیست');
        return;
      }
      
      try {
        console.log('🔍 دریافت جزئیات محصول:', productId);
        const response = await adminApi.get<Product>(`/admin/products/${productId}`);
        setProduct(response.data);
        console.log('✅ جزئیات محصول دریافت شد');
      } catch (error) {
        console.error('❌ خطا در دریافت اطلاعات محصول:', error);
        router.push('/admin/products');
      } finally {
        setLoading(false);
      }
    };

    if (productId && adminApi) {
      fetchProduct();
    }
  }, [productId, adminApi, router]);

  const handleDelete = async () => {
    if (product) {
      const success = await deleteProduct(product.id);
      if (success) {
        router.push('/admin/products');
      }
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fa-IR', {
      year: 'numeric',
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStockStatus = (stock: number) => {
    if (stock === 0) {
      return { text: 'ناموجود', color: 'text-red-600 bg-red-50', icon: XCircle };
    } else if (stock <= 5) {
      return { text: 'موجودی کم - نیاز به تجدید انبار', color: 'text-orange-600 bg-orange-50', icon: AlertTriangle };
    } else if (stock <= 20) {
      return { text: 'موجودی متوسط', color: 'text-yellow-600 bg-yellow-50', icon: Package };
    }
    return { text: 'موجودی مناسب - در انبار کافی', color: 'text-green-600 bg-green-50', icon: CheckCircle };
  };

  const getDiscountPercentage = () => {
    if (product?.discount_price && product?.price) {
      const discount = ((product.price - product.discount_price) / product.price) * 100;
      return Math.round(discount);
    }
    return 0;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600"></div>
          <div className="flex flex-col items-center gap-2">
            <p className="text-lg font-medium text-gray-700">در حال بارگذاری اطلاعات محصول...</p>
            <p className="text-sm text-gray-500">لطفاً صبر کنید</p>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-16">
        <div className="max-w-md mx-auto">
          <Package className="mx-auto h-20 w-20 text-gray-400 mb-6" />
          <h3 className="text-xl font-bold text-gray-900 mb-3">محصول یافت نشد</h3>
          <p className="text-gray-600 mb-6">
            متأسفانه محصول مورد نظر شما در پایگاه داده موجود نیست یا ممکن است حذف شده باشد.
          </p>
          <div className="flex gap-3 justify-center">
            <Link 
              href="/admin/products"
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors duration-200 flex items-center gap-2"
            >
              <ArrowRight size={18} />
              بازگشت به لیست محصولات
            </Link>
            <button
              onClick={() => router.back()}
              className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors duration-200"
            >
              بازگشت
            </button>
          </div>
        </div>
      </div>
    );
  }

  const stockStatus = getStockStatus(product.stock);
  const StockIcon = stockStatus.icon;
  const discountPercentage = getDiscountPercentage();

  return (
    <div className="space-y-8">
      {/* هدر گرادیانی با جزئیات */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 rounded-xl p-8 text-white shadow-xl">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-6">
            <button
              onClick={() => router.back()}
              className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-all duration-200"
            >
              <ArrowRight size={24} />
            </button>
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Eye size={28} />
                <h1 className="text-3xl font-bold">جزئیات کامل محصول</h1>
              </div>
              <h2 className="text-xl text-white/90 mb-2">{product.title}</h2>
              <div className="flex items-center gap-4 text-white/80">
                <span className="flex items-center gap-1">
                  <Package size={16} />
                  کد محصول: {product.sku || 'ندارد'}
                </span>
                {product.brand && (
                  <span className="flex items-center gap-1">
                    <Award size={16} />
                    برند: {product.brand}
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Link
              href={`/admin/products/${product.id}/edit`}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg transition-colors duration-200 flex items-center gap-2 shadow-lg"
            >
              <Edit size={18} />
              ویرایش محصول
            </Link>
            <button
              onClick={() => setDeleteConfirm(true)}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg transition-colors duration-200 flex items-center gap-2 shadow-lg"
            >
              <Trash2 size={18} />
              حذف محصول
            </button>
          </div>
        </div>
      </div>

      {/* وضعیت و آمار سریع */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-lg ${stockStatus.color}`}>
              <StockIcon size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">وضعیت انبار</p>
              <p className="font-bold text-gray-900">{stockStatus.text}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-green-50 text-green-600">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">قیمت فعلی</p>
              <p className="font-bold text-gray-900">{formatPrice(product.discount_price || product.price)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-lg ${product.is_active ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
              <Eye size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">وضعیت نمایش</p>
              <p className="font-bold text-gray-900">{product.is_active ? 'فعال و قابل مشاهده' : 'غیرفعال و مخفی'}</p>
            </div>
          </div>
        </div>

        {discountPercentage > 0 && (
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-red-50 text-red-600">
                <Tag size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">درصد تخفیف</p>
                <p className="font-bold text-red-600">%{discountPercentage}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* ستون اصلی */}
        <div className="xl:col-span-2 space-y-8">
          {/* اطلاعات اصلی */}
          <div className="bg-white shadow-lg rounded-xl p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                <Package size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">اطلاعات کلی و مشخصات فنی</h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <label className="block text-sm font-semibold text-gray-600 mb-1">عنوان کامل محصول</label>
                  <p className="text-lg font-medium text-gray-900">{product.title}</p>
                </div>
                
                <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <label className="block text-sm font-semibold text-gray-600 mb-1">کد یکتای محصول (SKU)</label>
                  <p className="text-lg text-gray-900 font-mono bg-white px-3 py-2 rounded border">{product.sku || 'کد تعریف نشده'}</p>
                </div>
                
                <div className="p-4 bg-gray-50 rounded-lg">
                  <label className="block text-sm font-semibold text-gray-600 mb-1">اسلاگ URL</label>
                  <p className="text-lg font-mono text-blue-600 bg-blue-50 px-3 py-2 rounded-md border border-blue-200">{product.slug}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <label className="block text-sm font-semibold text-gray-600 mb-1">برند تولیدکننده</label>
                  <p className="text-lg text-gray-900">{product.brand || 'برند مشخص نشده'}</p>
                </div>
                
                <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <label className="block text-sm font-semibold text-gray-600 mb-1">وزن محصول</label>
                  <p className="text-lg text-gray-900">{product.weight ? `${product.weight} گرم` : 'وزن ثبت نشده'}</p>
                </div>
                
                <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <label className="block text-sm font-semibold text-gray-600 mb-1">ابعاد و اندازه</label>
                  <p className="text-lg text-gray-900">{product.dimensions || 'ابعاد ثبت نشده'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* قیمت و اطلاعات مالی */}
          <div className="bg-white shadow-lg rounded-xl p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                <DollarSign size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">اطلاعات قیمت و تخفیف</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                <label className="block text-sm font-semibold text-green-700 mb-2">قیمت اصلی محصول</label>
                <p className="text-2xl font-bold text-green-800">{formatPrice(product.price)}</p>
              </div>
              
              {product.discount_price && (
                <div className="p-6 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl border border-red-200">
                  <label className="block text-sm font-semibold text-red-700 mb-2">قیمت تخفیف‌خورده</label>
                  <p className="text-2xl font-bold text-red-800">{formatPrice(product.discount_price)}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-bold">
                      %{discountPercentage} تخفیف
                    </span>
                    <span className="text-sm text-gray-600">
                      صرفه‌جویی: {formatPrice(product.price - product.discount_price)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* توضیحات */}
          <div className="bg-white shadow-lg rounded-xl p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Eye size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">توضیحات و جزئیات محصول</h3>
            </div>
            
            {product.short_description && (
              <div className="mb-6 p-6 bg-blue-50 rounded-xl border border-blue-200">
                <label className="block text-sm font-semibold text-blue-700 mb-3">خلاصه توضیحات</label>
                <p className="text-gray-800 leading-relaxed">{product.short_description}</p>
              </div>
            )}
            
            {product.description && (
              <div className="p-6 bg-gray-50 rounded-xl border border-gray-200">
                <label className="block text-sm font-semibold text-gray-700 mb-3">توضیحات کامل و تفصیلی</label>
                <div className="text-gray-800 leading-relaxed whitespace-pre-wrap prose max-w-none">
                  {product.description}
                </div>
              </div>
            )}
          </div>

          {/* تنظیمات سئو */}
          {(product.meta_title || product.meta_description || product.meta_keywords) && (
            <div className="bg-white shadow-lg rounded-xl p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  <TrendingUp size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">تنظیمات بهینه‌سازی موتور جستجو (SEO)</h3>
              </div>
              
              <div className="space-y-6">
                {product.meta_title && (
                  <div className="p-6 bg-indigo-50 rounded-xl border border-indigo-200">
                    <label className="block text-sm font-semibold text-indigo-700 mb-2">عنوان سئو</label>
                    <p className="text-gray-800 font-medium">{product.meta_title}</p>
                  </div>
                )}
                
                {product.meta_description && (
                  <div className="p-6 bg-purple-50 rounded-xl border border-purple-200">
                    <label className="block text-sm font-semibold text-purple-700 mb-2">توضیحات سئو</label>
                    <p className="text-gray-800 leading-relaxed">{product.meta_description}</p>
                  </div>
                )}
                
                {product.meta_keywords && (
                  <div className="p-6 bg-green-50 rounded-xl border border-green-200">
                    <label className="block text-sm font-semibold text-green-700 mb-2">کلیدواژه‌های سئو</label>
                    <p className="text-gray-800">{product.meta_keywords}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* سایدبار */}
        <div className="space-y-8">
          {/* تصویر محصول */}
          <div className="bg-white shadow-lg rounded-xl p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gray-50 text-gray-600 rounded-lg">
                <Eye size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">نمایش تصویر محصول</h3>
            </div>
            <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-200 overflow-hidden">
              {product.image_url && !imageError ? (
                <img
                  src={product.image_url}
                  alt={product.title}
                  className="w-full h-full object-cover rounded-xl hover:scale-105 transition-transform duration-300"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="text-center text-gray-500 p-8">
                  <Package size={64} className="mx-auto mb-4 text-gray-400" />
                  <p className="font-medium">تصویر محصول موجود نیست</p>
                  <p className="text-sm mt-1">برای نمایش بهتر، تصویری آپلود کنید</p>
                </div>
              )}
            </div>
          </div>

          {/* آمار تفصیلی */}
          <div className="bg-white shadow-lg rounded-xl p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                <TrendingUp size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">آمار و وضعیت تفصیلی</h3>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                <DollarSign className="text-green-600 mt-1" size={20} />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-green-700">اطلاعات قیمت</p>
                  <p className="font-bold text-green-800 text-lg">{formatPrice(product.price)}</p>
                  {product.discount_price && (
                    <div className="mt-2">
                      <p className="text-sm text-green-600">💰 قیمت با تخفیف: {formatPrice(product.discount_price)}</p>
                      <p className="text-xs text-green-500">🎯 سود مشتری: {formatPrice(product.price - product.discount_price)}</p>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                <StockIcon className={stockStatus.color.split(' ')[0]} size={20} />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-blue-700">وضعیت انبار و موجودی</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="font-bold text-blue-800 text-lg">{product.stock} عدد</p>
                    <span className={`inline-flex px-3 py-1 text-xs font-bold rounded-full ${stockStatus.color}`}>
                      {stockStatus.text}
                    </span>
                  </div>
                  {product.stock <= 5 && product.stock > 0 && (
                    <p className="text-xs text-orange-600 mt-1">⚠️ موجودی در حال اتمام - سفارش مجدد ضروری</p>
                  )}
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                <Eye className="text-purple-600 mt-1" size={20} />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-purple-700">وضعیت نمایش در سایت</p>
                  <span className={`inline-flex px-3 py-1 text-xs font-bold rounded-full mt-1 ${
                    product.is_active 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {product.is_active ? '✅ فعال و قابل مشاهده توسط مشتریان' : '❌ غیرفعال و مخفی از نمایش'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* تگ‌ها */}
          {product.tags && (
            <div className="bg-white shadow-lg rounded-xl p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                  <Tag size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">برچسب‌ها و کلیدواژه‌ها</h3>
              </div>
                  <div className="flex flex-wrap gap-3">
                    {(() => {
                      const tagsArray: string[] = Array.isArray(product.tags)
                        ? product.tags
                        : (product.tags || '').toString().split(',').map(t => t.trim()).filter(Boolean);

                      return tagsArray.map((tag, index) => (
                        <span
                          key={index}
                          className="bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 px-3 py-2 rounded-lg text-sm font-medium hover:shadow-md transition-shadow duration-200 border border-orange-200"
                        >
                          🏷️ {tag}
                        </span>
                      ));
                    })()}
                  </div>
            </div>
          )}

          {/* اطلاعات زمانی */}
          <div className="bg-white shadow-lg rounded-xl p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Calendar size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">تاریخ‌ها و زمان‌بندی</h3>
            </div>
            
            <div className="space-y-4">
              {product.created_at && (
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm font-semibold text-blue-700 mb-1">📅 تاریخ ایجاد محصول</p>
                  <p className="text-blue-800 font-medium">{formatDate(product.created_at)}</p>
                </div>
              )}
              
              {product.updated_at && (
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm font-semibold text-green-700 mb-1">🔄 آخرین بروزرسانی</p>
                  <p className="text-green-800 font-medium">{formatDate(product.updated_at)}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* مودال تایید حذف */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-4">
                <Trash2 className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">حذف محصول</h3>
              <p className="text-gray-600 mb-6">
                آیا از حذف محصول <span className="font-semibold text-red-600">"{product.title}"</span> اطمینان دارید؟
                <br />
                <span className="text-sm text-red-500">⚠️ این عمل قابل بازگردانی نیست و تمام اطلاعات حذف خواهد شد.</span>
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleDelete}
                  className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors duration-200 flex items-center gap-2 font-medium"
                >
                  <Trash2 size={18} />
                  حذف قطعی
                </button>
                <button
                  onClick={() => setDeleteConfirm(false)}
                  className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors duration-200 font-medium"
                >
                  انصراف
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}