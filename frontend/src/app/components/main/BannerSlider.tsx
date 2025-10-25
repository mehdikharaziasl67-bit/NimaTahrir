"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Pause, Star } from "lucide-react";
import Link from "next/link";
import useBannerSliders from "@/app/hooks/useBannerSliders";

interface BannerSlide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  link?: string;
  cta_text?: string;
  badge?: string;
  order?: number;
  rating?: number;
  price?: string;
  discount_price?: string;
}

const BannerSlider = () => {
  const { sliders: slides, loading, error } = useBannerSliders();
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const touchStartX = useRef<number | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Auto slide functionality
  useEffect(() => {
    if (slides.length === 0 || !isPlaying) return;
    
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [slides, isPlaying]);

  const goToSlide = (index: number) => setCurrent(index);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  const toggleAutoplay = () => {
    setIsPlaying(!isPlaying);
  };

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

  // Render star ratings
  const renderRating = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
          />
        ))}
        <span className="text-sm text-gray-200 mr-1">{rating}</span>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="relative will-change-auto mx-auto select-none rounded-3xl overflow-hidden shadow-2xl h-[280px] md:h-[500px] bg-gradient-to-br from-indigo-900 to-purple-800 animate-pulse">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative will-change-auto mx-auto select-none rounded-3xl overflow-hidden shadow-2xl h-[280px] md:h-[500px] bg-gradient-to-br from-red-900 to-red-800 flex items-center justify-center">
        <div className="text-center text-white">
          <p className="text-xl font-bold mb-2">خطا در بارگذاری اسلایدرها</p>
          <p className="text-gray-200">در حال نمایش محتوای پیش‌فرض</p>
        </div>
      </div>
    );
  }

  if (slides.length === 0) {
    return (
      <div className="relative will-change-auto mx-auto select-none rounded-3xl overflow-hidden shadow-2xl h-[280px] md:h-[500px] bg-gradient-to-br from-indigo-900 to-purple-800 flex items-center justify-center">
        <div className="text-center text-white">
          <p className="text-xl font-bold">اسلایدری موجود نیست</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative will-change-auto mx-auto select-none rounded-3xl overflow-hidden shadow-2xl group w-full">
      <div
        className="relative overflow-hidden h-[280px] md:h-[500px] bg-gradient-to-br from-indigo-900 to-purple-800"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Decorative elements - constrained to prevent overflow */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20 overflow-hidden">
          <div className="absolute top-10 left-10 w-32 h-32 md:w-64 md:h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 md:w-64 md:h-64 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
        </div>
        
        <AnimatePresence mode="wait">
          {slides.map((slide, index) =>
            index === current ? (
              <motion.div
                key={slide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute top-0 left-0 w-full h-full"
              >
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                
                {/* Badge */}
                {slide.badge && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                    className="absolute top-6 right-6 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2"
                  >
                    <span className="relative">
                      <span className="absolute -inset-1 bg-amber-400 rounded-full blur opacity-50 animate-pulse"></span>
                      {slide.badge}
                    </span>
                  </motion.div>
                )}
                
                {/* Content */}
                <div className="absolute top-1/2 left-6 md:left-16 -translate-y-1/2 text-white max-w-[60%]">
                  <motion.h2
                    key={`title-${slide.id}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="text-2xl md:text-5xl font-bold drop-shadow-2xl leading-tight"
                  >
                    {slide.title}
                  </motion.h2>
                  <motion.p
                    key={`subtitle-${slide.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="mt-3 text-base md:text-xl text-gray-200 leading-relaxed"
                  >
                    {slide.subtitle}
                  </motion.p>
                  
                  {/* Rating and Price */}
                  <div className="mt-4 flex items-center gap-4">
                    {slide.rating && renderRating(slide.rating)}
                    {slide.price && (
                      <div className="flex items-center gap-2">
                        {slide.discount_price ? (
                          <>
                            <span className="text-red-400 line-through text-sm">{slide.price}</span>
                            <span className="text-xl font-bold text-yellow-400">{slide.discount_price}</span>
                          </>
                        ) : (
                          <span className="text-xl font-bold text-yellow-400">{slide.price}</span>
                        )}
                      </div>
                    )}
                  </div>
                  
                  {slide.link && (
                    <motion.div
                      key={`btn-${slide.id}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.6 }}
                    >
                      <Link
                        href={slide.link || "#"}
                        className="inline-block mt-6 px-8 py-3.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 text-white text-sm md:text-base font-bold rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl relative overflow-hidden group"
                      >
                        <span className="relative z-10">{slide.cta_text || "مشاهده محصول"}</span>
                        <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent w-0 group-hover:w-full transition-all duration-500"></span>
                      </Link>
                    </motion.div>
                  )}
                </div>
                
                {/* Floating decorative elements - constrained to prevent overflow */}
                <div className="absolute bottom-10 right-10 w-16 h-16 md:w-24 md:h-24 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 animate-float"></div>
                <div className="absolute top-20 right-1/4 md:right-1/3 w-12 h-12 md:w-16 md:h-16 rounded-full bg-purple-500/20 backdrop-blur-sm border border-purple-300/30 animate-float animation-delay-1000"></div>
              </motion.div>
            ) : null
          )}
        </AnimatePresence>

        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/30 backdrop-blur-md hover:bg-black/50 p-4 rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg z-10 group hidden md:block opacity-0 group-hover:opacity-100"
          aria-label="اسلاید قبلی"
        >
          <ChevronLeft className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/30 backdrop-blur-md hover:bg-black/50 p-4 rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg z-10 group hidden md:block opacity-0 group-hover:opacity-100"
          aria-label="اسلاید بعدی"
        >
          <ChevronRight className="w-6 h-6 text-white group-hover:-translate-x-1 transition-transform" />
        </button>
        
        {/* Mobile navigation buttons - always visible on mobile */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/30 backdrop-blur-md hover:bg-black/50 p-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg z-10 md:hidden"
          aria-label="اسلاید قبلی"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/30 backdrop-blur-md hover:bg-black/50 p-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg z-10 md:hidden"
          aria-label="اسلاید بعدی"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Slide indicators and autoplay control */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full border border-white transition-all duration-300 ${
                current === index
                  ? "bg-gradient-to-r from-indigo-400 to-purple-400 scale-125"
                  : "bg-white/40"
              }`}
              aria-label={`رفتن به اسلاید ${index + 1}`}
            />
          ))}
        </div>
        
        <button
          onClick={toggleAutoplay}
          className="p-2 bg-black/30 backdrop-blur-md rounded-full hover:bg-black/50 transition-all duration-300 group hidden md:block"
          aria-label={isPlaying ? "توقف اسلاید خودکار" : "شروع اسلاید خودکار"}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
          ) : (
            <Play className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
          )}
        </button>
      </div>
    </div>
  );
};

export default BannerSlider;