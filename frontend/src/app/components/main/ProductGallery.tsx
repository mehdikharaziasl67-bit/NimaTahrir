"use client";

import { MotionDiv } from "@/app/components/motion-wrapper";

const ProductGallery = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <MotionDiv 
        className="relative h-80 rounded-2xl overflow-hidden shadow-lg"
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.3 }}
      >
        <img 
          src="https://images.unsplash.com/photo-1627982808280-aa10a278c5bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" 
          alt="محصولات ویژه" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 right-4 text-white">
          <h3 className="text-xl font-bold">خودکارهای روان‌نویس</h3>
        </div>
      </MotionDiv>
      
      <MotionDiv 
        className="relative h-64 rounded-2xl overflow-hidden shadow-lg"
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.3 }}
      >
        <img 
          src="https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" 
          alt="محصولات ویژه" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 right-4 text-white">
          <h3 className="text-lg font-bold">دفترچه‌های طراحی</h3>
        </div>
      </MotionDiv>
      
      <div className="grid grid-cols-2 gap-4">
        <MotionDiv 
          className="relative h-40 rounded-2xl overflow-hidden shadow-lg"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1627982808280-aa10a278c5bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" 
            alt="محصولات ویژه" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-2 right-2 text-white text-sm">
            <h3 className="font-bold">ماژیک</h3>
          </div>
        </MotionDiv>
        
        <MotionDiv 
          className="relative h-40 rounded-2xl overflow-hidden shadow-lg"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" 
            alt="محصولات ویژه" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-2 right-2 text-white text-sm">
            <h3 className="font-bold">قلم‌ها</h3>
          </div>
        </MotionDiv>
        
        <MotionDiv 
          className="relative h-40 rounded-2xl overflow-hidden shadow-lg"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1627982808280-aa10a278c5bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" 
            alt="محصولات ویژه" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-2 right-2 text-white text-sm">
            <h3 className="font-bold">کیف‌ها</h3>
          </div>
        </MotionDiv>
        
        <MotionDiv 
          className="relative h-40 rounded-2xl overflow-hidden shadow-lg"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" 
            alt="محصولات ویژه" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-2 right-2 text-white text-sm">
            <h3 className="font-bold">کلاسورها</h3>
          </div>
        </MotionDiv>
      </div>
    </div>
  );
};

export default ProductGallery;