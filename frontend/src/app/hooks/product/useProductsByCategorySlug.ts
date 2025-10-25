"use client";
import { useEffect, useState } from "react";
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";
import { Product } from "@/app/models/Product";

export default function useProductsByCategorySlug(categorySlug: string) {
  const axiosPrivate = useAxiosPrivate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      if (!categorySlug) return;
      
      try {
        setLoading(true);
        setError(null);
        // استفاده از endpoint جدید
        const res = await axiosPrivate.get<Product[]>(`/products/category/${categorySlug}`);
        if (isMounted) {
          setProducts(res.data);
        }
      } catch (err) {
        console.error("خطا در دریافت محصولات دسته‌بندی:", err);
        if (isMounted) {
          setError("خطا در دریافت محصولات");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, [axiosPrivate, categorySlug]);

  return { products, loading, error };
}