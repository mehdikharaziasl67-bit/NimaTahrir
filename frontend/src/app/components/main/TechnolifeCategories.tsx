"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface Category {
  id: number;
  name: string;
  slug: string;
  image?: string;
}

const TechnolifeCategories = () => {
  const [categories, setCategories] = useState<Category[]>([
    { id: 1, name: "خودکار و روان‌نویس", slug: "pens", image: "https://images.unsplash.com/photo-1627982808280-aa10a278c5bc?w=150&h=150&fit=crop&crop=face" },
    { id: 2, name: "دفتر و کاغذ", slug: "notebooks", image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=150&h=150&fit=crop&crop=face" },
    { id: 3, name: "کیف و کلاسور", slug: "bags", image: "https://images.unsplash.com/photo-1627982808280-aa10a278c5bc?w=150&h=150&fit=crop&crop=face" },
    { id: 4, name: "لوازم طراحی", slug: "art-supplies", image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=150&h=150&fit=crop&crop=face" },
    { id: 5, name: "ماژیک و هایلایتر", slug: "markers", image: "https://images.unsplash.com/photo-1627982808280-aa10a278c5bc?w=150&h=150&fit=crop&crop=face" },
    { id: 6, name: "ابزار مدرسه", slug: "school-tools", image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=150&h=150&fit=crop&crop=face" },
    { id: 7, name: "رنگ و قلم", slug: "colors", image: "https://images.unsplash.com/photo-1627982808280-aa10a278c5bc?w=150&h=150&fit=crop&crop=face" },
    { id: 8, name: "لوازم دفتر", slug: "office-supplies", image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=150&h=150&fit=crop&crop=face" },
    { id: 9, name: "کتاب و جزوه", slug: "books", image: "https://images.unsplash.com/photo-1627982808280-aa10a278c5bc?w=150&h=150&fit=crop&crop=face" },
    { id: 10, name: "لوازم کامپیوتر", slug: "computer-supplies", image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=150&h=150&fit=crop&crop=face" },
  ]);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(5);
  
  // Update items to show based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsToShow(2);
      } else if (window.innerWidth < 768) {
        setItemsToShow(3);
      } else if (window.innerWidth < 1024) {
        setItemsToShow(4);
      } else {
        setItemsToShow(5);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % categories.length);
  };
  
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + categories.length) % categories.length);
  };
  
  // Get visible categories for current slide
  const visibleCategories = Array.from({ length: itemsToShow }, (_, i) => {
    const index = (currentIndex + i) % categories.length;
    return categories[index];
  });
  
  return (
    <section className="relative w-full">
      <div className="swiper swiper-initialized swiper-horizontal swiper-pointer-events swiper-rtl" id="stories">
        <div className="swiper-wrapper" style={{ transitionDuration: "0ms", transform: `translate3d(${2297.43 - (currentIndex * 208.857)}px, 0px, 0px)` }}>
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, index) => (
              <motion.div
                key={`${category.id}-${currentIndex}`}
                className="swiper-slide"
                style={{ width: "208.857px" }}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex flex-col items-center gap-3 lg:gap-5" title={category.name}>
                  <Link className="" href={`/categories/${category.slug}`}>
                    <div className="rounded-full w-[86px] h-[86px] p-[2px] lg:w-[128px] lg:h-[128px] flex items-center justify-center cursor-pointer bg-blue-500">
                      <div className="bg-white rounded-full w-[82px] h-[82px] lg:w-[124px] lg:h-[124px] flex items-center justify-center transition-all duration-300 hover:lg:w-[120px] hover:lg:h-[120px]">
                        <div className="rounded-full border border-blue-200 mx-auto w-[76px] h-[76px] lg:w-[114px] lg:h-[114px] z-100 overflow-hidden">
                          <div className="w-full relative" style={{ paddingTop: "100%" }}>
                            <div className="absolute inset-0 w-full h-full">
                              <img 
                                loading="eager" 
                                fetchPriority="high" 
                                alt={category.name}
                                src={category.image} 
                                className="responsive-image object-cover"
                                width="114" 
                                height="114"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                  <Link 
                    className="text-xs font-semiBold lg:text-base lg:font-medium text-blue-900 text-center" 
                    href={`/categories/${category.slug}`}
                  >
                    {category.name}
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      <button 
        type="button" 
        className="prev-button-custom"
        onClick={prevSlide}
      >
        <svg className="icon-arrow-right fill-gray-800 w-6 h-6">
          <use xlinkHref="#icon-arrow-right"></use>
        </svg>
      </button>
      <button 
        type="button" 
        className="next-button-custom"
        onClick={nextSlide}
      >
        <svg className="icon-arrow-left fill-gray-800 w-6 h-6">
          <use xlinkHref="#icon-arrow-left"></use>
        </svg>
      </button>
    </section>
  );
};

export default TechnolifeCategories;