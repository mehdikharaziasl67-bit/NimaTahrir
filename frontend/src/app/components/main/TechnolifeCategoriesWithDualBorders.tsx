'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useCategory, Category } from '@/app/hooks/categories/useCategory';

const TechnolifeSubCategoriesCarousel = () => {
  const { categories, isLoading, error } = useCategory();
  const [itemsToShow, setItemsToShow] = useState(5);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Responsive items
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setItemsToShow(2);
      else if (window.innerWidth < 768) setItemsToShow(3);
      else if (window.innerWidth < 1024) setItemsToShow(4);
      else setItemsToShow(5);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-scroll function
  const autoScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;
    const scrollStep = clientWidth;
    let newScroll = container.scrollLeft + scrollStep;

    if (newScroll >= scrollWidth - clientWidth) newScroll = 0;

    container.scrollTo({ left: newScroll, behavior: 'smooth' });
  };

  // Start/stop auto-scroll
  useEffect(() => {
    if (categories.length === 0 || itemsToShow === 0) return;

    intervalRef.current = setInterval(autoScroll, 4000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [categories.length, itemsToShow]);

  useEffect(() => {
    if (isHovered && intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    } else if (!isHovered && categories.length > 0 && !intervalRef.current) {
      intervalRef.current = setInterval(autoScroll, 4000);
    }
  }, [isHovered, categories.length]);


  if (isLoading) return <p className="text-center py-6">در حال بارگذاری...</p>;
  if (error) return <p className="text-center text-red-500 py-6">خطا در دریافت دسته‌بندی‌ها</p>;
  if (categories.length === 0) return <p className="text-center py-6">هیچ دسته‌ای پیدا نشد.</p>;

  return (
    <section className="relative w-full py-2">
      <div className="relative z-10 px-4 md:px-6">
        {/* Carousel Container */}
        <div
          ref={scrollContainerRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="flex overflow-x-auto gap-4 scrollbar-hide py-3 w-full"
        >
          {categories.map((category) => (
            <div key={category.id} className="flex-shrink-0 pt-2">
              <Link
                href={`/categories/${category.slug}`}
                className="group flex flex-col items-center py-2 gap-2"
              >
                {/* === Three Circle Layers === */}
                <div className="relative flex items-center justify-center">
                  {/* Outer ring */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="
                        rounded-full
                        border border-blue-500 
                        group-hover:border-4 group-hover:border-blue-600
                        group-hover:scale-105
                        w-24 h-24 md:w-32 md:h-32
                      "
                    ></div>
                  </div>


                  {/* Middle ring (2px smaller) */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="rounded-full border-2 border-black w-20 h-20 md:w-28 md:h-28"></div>
                  </div>

                  {/* Inner circle (white background + content) */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="rounded-full bg-white flex items-center justify-center w-20 h-20 md:w-28 md:h-28">
                      {category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-12 h-12 md:w-20 md:h-20 object-contain"
                        />
                      ) : (
                        <div className="bg-gray-200 rounded-full w-16 h-16 md:w-24 md:h-24 items-center justify-center border-2 border-gray-500" />
                      )}
                    </div>
                  </div>
                </div>


                {/* Category Name */}
                <span className="text-sm mt-2 md:text-base font-bold text-blue-700 text-center hover:text-red-600">
                  {category.name}
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>

  );
};

export default TechnolifeSubCategoriesCarousel;