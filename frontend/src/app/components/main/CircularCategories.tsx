"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import "@/app/styles/homepage.css";

interface Category {
  id: number;
  name: string;
  slug: string;
  image?: string;
}

const CircularCategories = () => {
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
    <section className="my-16 relative">
      {/* Decorative background elements */}
      
      
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-blue-700 flex items-center gap-2">
          <span className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-2 rounded-lg">📚</span>
          دسته‌بندی‌ها
        </h2>
        <div className="flex gap-2">
          <button 
            onClick={nextSlide}
            className="p-3 rounded-full bg-white shadow-lg hover:bg-blue-50 transition-all duration-300 border border-blue-100 hover:border-blue-300 group"
            aria-label="دسته‌بندی بعدی"
          >
            <ChevronRight className="w-5 h-5 text-blue-600 group-hover:text-blue-800 transition-colors" />
            
          </button>
          <button 
            onClick={prevSlide}
            className="p-3 rounded-full bg-white shadow-lg hover:bg-blue-50 transition-all duration-300 border border-blue-100 hover:border-blue-300 group"
            aria-label="دسته‌بندی قبلی"
          >
            <ChevronLeft className="w-5 h-5 text-blue-600 group-hover:text-blue-800 transition-colors" />
          </button>
          
        </div>
      </div>
      
      <div className="relative overflow-hidden py-4">
        <div className="flex gap-8 justify-center">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, index) => (
              <motion.div
                key={`${category.id}-${currentIndex}`}
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
                transition={{ 
                  duration: 0.3,
                  delay: index * 0.05,
                  type: "spring",
                  stiffness: 200,
                  damping: 15
                }}
                className="flex flex-col items-center"
              >
                <Link 
                  href={`/categories/${category.slug}`}
                  className="block group"
                >
                  <div className="relative flex flex-col items-center gap-3 lg:gap-5">
                    {/* Category image circle with Technolife styling */}
                    <div className="rounded-full w-[86px] h-[86px] p-[2px] lg:w-[128px] lg:h-[128px] flex items-center justify-center cursor-pointer bg-blue-500">
                      <div className="bg-white rounded-full w-[82px] h-[82px] lg:w-[124px] lg:h-[124px] flex items-center justify-center group-hover:lg:hover:h-[120px] group-hover:lg:hover:w-[120px] transition-all duration-300">
                        <div className="rounded-full border border-blue-200 mx-auto w-[76px] h-[76px] lg:w-[114px] lg:h-[114px] z-100 overflow-hidden">
                          <img 
                            src={category.image} 
                            alt={category.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-semiBold lg:text-base lg:font-medium text-blue-900 text-center">
                      {category.name}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute -top-8 -right-8 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
    </section>
  );
};

export default CircularCategories;