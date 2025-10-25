"use client";
import { useEffect, useState } from "react";
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  image_url: string;
  created_at: string;
  author: string;
  read_time: string;
}

export default function useBlogPosts() {
  const axiosPrivate = useAxiosPrivate();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        // In a real implementation, this would fetch from your API
        // const res = await axiosPrivate.get<BlogPost[]>("/blog/posts");
        // For now, we'll use mock data
        const mockData: BlogPost[] = [
          {
            id: 1,
            title: "راهنمای خرید بهترین دفتر",
            excerpt: "چه دفتری برای چه مقطعی تحصیلی مناسب‌تر است؟",
            content: "انتخاب دفتر مناسب یکی از مهم‌ترین تصمیمات برای دانش‌آموزان و دانشجویان است. در این مقاله به بررسی انواع دفتر و کاربرد هر کدام می‌پردازیم.",
            image_url: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            created_at: "۱۴۰۴/۰۶/۱۵",
            author: "نیما شاپ",
            read_time: "۵ دقیقه"
          },
          {
            id: 2,
            title: "۵ خودکار برتر سال ۲۰۲۵",
            excerpt: "معرفی بهترین برندها برای دانش‌آموزان و دانشجویان",
            content: "در این مقاله به معرفی ۵ خودکار برتر سال ۲۰۲۵ می‌پردازیم که انتخاب آنها می‌تواند تجربه نوشتاری شما را بهبود بخشد.",
            image_url: "https://images.unsplash.com/photo-1595028971933-ef39ff324c3d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            created_at: "۱۴۰۴/۰۶/۱۰",
            author: "نیما شاپ",
            read_time: "۷ دقیقه"
          },
          {
            id: 3,
            title: "ترفندهای استفاده از ماژیک هایلایتر",
            excerpt: "چطور نکات مهم درس را بهتر یاد بگیریم",
            content: "استفاده صحیح از ماژیک هایلایتر می‌تواند به شما در یادگیری بهتر و سریع‌تر کمک کند. در این مقاله ترفندهای مفیدی ارائه می‌دهیم.",
            image_url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            created_at: "۱۴۰۴/۰۶/۰۵",
            author: "نیما شاپ",
            read_time: "۴ دقیقه"
          }
        ];
        
        if (isMounted) {
          setPosts(mockData);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError("خطا در دریافت مقالات");
          console.error("خطا در دریافت مقالات:", err);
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

  return { posts, loading, error };
}