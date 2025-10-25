"use client";

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowRight, Edit, Trash2, Eye, Calendar, Package, DollarSign, Tag, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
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
      return { text: 'موجودی کم', color: 'text-orange-600 bg-orange-50', icon: AlertTriangle };
    }
    return { text: 'موجود', color: 'text-green-600 bg-green-50', icon: CheckCircle };
  };

  const getDiscountPercentage = () => {
    if (product?.discount_price && product?.price) {
      const discount = ((product.price - product.discount_price) / product.price) * 100;
      return Math.round(discount);
    }
    return 0;
  };

  // Function to safely render tags
  const renderTags = () => {
    if (!product?.tags) return null;
    
    // Check if tags is a string or array
    let tagsArray: string[] = [];
    if (typeof product.tags === 'string') {
      tagsArray = product.tags.split(',');
    } else if (Array.isArray(product.tags)) {
      tagsArray = product.tags;
    } else {
      return null;
    }
    
    return (
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Tag size={20} />
          تگ‌ها
        </h3>
        <div className="flex flex-wrap gap-2">
          {tagsArray.map((tag, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm"
            >
              {typeof tag === 'string' ? tag.trim() : String(tag)}
            </span>
          ))}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          <p className="text-gray-600">در حال بارگذاری اطلاعات محصول...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <Package className="mx-auto h-16 w-16 text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">محصول یافت نشد</h3>
        <p className="text-gray-500 mb-4">محصول مورد نظر در پایگاه داده موجود نیست.</p>
        <Link 
          href="/admin/products"
          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
        >
          بازگشت به لیست محصولات
        </Link>
      </div>
    );
  }

  const stockStatus = getStockStatus(product.stock);
  const StockIcon = stockStatus.icon;
  const discountPercentage = getDiscountPercentage();

  return (
    <div className="space-y-6">
      {/* هدر */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="text-gray-600 hover:text-gray-800"
          >
            <ArrowRight size={24} />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">👁️ جزئیات محصول</h1>
        </div>
        
        <div className="flex gap-2">
          <Link
            href={`/admin/products/${product.id}/edit`}
            className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 flex items-center gap-2"
          >
            <Edit size={16} />
            ویرایش
          </Link>
          <button
            onClick={() => setDeleteConfirm(true)}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center gap-2"
          >
            <Trash2 size={16} />
            حذف
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ستون اصلی - اطلاعات محصول */}
        <div className="lg:col-span-2 space-y-6">
          {/* اطلاعات اصلی */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">اطلاعات اصلی محصول</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-500">عنوان محصول</label>
                <p className="text-lg text-gray-900">{product.title}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-500">کد محصول</label>
                <p className="text-lg text-gray-900">{product.sku || 'ندارد'}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-500">اسلاگ</label>
                <p className="text-lg text-gray-900">{product.slug}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-500">برند</label>
                <p className="text-lg text-gray-900">{product.brand || 'بدون برند'}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-500">وزن</label>
                <p className="text-lg text-gray-900">{product.weight ? `${product.weight} گرم` : 'ندارد'}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-500">ابعاد</label>
                <p className="text-lg text-gray-900">{product.dimensions || 'ندارد'}</p>
              </div>
            </div>
          </div>

          {/* توضیحات */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">توضیحات</h3>
            
            {product.short_description && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-500 mb-2">توضیحات کوتاه</label>
                <p className="text-gray-700">{product.short_description}</p>
              </div>
            )}
            
            {product.description && (
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-2">توضیحات کامل</label>
                <div className="text-gray-700 whitespace-pre-wrap">{product.description}</div>
              </div>
            )}
          </div>

          {/* SEO */}
          {(product.meta_title || product.meta_description || product.meta_keywords) && (
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">تنظیمات SEO</h3>
              
              <div className="space-y-4">
                {product.meta_title && (
                  <div>
                    <label className="block text-sm font-medium text-gray-500">عنوان SEO</label>
                    <p className="text-gray-700">{product.meta_title}</p>
                  </div>
                )}
                
                {product.meta_description && (
                  <div>
                    <label className="block text-sm font-medium text-gray-500">توضیحات SEO</label>
                    <p className="text-gray-700">{product.meta_description}</p>
                  </div>
                )}
                
                {product.meta_keywords && (
                  <div>
                    <label className="block text-sm font-medium text-gray-500">کلیدواژه‌های SEO</label>
                    <p className="text-gray-700">{product.meta_keywords}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* سایدبار */}
        <div className="space-y-6">
          {/* تصویر محصول */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">تصویر محصول</h3>
            <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
              {product.image_url ? (
                <img
                  src={product.image_url}
                  alt={product.title}
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <div className="text-center text-gray-500">
                  <Package size={48} className="mx-auto mb-2" />
                  <p>بدون تصویر</p>
                </div>
              )}
            </div>
          </div>

          {/* آمار کلیدی */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">آمار کلیدی</h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <DollarSign className="text-green-600" size={20} />
                <div>
                  <p className="text-sm text-gray-500">قیمت</p>
                  <p className="font-semibold">{formatPrice(product.price)}</p>
                  {product.discount_price && (
                    <p className="text-sm text-green-600">تخفیف: {formatPrice(product.discount_price)}</p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Package className="text-blue-600" size={20} />
                <div>
                  <p className="text-sm text-gray-500">موجودی</p>
                  <p className={`font-semibold ${
                    product.stock > 10 ? 'text-green-600' : 
                    product.stock > 0 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {product.stock} عدد
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Eye className="text-purple-600" size={20} />
                <div>
                  <p className="text-sm text-gray-500">وضعیت</p>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    product.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {product.status === 'active' ? 'فعال' : 'غیرفعال'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* تگ‌ها */}
          {renderTags()}

          {/* تاریخ‌ها */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Calendar size={20} />
              اطلاعات زمانی
            </h3>
            
            <div className="space-y-3">
              {product.created_at && (
                <div>
                  <p className="text-sm text-gray-500">تاریخ ایجاد</p>
                  <p className="text-gray-900">{formatDate(product.created_at)}</p>
                </div>
              )}
              
              {product.updated_at && (
                <div>
                  <p className="text-sm text-gray-500">آخرین بروزرسانی</p>
                  <p className="text-gray-900">{formatDate(product.updated_at)}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* مودال تایید حذف */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">تایید حذف</h3>
            <p className="text-gray-500 mb-6">
              آیا از حذف محصول "{product.title}" اطمینان دارید؟ این عمل قابل بازگردانی نیست.
            </p>
            <div className="flex gap-4">
              <button
                onClick={handleDelete}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                حذف
              </button>
              <button
                onClick={() => setDeleteConfirm(false)}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}