"use client";

import { useEffect, useState, useRef } from "react";
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  link?: string;
  cta_text?: string;
}

interface ProductSliderProps {
  title?: string;
}

export default function ProductSlider({ title }: ProductSliderProps) {
  const axiosPrivate = useAxiosPrivate();
  const [slides, setSlides] = useState<Slide[]>([]);
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const res = await axiosPrivate.get<Slide[]>(`/sliders`);
        setSlides(res.data);
      } catch (err) {
        console.error("خطا در دریافت تصاویر:", err);
        // Fallback slides for demonstration
        setSlides([
          {
            id: 1,
            image: "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            title: "تخفیف ویژه تابستان",
            subtitle: "تا ۵۰٪ تخفیف روی تمام محصولات نوشت‌افزار",
            link: "/products",
            cta_text: "همین حالا خرید کن"
          },
          {
            id: 2,
            image: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            title: "پک‌های ویژه دانش‌آموزی",
            subtitle: "کامل‌ترین مجموعه لوازم‌التحریر برای مدرسه",
            link: "/products",
            cta_text: "مشاهده پک‌ها"
          },
          {
            id: 3,
            image: "https://images.unsplash.com/photo-1629367494173-c78a56567877?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            title: "جدیدترین محصولات",
            subtitle: "معرفی جدیدترین لوازم‌التحریر با کیفیت بالا",
            link: "/products/new",
            cta_text: "مشاهده جدیدترین‌ها"
          }
        ]);
      }
    };
    fetchSlides();
  }, [axiosPrivate]);

  useEffect(() => {
    if (slides.length === 0) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [slides]);

  const goToSlide = (index: number) => setCurrent(index);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();
    touchStartX.current = null;
  };

  if (slides.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500">
        در حال بارگذاری تصاویر...
      </div>
    );
  }

  return (
    <div className="relative will-change-auto mx-auto mt-10 select-none">
      <div
        className="relative overflow-hidden rounded-3xl shadow-2xl h-[250px] md:h-[420px] bg-black"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence>
          {slides.map((slide, index) =>
            index === current ? (
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
                className="absolute top-0 left-0 w-full h-full"
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover rounded-3xl"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent rounded-3xl" />

                {/* Fixed title on image */}
                {title && (
                  <div className="absolute top-3 right-3 text-right">
                    <h2 className="text-xl md:text-2xl font-extrabold text-white drop-shadow-sm">
                      {title}
                    </h2>
                  </div>
                )}

                {/* Dynamic text for each slide */}
                <div className="absolute top-1/2 left-6 md:left-12 -translate-y-1/2 text-white max-w-[65%]">
                  <motion.h2
                    key={`title-${slide.id}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="text-2xl md:text-4xl font-bold drop-shadow-2xl"
                  >
                    {slide.title}
                  </motion.h2>
                  <motion.p
                    key={`subtitle-${slide.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="mt-3 text-base md:text-lg text-gray-200 leading-relaxed"
                  >
                    {slide.subtitle}
                  </motion.p>
                  {slide.link && (
                    <motion.div
                      key={`btn-${slide.id}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.6 }}
                    >
                      <Link
                        href={slide.link}
                        className="inline-block mt-5 px-6 py-2.5 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 hover:opacity-90 text-white text-sm md:text-base font-semibold rounded-full shadow-xl transition transform hover:scale-110"
                      >
                        {slide.cta_text || "مشاهده محصول"}
                      </Link>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ) : null
          )}
        </AnimatePresence>

        {/* Previous/Next buttons */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-3 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/40 p-3 rounded-full transition transform hover:scale-110 shadow-lg"
          aria-label="اسلاید قبلی"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-3 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/40 p-3 rounded-full transition transform hover:scale-110 shadow-lg"
          aria-label="اسلاید بعدی"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full border border-white shadow-md transition-all duration-300 ${
              current === index
                ? "bg-gradient-to-r from-purple-500 to-pink-500 scale-125"
                : "bg-white/40"
            }`}
            aria-label={`رفتن به اسلاید ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}