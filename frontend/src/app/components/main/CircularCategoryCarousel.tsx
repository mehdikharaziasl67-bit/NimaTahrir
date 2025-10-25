'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Category, useAllCategories } from '@/app/hooks/categories/useAllCategories';
import './CircularCategoryCarousel.css';

const CircularCategoryCarousel = () => {
  const { categories, isLoading, error } = useAllCategories();
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const autoScrollRef = useRef<NodeJS.Timeout | null>(null);
  const [isHovering, setIsHovering] = useState(false);

  // Auto scroll with infinite looping
  useEffect(() => {
    const startAutoScroll = () => {
      if (autoScrollRef.current) clearInterval(autoScrollRef.current);

      if (!isHovering && categories.length > 0) {
        autoScrollRef.current = setInterval(() => {
          setCurrentIndex(prevIndex => {
            // When we reach the end, go back to the beginning
            if (prevIndex >= categories.length - 1) {
              return 0;
            }
            return prevIndex + 1;
          });
        }, 3000); // Auto scroll every 3 seconds
      }
    };

    startAutoScroll();

    return () => {
      if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    };
  }, [categories.length, isHovering]);

  // Pause auto-scroll on hover
  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-500">
        Error loading categories: {error}
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No categories available
      </div>
    );
  }

  // Duplicate categories for seamless infinite scroll
  const duplicatedCategories = [...categories, ...categories];

  return (
    <div className="w-full py-8 bg-white">
      <div 
        ref={carouselRef}
        className="circular-carousel-container"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Carousel track */}
        <div 
          className="circular-carousel-track"
          style={{ 
            transform: `translateX(-${currentIndex * (100 / 6)}%)` 
          }}
        >
          {duplicatedCategories.map((category, index) => (
            <div 
              key={`${category.id}-${index}`} 
              className="circular-category-item"
            >
              {/* Circular category item with border */}
              <div className="flex flex-col items-center">
                <Link 
                  href={`/categories/${category.slug}`}
                  className="circular-category-link"
                >
                  {category.image ? (
                    <img 
                      src={category.image.startsWith('http') ? category.image : `/images/${category.slug}.jpg`} 
                      alt={category.name} 
                      className="circular-category-image"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://placehold.co/100x100?text=No+Image';
                      }}
                    />
                  ) : (
                    <div className="circular-category-placeholder">
                      <span className="text-lg font-bold text-gray-500">
                        {category.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </Link>
                <Link 
                  href={`/categories/${category.slug}`}
                  className="circular-category-name"
                >
                  {category.name}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CircularCategoryCarousel;