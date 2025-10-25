"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Category {
  id: number;
  name: string;
  slug: string;
  image?: string;
}

const TechnolifeExactMostDistinctiveV2Categories = () => {
  const [categories, setCategories] = useState<Category[]>([
    { id: 1, name: "طلا دیجیتال", slug: "digital-gold", image: "/image/banner_CircleCategories_M5o0vd_a6e8ba29-aa35-42fc-ade2-112168caaa8d.png" },
    { id: 2, name: "تلویزیون", slug: "tv", image: "/image/banner_CircleCategories_0gP7p4_b56c05c3-a71c-42ce-85ee-e9200257dc24.png" },
    { id: 3, name: "هندزفری و ایرپاد", slug: "headphones", image: "/image/banner_CircleCategories_2TnSR1_2825321d-6f52-4257-8dcd-7d2ce8952873.png" },
    { id: 4, name: "تصفیه‌کننده هوا", slug: "air-purifier", image: "/image/banner_CircleCategories_XXiWRt_f1a2cb38-05a2-4b88-9967-b5afdd927d97.png" },
    { id: 5, name: "سکه", slug: "coins", image: "/image/banner_CircleCategories_xk7oBA_34eca991-46b0-4324-9cff-4fae0dac54e7.png" },
    { id: 6, name: "گیمینگ", slug: "gaming", image: "/image/banner_CircleCategories_7Ja0ek_ec2ba647-525f-41c6-8b7d-96f0fea0e05a.png" },
    { id: 7, name: "آیفون 17", slug: "iphone-17", image: "/image/banner_CircleCategories_v5XqvX_687c2e65-5f17-4ea5-8e8b-50a123eacddf.png" },
    { id: 8, name: "ابزارآلات و تجهیزات", slug: "tools", image: "/image/banner_CircleCategories_d0MfL1_6c68f812-55f8-4170-bfdb-9d1e03818a0b.png" },
    { id: 9, name: "لپ‌تاپ‌ گیمینگ", slug: "gaming-laptop", image: "/image/banner_CircleCategories_XGwS3A_d6c7f907-625a-4a7a-bd26-ed8dc8d13c0a.png" },
    { id: 10, name: "ساعت‌ هوشمند", slug: "smart-watch", image: "/image/banner_CircleCategories_BaqFKk_27ca3aa5-0431-442a-a173-d8a2ba931a41.png" },
    { id: 11, name: "گوشی دکمه ای", slug: "button-phone", image: "/image/banner_CircleCategories_C5nLFh_15d59e70-3031-4683-92aa-e84f695590c7.png" },
    { id: 12, name: "مودم و اکسس پوینت", slug: "modem", image: "/image/banner_CircleCategories_nQbD4J_f1e8e377-fb7e-4e4e-892e-54035463f101.png" },
    { id: 13, name: "جاروشارژی", slug: "robotic-vacuum", image: "/image/banner_CircleCategories_w4onl1_01cc81a3-28b8-4ebd-9688-985e39121229.png" },
    { id: 14, name: "یخچال", slug: "refrigerator", image: "/image/banner_CircleCategories_4mR4r9_1d0a1ef0-b7d5-460d-b457-4cb8e3049926.png" },
    { id: 15, name: "قهوه‌ساز", slug: "coffee-maker", image: "/image/banner_CircleCategories_lJkdow_32949a7f-75c8-4d80-9f50-89f33d39844a.png" },
    { id: 16, name: "مک‌بوک", slug: "macbook", image: "/image/banner_CircleCategories_UiWDoY_6515e478-2d9a-4d94-973e-d0c9d95097e2.png" },
    { id: 17, name: "اسپیکر", slug: "speaker", image: "/image/banner_CircleCategories_0QEA4l_5411c2dc-e56d-4826-9d32-80c557ba4a34.png" },
    { id: 18, name: "مانیتور", slug: "monitor", image: "/image/banner_CircleCategories_4oSK2T_36578ad2-f660-4dd3-a2a4-a7aadfc432c1.png" },
    { id: 19, name: "تبلت و آیپد", slug: "tablet", image: "/image/banner_CircleCategories_y18J9J_66c2be7d-52be-436a-93bd-cc98080a835d.png" },
    { id: 20, name: "گوشی موبایل", slug: "mobile-phone", image: "/image/banner_CircleCategories_h3Jb0s_1a0d1a48-52d3-4328-a6f7-4e3f88e88b08.png" },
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
    <section className="relative w-full bg-gradient-to-b from-blue-50 to-white py-6 rounded-3xl border-2 border-blue-200 shadow-xl">
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-400/5 to-cyan-400/5 z-0"></div>
      <div className="relative z-10 swiper swiper-initialized swiper-horizontal swiper-pointer-events swiper-rtl" id="stories">
        <div 
          className="swiper-wrapper" 
          style={{ 
            transitionDuration: "0ms", 
            transform: `translate3d(${2297.43 - (currentIndex * 208.857)}px, 0px, 0px)` 
          }}
        >
          {visibleCategories.map((category) => (
            <div key={category.id} className="swiper-slide" style={{ width: "208.857px" }}>
              <div className="flex flex-col items-center gap-4 lg:gap-6" title={category.name}>
                <Link className="group" href={`/categories/${category.slug}`}>
                  <div className="rounded-full w-[86px] h-[86px] p-[3px] lg:w-[128px] lg:h-[128px] flex items-center justify-center cursor-pointer bg-gradient-to-br from-blue-500 to-blue-600 technolife-exact-most-distinctive-category-circle shadow-xl group-hover:shadow-2xl transition-all duration-300 transform group-hover:scale-110">
                    <div className="bg-white rounded-full w-[80px] h-[80px] lg:w-[122px] lg:h-[122px] flex items-center justify-center transition-all duration-300 group-hover:lg:hover:h-[118px] group-hover:lg:hover:w-[118px]">
                      <div className="rounded-full border-2 border-blue-200 mx-auto w-[74px] h-[74px] lg:w-[112px] lg:h-[112px] z-100 overflow-hidden">
                        <div className="w-full relative" style={{ paddingTop: "100%" }}>
                          <div className="absolute inset-0 w-full h-full">
                            <img 
                              loading="eager" 
                              fetchPriority="high" 
                              alt={category.name}
                              src={category.image} 
                              className="responsive-image object-cover"
                              width="112" 
                              height="112"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
                <Link 
                  className="text-xs font-bold lg:text-lg lg:font-bold text-blue-900 text-center most-distinctive-category-name" 
                  href={`/categories/${category.slug}`}
                >
                  {category.name}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button 
        type="button" 
        className="prev-button-custom-distinctive"
        onClick={prevSlide}
      >
        <svg className="icon-arrow-right fill-blue-700 w-7 h-7">
          <use xlinkHref="#icon-arrow-right"></use>
        </svg>
      </button>
      <button 
        type="button" 
        className="next-button-custom-distinctive"
        onClick={nextSlide}
      >
        <svg className="icon-arrow-left fill-blue-700 w-7 h-7">
          <use xlinkHref="#icon-arrow-left"></use>
        </svg>
      </button>
    </section>
  );
};

export default TechnolifeExactMostDistinctiveV2Categories;