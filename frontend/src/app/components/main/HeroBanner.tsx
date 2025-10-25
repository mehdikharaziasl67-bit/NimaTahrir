"use client";

import { useState, useEffect } from "react";
import useSliders from "@/app/hooks/useSliders";

const HeroBanner = () => {
  const { sliders, loading, error } = useSliders();
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Auto slide change
  useEffect(() => {
    if (sliders.length > 0) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % sliders.length);
      }, 5000);
      
      return () => clearInterval(interval);
    }
  }, [sliders.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliders.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliders.length) % sliders.length);
  };

  if (loading) {
    return (
      <div className="relative w-full h-96 md:h-[500px] rounded-3xl overflow-hidden shadow-xl bg-gray-200 animate-pulse">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative w-full h-96 md:h-[500px] rounded-3xl overflow-hidden shadow-xl bg-red-50 flex items-center justify-center">
        <p className="text-red-600 font-medium">خطا در بارگذاری اسلایدرها</p>
      </div>
    );
  }

  if (sliders.length === 0) {
    return (
      <div className="relative w-full h-96 md:h-[500px] rounded-3xl overflow-hidden shadow-xl bg-gray-100 flex items-center justify-center">
        <p className="text-gray-500">اسلایدری موجود نیست</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-96 md:h-[500px] rounded-3xl overflow-hidden shadow-xl">
      {/* Slides */}
      {sliders.map((slide, index) => (
        <div 
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div 
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
            <div className="absolute inset-0 flex flex-col items-start justify-center text-white px-8 md:px-16">
              <h2 className="text-2xl md:text-4xl font-bold mb-4 animate-fadeIn">
                {slide.title}
              </h2>
              <p className="text-lg md:text-2xl mb-8 animate-fadeIn delay-150">
                {slide.subtitle}
              </p>
              {slide.cta_text && (
                <button className="bg-yellow-400 text-dark-blue font-bold py-3 px-8 rounded-full hover:bg-yellow-300 transition-all duration-300 shadow-lg animate-fadeIn delay-300">
                  {slide.cta_text}
                </button>
              )}
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      {sliders.length > 1 && (
        <>
          <button 
            onClick={nextSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-3 transition-all duration-300"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button 
            onClick={prevSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-3 transition-all duration-300"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dot Indicators */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {sliders.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "bg-white scale-125" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HeroBanner;