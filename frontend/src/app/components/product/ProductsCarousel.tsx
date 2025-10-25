"use client";

import { useRef, useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Tag,
  ShoppingCart,
  Heart,
} from "lucide-react";
import { Product } from "@/app/models/Product";
import SkeletonCard from "./SkeletonCard";

interface ProductsCarouselProps {
  title: string;
  products: Product[];
  section: "latest" | "featured" | "discounts" | "popular";
  loading?: boolean;
  autoPlay?: boolean;
  interval?: number;
}

export default function ProductsCarousel({
  title,
  products,
  section,
  loading,
  autoPlay = true,
  interval = 4000,
}: ProductsCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollDirection, setScrollDirection] = useState<'right' | 'left'>('right');

  const nextSlide = () => {
    if (containerRef.current) {
      const cardWidth = 260 + 20; // width + gap
      const newScrollLeft = containerRef.current.scrollLeft + cardWidth;
      containerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth"
      });
    }
  };

  const prevSlide = () => {
    if (containerRef.current) {
      const cardWidth = 260 + 20; // width + gap
      const newScrollLeft = containerRef.current.scrollLeft - cardWidth;
      containerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth"
      });
    }
  };

  // 🎬 Auto-Play Loop - Infinite looping
  useEffect(() => {
    if (loading || products.length === 0) return;

    const timer = setInterval(() => {
      if (containerRef.current) {
        const cardWidth = 260 + 20; // width + gap
        const maxScroll = containerRef.current.scrollWidth - containerRef.current.clientWidth;
        
        // Check if we're at the end
        if (containerRef.current.scrollLeft >= maxScroll - 10) {
          // At the end, reset to beginning
          containerRef.current.scrollTo({
            left: 0,
            behavior: "smooth"
          });
        } else if (containerRef.current.scrollLeft <= 10) {
          // At the beginning, scroll to next
          nextSlide();
        } else {
          // Continue in current direction
          if (scrollDirection === 'right') {
            prevSlide();
          } else {
            nextSlide();
          }
        }
      }
    }, interval);

    return () => clearInterval(timer);
  }, [interval, loading, products.length, scrollDirection]);

  // 🎨 استایل‌های مخصوص هر سکشن
  const sectionStyles =
    section === "latest"
      ? {
          bg: "from-sky-50 to-white",
          title: "text-sky-700",
          button: "bg-sky-500 hover:bg-sky-600",
          divider: "border-r-sky-200",
        }
      : section === "featured"
      ? {
          bg: "from-amber-50 to-white",
          title: "text-amber-700",
          button: "bg-amber-500 hover:bg-amber-600",
          divider: "border-r-amber-200",
        }
      : section === "discounts"
      ? {
          bg: "from-rose-50 to-white",
          title: "text-rose-700",
          button: "bg-rose-500 hover:bg-rose-600",
          divider: "border-r-rose-200",
        }
      : section === "popular"
      ? {
          bg: "from-emerald-50 to-white",
          title: "text-emerald-700",
          button: "bg-emerald-500 hover:bg-emerald-600",
          divider: "border-r-emerald-200",
        }
      : {
          bg: "from-gray-50 to-white",
          title: "text-gray-700",
          button: "bg-gray-500 hover:bg-gray-600",
          divider: "border-r-gray-200",
        };

  return (
    <div
      className={`relative my-8 p-5 rounded-2xl bg-gradient-to-r ${sectionStyles.bg} w-full`}
    >
      {/* عنوان بخش */}
      <h2
        className={`text-xl font-bold mb-5 ${sectionStyles.title}`}
      >
        {title}
      </h2>

      {/* اسلایدر محصولات */}
      <div className="relative">
        <div
          ref={containerRef}
          className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} className="min-w-[260px]" />
              ))
            : products.map((p, index) => (
                <div
                  key={p.id}
                  className="min-w-[260px] flex-shrink-0 relative bg-white rounded-xl p-4 flex flex-col transition-all duration-200"
                >
                  {/* برچسب تخفیف */}
                  {p.discount_price && (
                    <span className="absolute top-2 left-2 bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      % {p.discount_price}
                    </span>
                  )}

                  {/* تصویر محصول */}
                  <div className="w-full h-40 flex items-center justify-center bg-gray-50 rounded-lg overflow-hidden">
                    <img
                      src={p.image_url}
                      alt={p.title}
                      className="object-contain max-h-full"
                    />
                  </div>

                  {/* نام محصول */}
                  <h3 className="mt-3 text-base font-medium text-gray-800 line-clamp-1">
                    {p.title}
                  </h3>

                  {/* قیمت */}
                  <div className="mt-2 flex flex-col items-start gap-1">
                    {p.discount_price ? (
                      <>
                        <span className="text-gray-400 text-sm line-through">
                          {p.price.toLocaleString("fa-IR")} تومان
                        </span>
                        <span className="text-rose-600 font-bold">
                          {(
                            p.price *
                            (1 - p.discount_price / 100)
                          ).toLocaleString("fa-IR")}{" "}
                          تومان
                        </span>
                      </>
                    ) : (
                      <span className="text-rose-600 font-bold">
                        {p.price.toLocaleString("fa-IR")} تومان
                      </span>
                    )}
                  </div>

                  {/* دکمه‌ها */}
                  <div className="mt-4 flex justify-between items-center gap-2">
                    <button className={`flex-1 ${sectionStyles.button} text-white py-2 px-3 rounded-lg transition text-sm font-medium`}>
                      <ShoppingCart className="w-4 h-4 inline ml-1" /> افزودن به سبد
                    </button>
                    <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition">
                      <Heart className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                  
                  {/* Divider between cards */}
                  {index < products.length - 1 && (
                    <div className={`absolute top-0 right-0 bottom-0 w-px bg-gray-200 ${sectionStyles.divider} border-r`} />
                  )}
                </div>
              ))}
        </div>

        {/* دکمه‌های چپ و راست */}
        {!loading && products.length > 0 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute top-1/2 -left-3 -translate-y-1/2 bg-white text-gray-600 p-2 rounded-full shadow-lg border border-gray-200 hover:bg-gray-50 transition z-10 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute top-1/2 -right-3 -translate-y-1/2 bg-white text-gray-600 p-2 rounded-full shadow-lg border border-gray-200 hover:bg-gray-50 transition z-10 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}