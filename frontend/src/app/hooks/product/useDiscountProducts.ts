



"use client";
import { useEffect, useState } from "react";
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";
import { Product } from "@/app/models/Product";


export default function useLatestProducts() {
  const axiosPrivate = useAxiosPrivate();
  const [discounts, setdiscounts] = useState<Product[]>([]);
  const [loadingDiscounts, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const res = await axiosPrivate.get<Product[]>("/products/discounts");
        if (isMounted) {
          setdiscounts(res.data);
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
  }, [axiosPrivate]);

  return { discounts, loadingDiscounts };
}
