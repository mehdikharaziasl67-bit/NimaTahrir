"use client";

import { MotionDiv } from "@/app/components/motion-wrapper";

const AdvertisementBanners = () => {
  const banners = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      title: "پک‌های ویژه دانش‌آموزی",
      description: "تخفیف تا ۳۰٪"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1629367494173-c78a56567877?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      title: "لوازم طراحی حرفه‌ای",
      description: "برند‌های معتبر"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      title: "تخفیف تابستانی",
      description: "تا ۵۰٪ تخفیف"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {banners.map((banner) => (
        <MotionDiv
          key={banner.id}
          className="relative h-64 rounded-2xl overflow-hidden shadow-lg"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <img 
            src={banner.image} 
            alt={banner.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-4 right-4 text-white">
            <h3 className="text-xl font-bold">{banner.title}</h3>
            <p className="mt-1">{banner.description}</p>
          </div>
        </MotionDiv>
      ))}
    </div>
  );
};

export default AdvertisementBanners;