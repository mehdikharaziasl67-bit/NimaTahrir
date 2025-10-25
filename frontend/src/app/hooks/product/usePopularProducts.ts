

"use client";
import { useEffect, useState } from "react";
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";
import { Product } from "@/app/models/Product";


export default function usePopularProducts() {
  const axiosPrivate = useAxiosPrivate();
  const [populars, setPopulars] = useState<Product[]>([]);
  const [loadingPopular, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const res = await axiosPrivate.get<Product[]>("/products/popular");
        if (isMounted) {
          setPopulars(res.data);
        }
      } catch (err) {
        console.error("خطا در دریافت محصولات محبوب:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, [axiosPrivate]);

  return { populars, loadingPopular };
}
