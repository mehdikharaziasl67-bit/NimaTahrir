'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import * as Icons from 'lucide-react';
import { ChevronLeft, ChevronDown } from 'lucide-react';
import { useCategory, Category } from '../hooks/categories/useCategory';

interface TechnolifeMegaMenuProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const TechnolifeMegaMenu: React.FC<TechnolifeMegaMenuProps> = ({ 
  isOpen = false, 
  onClose 
}) => {
  const { categories: rootCategories, isLoading } = useCategory();
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [activeSubCategory, setActiveSubCategory] = useState<Category | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(isOpen);
  const megaMenuRef = useRef<HTMLDivElement>(null);

  // Sync internal state with prop
  useEffect(() => {
    setIsMenuOpen(isOpen);
  }, [isOpen]);

  // Detect mobile view
  useEffect(() => {
    const checkIsMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      // Reset active states when switching between mobile and desktop
      if (!mobile) {
        setActiveSubCategory(null);
      }
    };
    
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMenuOpen && megaMenuRef.current && !megaMenuRef.current.contains(event.target as Node)) {
        if (onClose) onClose();
      }
    };

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen, onClose]);

  const getIcon = (iconName?: string | null) => {
    if (!iconName) return <Icons.List size={18} className="text-gray-500" />;
    const LucideIcon = (Icons as any)[iconName];
    return LucideIcon ? <LucideIcon size={18} className="text-indigo-600" /> : <Icons.List size={18} className="text-gray-500" />;
  };

  // Desktop version
  const DesktopView = () => (
    <div 
      className={`absolute right-0 top-full mt-2 w-full bg-white shadow-xl border border-gray-200 rounded-lg z-50 transition-all duration-300 ease-in-out transform ${
        isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
      }`}
      ref={megaMenuRef}
    >
      {isLoading ? (
        <div className="p-8 text-center text-gray-500">در حال بارگذاری...</div>
      ) : (
        <div className="flex flex-row-reverse">
          {/* Column 1: Main Categories */}
          <div className="w-[500px] border-l border-gray-200">
            <ul className="py-3">
              {rootCategories.map((category) => (
                <li
                  key={category.id}
                  className={`flex items-center justify-between px-4 py-3 cursor-pointer transition-all duration-200 ${
                    activeCategory?.id === category.id
                      ? 'bg-gray-100 font-bold text-gray-900'
                      : 'hover:bg-gray-50 text-gray-700'
                  }`}
                  onMouseEnter={() => {
                    setActiveCategory(category);
                    setActiveSubCategory(null);
                  }}
                >
                  <div className="flex items-center gap-3">
                    {getIcon(category.icon)}
                    <span className="text-sm">{category.name}</span>
                  </div>
                  {category.children && category.children.length > 0 && (
                    <ChevronLeft size={16} className="text-gray-400" />
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Subcategories */}
          <div className="w-1/3 border-l border-gray-200">
            {activeCategory?.children && activeCategory.children.length > 0 ? (
              <div className="py-3">
                {activeCategory.children.map((subCategory) => (
                  <div 
                    key={subCategory.id}
                    className="px-4 py-2"
                    onMouseEnter={() => setActiveSubCategory(subCategory)}
                  >
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm font-medium text-gray-800">{subCategory.name}</span>
                      {subCategory.children && subCategory.children.length > 0 && (
                        <ChevronLeft size={14} className="text-gray-400" />
                      )}
                    </div>
                    {subCategory.children && subCategory.children.length > 0 && (
                      <ul className="mt-1 space-y-1">
                        {subCategory.children.slice(0, 5).map((child) => (
                          <li key={child.id} className="py-1">
                            <span className="text-xs text-gray-600 hover:text-indigo-600 cursor-pointer">
                              {child.name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-gray-500">
                زیرمجموعه‌ای وجود ندارد
              </div>
            )}
          </div>

          {/* Column 3: Child Items */}
          <div className="w-5/12 p-4">
            {activeSubCategory?.children && activeSubCategory.children.length > 0 ? (
              <>
                <h3 className="font-bold text-gray-900 mb-3 text-sm">
                  {activeSubCategory.name}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {activeSubCategory.children.map((child) => (
                    <Link
                      key={child.id}
                      href={`/categories/${child.slug}`}
                      className="block px-3 py-2 text-xs text-gray-700 hover:text-indigo-600 relative group"
                      onClick={() => {
                        if (onClose) onClose();
                      }}
                    >
                      <span>{child.name}</span>
                      <span className="absolute bottom-0 right-0 left-0 h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right"></span>
                    </Link>
                  ))}
                </div>
              </>
            ) : activeCategory?.children && activeCategory.children.length > 0 ? (
              <div className="space-y-4">
                {activeCategory.children.map((subCategory) => (
                  <div key={subCategory.id}>
                    <h3 className="font-bold text-gray-900 mb-2 text-sm">
                      {subCategory.name}
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      {subCategory.children && subCategory.children.slice(0, 6).map((child) => (
                        <Link
                          key={child.id}
                          href={`/categories/${child.slug}`}
                          className="block px-3 py-2 text-xs text-gray-700 hover:text-indigo-600 relative group"
                          onClick={() => {
                            if (onClose) onClose();
                          }}
                        >
                          <span>{child.name}</span>
                          <span className="absolute bottom-0 right-0 left-0 h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right"></span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-gray-500">
                موردی برای نمایش وجود ندارد
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  // Mobile version
  const MobileView = () => {
    const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
    const [expandedSubCategories, setExpandedSubCategories] = useState<Record<string, boolean>>({});

    const toggleCategory = (id: number) => {
      setExpandedCategories(prev => ({
        ...prev,
        [id]: !prev[id]
      }));
      // Reset subcategory expansion when closing a category
      if (expandedCategories[id]) {
        const newExpandedSub = { ...expandedSubCategories };
        rootCategories
          .find(cat => cat.id === id)
          ?.children?.forEach(sub => {
            if (sub) delete newExpandedSub[sub.id];
          });
        setExpandedSubCategories(newExpandedSub);
      }
    };

    const toggleSubCategory = (id: number) => {
      setExpandedSubCategories(prev => ({
        ...prev,
        [id]: !prev[id]
      }));
    };

    return (
      <div 
        className={`absolute right-0 top-full mt-2 w-full bg-white shadow-lg border border-gray-200 rounded-lg z-50 transition-all duration-300 ease-in-out transform ${
          isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
        ref={megaMenuRef}
      >
        <div className="p-4 max-h-[70vh] overflow-y-auto">
          {isLoading ? (
            <div className="p-4 text-center text-gray-500">در حال بارگذاری...</div>
          ) : (
            rootCategories.map((category) => (
              <div key={category.id} className="border-b border-gray-100 last:border-b-0">
                <div
                  className="flex items-center justify-between p-3 cursor-pointer"
                  onClick={() => toggleCategory(category.id)}
                >
                  <div className="flex items-center gap-3">
                    {getIcon(category.icon)}
                    <span className="font-medium">{category.name}</span>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      expandedCategories[category.id] ? 'rotate-180' : ''
                    }`}
                  />
                </div>

                {expandedCategories[category.id] && category.children && (
                  <div className="pr-4 pb-2">
                    {category.children.map((subCategory) => (
                      <div key={subCategory.id} className="mb-1">
                        <div
                          className="flex items-center justify-between p-2 cursor-pointer"
                          onClick={() => toggleSubCategory(subCategory.id)}
                        >
                          <span className="text-sm">{subCategory.name}</span>
                          {subCategory.children && subCategory.children.length > 0 && (
                            <ChevronDown
                              size={14}
                              className={`transition-transform ${
                                expandedSubCategories[subCategory.id] ? 'rotate-180' : ''
                              }`}
                            />
                          )}
                        </div>

                        {expandedSubCategories[subCategory.id] && subCategory.children && (
                          <div className="pr-4 pb-2">
                            {subCategory.children.map((child) => (
                              <Link
                                key={child.id}
                                href={`/categories/${child.slug}`}
                                className="block py-2 text-sm text-gray-700 hover:text-indigo-600 border-b border-gray-50 last:border-b-0"
                                onClick={() => {
                                  if (onClose) onClose();
                                }}
                              >
                                {child.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  return isMobile ? <MobileView /> : <DesktopView />;
};

export default TechnolifeMegaMenu;