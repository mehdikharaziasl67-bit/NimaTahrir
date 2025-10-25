"use client";
import { useEffect, useState } from "react";
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";

export interface Brand {
  id: number;
  name: string;
  description: string;
  logo_url: string;
  website?: string;
}

export default function useBrands() {
  const axiosPrivate = useAxiosPrivate();
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        // In a real implementation, this would fetch from your API
        // const res = await axiosPrivate.get<Brand[]>("/brands");
        // For now, we'll use mock data
        const mockData: Brand[] = [
          {
            id: 1,
            name: "پنتر",
            description: "برند معتبر در زمینه لوازم التحریر و خودکار",
            logo_url: "https://images.unsplash.com/photo-1585155770447-2f66e2a397b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
          },
          {
            id: 2,
            name: "فابرکاستل",
            description: "برند آلمانی با کیفیت بالا در زمینه مداد و لوازم طراحی",
            logo_url: "https://images.unsplash.com/photo-1627982808280-aa10a278c5bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
          },
          {
            id: 3,
            name: "استدیو کالکوت",
            description: "برند ایرانی تخصصی در زمینه دفترچه و لوازم دفتری",
            logo_url: "https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
          },
          {
            id: 4,
            name: "لانچر",
            description: "برند معتبر در زمینه کیف و جامدادی دانش‌آموزی",
            logo_url: "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
          }
        ];
        
        if (isMounted) {
          setBrands(mockData);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError("خطا در دریافت برندها");
          console.error("خطا در دریافت برندها:", err);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, [axiosPrivate]);

  return { brands, loading, error };
}