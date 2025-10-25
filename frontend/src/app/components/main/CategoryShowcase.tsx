'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Category, useAllCategories } from '@/app/hooks/categories/useAllCategories';

const CategoryShowcase = () => {
  const { categories, isLoading, error } = useAllCategories();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  // ✅ تعداد آیتم‌های قابل نمایش
  const itemsToShow = 7;

  // ✅ اسکرول رفت و برگشتی خودکار
  useEffect(() => {
    const container = scrollRef.current;
    if (!container || categories.length === 0) return;

    let scrollStep = 1; // پیکسل در هر حرکت
    let direction = 1; // 1 = راست به چپ ، -1 = چپ به راست
    const intervalTime = 20;

    const scrollContainer = () => {
      if (!container) return;

      container.scrollLeft += scrollStep * direction;

      const maxScroll = container.scrollWidth - container.clientWidth;

      // وقتی به انتها یا ابتدا رسیدیم، جهت برعکس شود
      if (container.scrollLeft >= maxScroll || container.scrollLeft <= 0) {
        direction *= -1;
      }
    };

    let interval: NodeJS.Timeout;
    if (!isHovering) {
      interval = setInterval(scrollContainer, intervalTime);
    }

    return () => clearInterval(interval);
  }, [categories, isHovering]);

  // ✅ استیت‌های بارگذاری
  if (isLoading)
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );

  if (error)
    return (
      <div className="text-center py-12 text-red-500">
        خطا در بارگذاری دسته‌بندی‌ها
      </div>
    );

  if (categories.length === 0) return null;

  // ✅ محاسبه عرض هر آیتم بر اساس تعداد آیتم‌های قابل نمایش
  const itemWidth = `${100 / itemsToShow}%`;

  return (
    <div className="min-h-[200px] p-6 bg-white">
      <div
        ref={scrollRef}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className="flex overflow-x-scroll scrollbar-hide py-6 px-4 gap-8 scroll-smooth"
        style={{ scrollBehavior: 'smooth' }}
      >
        {categories.map((category, index) => (
          <div
            key={`${category.id}-${index}`}
            className="flex flex-col items-center flex-shrink-0 "
            style={{ width: itemWidth }}
          >
            {/* دایره‌ی تصویر */}
            <div className="w-28 h-28 rounded-full border-2 border-blue-600 hover:border-4 hover:cursor-pointer flex items-center justify-center overflow-hidden">
              <div className="w-[108px] h-[108px] rounded-full border-2 border-gray-300 overflow-hidden">
                {category.image ? (
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={108}
                    height={108}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <span className="text-gray-400 text-sm">No image</span>
                )}
              </div>
            </div>

            {/* نام دسته */}
            <Link
              href={`/categories/${category.slug}`}
              className="mt-3 text-[15px] text-blue-600 font-medium hover:underline text-center"
            >
              {category.name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryShowcase;
