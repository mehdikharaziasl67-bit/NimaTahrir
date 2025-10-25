"use client";
import { useEffect, useState } from "react";
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";
import { Product } from "@/app/models/Product";


export default function useProducts(endpoint: string) {
  const axiosPrivate = useAxiosPrivate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const res = await axiosPrivate.get<Product[]>(endpoint);
        if (isMounted) {
          setProducts(res.data);
        }
      } catch (err) {
        console.error("خطا در دریافت محصولات:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, [axiosPrivate, endpoint]);

  return { products, loading };
}
