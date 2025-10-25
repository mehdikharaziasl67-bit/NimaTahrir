export interface Product {
  id: number;
  category_id: number;
  title: string;
  slug: string;
  sku?: string | null;
  description?: string | null;
  short_description?: string | null;
  image_url: string;
  gallery?: string | null;
  price: number;
  discount_price?: number | null;
  stock: number;
  weight?: number | null;
  dimensions?: string | null;
  brand?: string | null;
  tags?: string | string[] | null;
  status: 'active' | 'inactive';
  is_active: boolean;  // وضعیت فعال/غیرفعال محصول
  meta_title?: string | null;
  meta_description?: string | null;
  meta_keywords?: string | null;
  created_at?: string;  // نام‌گذاری مطابق با Laravel
  updated_at?: string;  // نام‌گذاری مطابق با Laravel
}