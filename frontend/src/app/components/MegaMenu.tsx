'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import * as Icons from 'lucide-react';
import { ChevronLeft } from 'lucide-react';
import { useCategory, Category } from '../hooks/categories/useCategory';

interface MegaMenuProps {
  isInNavbar?: boolean;
}

export default function MegaMenu({ isInNavbar = false }: MegaMenuProps) {
  const { categories: rootCategories, isLoading } = useCategory();
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [activeSubCategory, setActiveSubCategory] = useState<Category | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // شناسایی موبایل
  useEffect(() => {
    const checkIsMobile = () => setIsMobile(window.innerWidth < 768);
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  const getIcon = (iconName?: string | null) => {
    if (!iconName) return <Icons.List size={18} className="text-gray-500" />;
    const LucideIcon = (Icons as any)[iconName];
    return LucideIcon ? <LucideIcon size={18} className="text-indigo-500" /> : <Icons.List size={18} className="text-gray-500" />;
  };

  // --- دسکتاپ ---
  if (isInNavbar) {
    return (
      <div className="w-full" id="mega-menu">
        {isLoading ? (
          <div className="p-4 text-center text-gray-500">در حال بارگذاری...</div>
        ) : (
          <div className="flex">
            {/* دسته‌ها */}
            <div className="w-64 border-l border-gray-100">
              <ul className="py-2">
                {rootCategories.map((category) => (
                  <li
                    key={category.id}
                    className={`flex items-center justify-between px-4 py-3 cursor-pointer transition-colors ${
                      activeCategory?.id === category.id
                        ? 'bg-indigo-50 text-indigo-700 font-semibold'
                        : 'hover:bg-gray-100'
                    }`}
                    onMouseEnter={() => {
                      if (!isMobile) {
                        setActiveCategory(category);
                        setActiveSubCategory(null);
                      }
                    }}
                  >
                    <div className="flex items-center gap-3">
                      {getIcon(category.icon)}
                      <span>{category.name}</span>
                    </div>
                    {category.children?.length > 0 && (
                      <ChevronLeft size={16} className="text-gray-400" />
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* زیردسته‌ها */}
            <div className="w-72 border-l border-gray-100">
              {activeCategory?.children && (
                <ul className="py-2">
                  {activeCategory.children.map((subCategory) => (
                    <li
                      key={subCategory.id}
                      className={`flex items-center justify-between px-4 py-3 cursor-pointer transition-colors ${
                        activeSubCategory?.id === subCategory.id
                          ? 'bg-gray-100 font-semibold'
                          : 'hover:bg-gray-100'
                      }`}
                      onMouseEnter={() => {
                        if (!isMobile) setActiveSubCategory(subCategory);
                      }}
                    >
                      <span>{subCategory.name}</span>
                      {subCategory.children?.length > 0 && (
                        <ChevronLeft size={16} className="text-gray-400" />
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* زیرزیردسته‌ها */}
            <div className="w-72">
              {activeSubCategory?.children && (
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-3 pb-2 border-b border-gray-200">
                    {activeSubCategory.name}
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {activeSubCategory.children.map((subSubCategory) => (
                      <Link
                        key={subSubCategory.id}
                        href={`/categories/${subSubCategory.slug}`}
                        className="block px-3 py-2 text-gray-700 hover:text-indigo-600 relative group"
                        onClick={() => {
                          const event = new CustomEvent('closeCategoryMenu');
                          window.dispatchEvent(event);
                        }}
                      >
                        <span className="text-sm">{subSubCategory.name}</span>
                        <span className="absolute bottom-0 right-0 left-0 h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- موبایل ---
  return (
    <div className="w-full p-4" id="mega-menu">
      {isLoading ? (
        <div className="p-4 text-center text-gray-500">در حال بارگذاری...</div>
      ) : (
        rootCategories.map((category) => (
          <div key={category.id} className="mb-4">
            <div
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer"
              onClick={() =>
                setActiveCategory(activeCategory?.id === category.id ? null : category)
              }
            >
              <div className="flex items-center gap-3">
                {getIcon(category.icon)}
                <span className="font-medium">{category.name}</span>
              </div>
              {category.children?.length > 0 && (
                <ChevronLeft
                  size={16}
                  className={`transition-transform ${
                    activeCategory?.id === category.id ? 'rotate-90' : ''
                  }`}
                />
              )}
            </div>

            {/* زیردسته‌ها */}
            {activeCategory?.id === category.id && category.children && (
              <div className="mt-2 pr-4 border-r-2 border-indigo-200">
                {category.children.map((subCategory) => (
                  <div key={subCategory.id} className="mb-3">
                    <div
                      className="flex items-center justify-between p-2 cursor-pointer"
                      onClick={() =>
                        setActiveSubCategory(
                          activeSubCategory?.id === subCategory.id ? null : subCategory
                        )
                      }
                    >
                      <span>{subCategory.name}</span>
                      {subCategory.children?.length > 0 && (
                        <ChevronLeft
                          size={14}
                          className={`transition-transform ${
                            activeSubCategory?.id === subCategory.id ? 'rotate-90' : ''
                          }`}
                        />
                      )}
                    </div>

                    {/* زیرزیردسته‌ها */}
                    {activeSubCategory?.id === subCategory.id &&
                      subCategory.children && (
                        <div className="mt-2 pr-4">
                          {subCategory.children.map((subSubCategory) => (
                            <Link
                              key={subSubCategory.id}
                              href={`/categories/${subSubCategory.slug}`}
                              className="block py-2 text-gray-700 hover:text-indigo-600"
                              onClick={() => {
                                const event = new CustomEvent('closeCategoryMenu');
                                window.dispatchEvent(event);
                              }}
                            >
                              {subSubCategory.name}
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
  );
}
