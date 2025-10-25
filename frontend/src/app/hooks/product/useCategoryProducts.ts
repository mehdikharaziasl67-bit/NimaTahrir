"use client";
import { useEffect, useState } from "react";
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";
import { Product } from "@/app/models/Product";

export default function useCategoryProducts(categoryId: number) {
  const axiosPrivate = useAxiosPrivate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        // This would fetch products by category in a real implementation
        // const res = await axiosPrivate.get<Product[]>(`/products/category/${categoryId}`);
        // For now, we'll use mock data
        const mockData: Product[] = [
          {
            id: 1,
            category_id: categoryId,
            title: "خودکار پنتر مشکی",
            slug: "pen-penstar-black",
            description: "خودکار با کیفیت بالا برای نوشتار روان",
            image_url: "https://images.unsplash.com/photo-1627982808280-aa10a278c5bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            price: 15000,
            discount_price: 10,
            stock: 50,
            status: 'active',
            is_active: true,
            created_at: "2025-09-14",
            updated_at: "2025-09-14"
          },
          {
            id: 2,
            category_id: categoryId,
            title: "دفترچه طراحی",
            slug: "sketchbook-design",
            description: "دفترچه با کاغذ باکیفیت برای طراحی",
            image_url: "https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            price: 45000,
            stock: 30,
            status: 'active',
            is_active: true,
            created_at: "2025-09-14",
            updated_at: "2025-09-14"
          },
          {
            id: 3,
            category_id: categoryId,
            title: "ماژیک هایلایتر",
            slug: "highlighter-marker",
            description: "ماژیک هایلایتر با رنگ‌های متنوع",
            image_url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            price: 25000,
            discount_price: 15,
            stock: 100,
            status: 'active',
            is_active: true,
            created_at: "2025-09-14",
            updated_at: "2025-09-14"
          },
          {
            id: 4,
            category_id: categoryId,
            title: "کیف مدرسه",
            slug: "school-bag",
            description: "کیف مدرسه مقاوم با طراحی زیبا",
            image_url: "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            price: 120000,
            stock: 20,
            status: 'active',
            is_active: true,
            created_at: "2025-09-14",
            updated_at: "2025-09-14"
          }
        ];
        
        if (isMounted) {
          setProducts(mockData);
        }
      } catch (err) {
        console.error("خطا در دریافت محصولات دسته‌بندی:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, [axiosPrivate, categoryId]);

  return { products, loading };
}