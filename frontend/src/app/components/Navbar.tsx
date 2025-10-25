'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as Icons from 'lucide-react';
import {
  Menu as MenuIcon,
  Tag,
  FileText,
  Info,
  Phone,
  ChevronLeft,
} from 'lucide-react';
import { useCategory, Category } from '../hooks/categories/useCategory';
import MegaMenu from './MegaMenu';

interface Props {
  isMobile?: boolean;
  setIsCategoryMenuOpen?: (isOpen: boolean) => void;
}

const Navbar: React.FC<Props> = ({ isMobile = false, setIsCategoryMenuOpen }) => {
  const path = usePathname() ?? '/';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCategoryMenuOpen, setIsCategoryMenuOpenState] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [activeSubCategory, setActiveSubCategory] = useState<Category | null>(null);
  const { categories: rootCategories, isLoading } = useCategory();

  // قفل اسکرول صفحه وقتی منوی موبایل بازه
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  // Close category menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const navbarElement = document.getElementById('navbar-category-menu');
      
      if (isCategoryMenuOpen && 
          navbarElement && 
          !navbarElement.contains(target)) {
        setIsCategoryMenuOpenState(false);
        if (setIsCategoryMenuOpen) {
          setIsCategoryMenuOpen(false);
        }
        setActiveCategory(null);
        setActiveSubCategory(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isCategoryMenuOpen, setIsCategoryMenuOpen]);

  const getIcon = (iconName?: string | null) => {
    if (!iconName) return <Icons.List size={18} className="text-gray-500" />;
    const LucideIcon = (Icons as any)[iconName];
    // استفاده از رنگ‌های متنوع برای آیکن‌ها
    const iconColors = [
      "text-red-500", "text-blue-500", "text-green-500", 
      "text-yellow-500", "text-purple-500", "text-pink-500",
      "text-indigo-500", "text-teal-500", "text-orange-500"
    ];
    const colorIndex = iconName.charCodeAt(0) % iconColors.length;
    return LucideIcon ? (
      <LucideIcon size={18} className={iconColors[colorIndex]} />
    ) : (
      <Icons.List size={18} className="text-gray-500" />
    );
  };

  // For desktop version, we show the menu in a horizontal row with icons
  if (!isMobile) {
    return (
      <nav className="w-full h-[60px]">
        <ul className="flex items-center gap-2 py-2 h-full">
          {/* Category Menu with Dropdown */}
          <li 
            className="relative group" 
            id="navbar-category-menu"
            onMouseEnter={() => {
              setIsCategoryMenuOpenState(true);
              if (setIsCategoryMenuOpen) {
                setIsCategoryMenuOpen(true);
              }
            }}
            onMouseLeave={() => {
              // Only close on mouse leave if not explicitly opened by click
              if (!isCategoryMenuOpen) {
                setActiveCategory(null);
                setActiveSubCategory(null);
              }
            }}
          >
            <div 
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors bg-gray-100 text-gray-700 hover:bg-indigo-100 hover:text-indigo-700 cursor-pointer h-full"
              onClick={() => {
                const newState = !isCategoryMenuOpen;
                setIsCategoryMenuOpenState(newState);
                if (setIsCategoryMenuOpen) {
                  setIsCategoryMenuOpen(newState);
                }
                // If closing, reset active categories
                if (!newState) {
                  setActiveCategory(null);
                  setActiveSubCategory(null);
                }
              }}
            >
              <MenuIcon className="w-5 h-5 text-indigo-600" />
              <span className="text-sm font-medium">دسته‌بندی‌ها</span>
            </div>
            
            {/* Dropdown Menu - positioned outside navbar */}
            {isCategoryMenuOpen && (
              <div 
                className="absolute right-0 top-full mt-0 w-[800px] bg-white shadow-2xl border border-gray-200 rounded-lg z-[100]"
              >
                <MegaMenu isInNavbar={true} />
              </div>
            )}
          </li>
          
          {/* Discount Menu */}
          <li>
            <Link
              href="/products"
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-gray-700 hover:bg-transparent group h-full"
            >
              <Tag className="w-5 h-5 text-red-500" />
              <span className="text-sm font-medium relative group-hover:before:content-[''] group-hover:before:absolute group-hover:before:bottom-0 group-hover:before:right-0 group-hover:before:left-0 group-hover:before:h-0.5 group-hover:before:bg-red-500 group-hover:before:transition-all group-hover:before:duration-300">تخفیف‌ها</span>
            </Link>
          </li>
          
          {/* Blog Menu */}
          <li>
            <Link
              href="/blog"
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-gray-700 hover:bg-transparent group h-full"
            >
              <FileText className="w-5 h-5 text-blue-500" />
              <span className="text-sm font-medium relative group-hover:before:content-[''] group-hover:before:absolute group-hover:before:bottom-0 group-hover:before:right-0 group-hover:before:left-0 group-hover:before:h-0.5 group-hover:before:bg-red-500 group-hover:before:transition-all group-hover:before:duration-300">مقالات</span>
            </Link>
          </li>
          
          {/* About Menu */}
          <li>
            <Link
              href="/about"
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-gray-700 hover:bg-transparent group h-full"
            >
              <Info className="w-5 h-5 text-green-500" />
              <span className="text-sm font-medium relative group-hover:before:content-[''] group-hover:before:absolute group-hover:before:bottom-0 group-hover:before:right-0 group-hover:before:left-0 group-hover:before:h-0.5 group-hover:before:bg-red-500 group-hover:before:transition-all group-hover:before:duration-300">درباره ما</span>
            </Link>
          </li>
          
          {/* Contact Menu */}
          <li>
            <Link
              href="/contact"
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-gray-700 hover:bg-transparent group h-full"
            >
              <Phone className="w-5 h-5 text-purple-500" />
              <span className="text-sm font-medium relative group-hover:before:content-[''] group-hover:before:absolute group-hover:before:bottom-0 group-hover:before:right-0 group-hover:before:left-0 group-hover:before:h-0.5 group-hover:before:bg-red-500 group-hover:before:transition-all group-hover:before:duration-300">تماس با ما</span>
            </Link>
          </li>
        </ul>
      </nav>
    );
  }

  // Mobile version
  return (
    <nav className="w-full">
      <ul className="flex items-center justify-between py-3">
        {/* Category Menu */}
        <li className="relative" id="navbar-category-menu">
          <div 
            className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors bg-gray-100 text-gray-700 hover:bg-indigo-100 hover:text-indigo-700 cursor-pointer"
            onClick={() => {
              const newState = !isCategoryMenuOpen;
              setIsCategoryMenuOpenState(newState);
              if (setIsCategoryMenuOpen) {
                setIsCategoryMenuOpen(newState);
              }
            }}
          >
            <MenuIcon className="w-5 h-5 text-indigo-600" />
            <span className="text-sm font-medium">دسته‌بندی‌ها</span>
          </div>
          {/* Dropdown Menu for mobile */}
          {isCategoryMenuOpen && (
            <div className="absolute right-0 top-full mt-2 w-full bg-white shadow-lg border border-gray-200 rounded-lg z-50">
              <div className="p-4 max-h-[70vh] overflow-y-auto">
                <MegaMenu isInNavbar={true}/>
              </div>
            </div>
          )}
        </li>
        
        {/* Discount Menu */}
        <li>
          <Link
            href="/products"
            className="flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors text-gray-700 hover:bg-gray-100"
          >
            <Tag className="w-5 h-5 text-red-500" />
            <span className="text-xs">تخفیف‌ها</span>
          </Link>
        </li>
        
        {/* Blog Menu */}
        <li>
          <Link
            href="/blog"
            className="flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors text-gray-700 hover:bg-gray-100"
          >
            <FileText className="w-5 h-5 text-blue-500" />
            <span className="text-xs">مقالات</span>
          </Link>
        </li>
        
        {/* About Menu */}
        <li>
          <Link
            href="/about"
            className="flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors text-gray-700 hover:bg-gray-100"
          >
            <Info className="w-5 h-5 text-green-500" />
            <span className="text-xs">درباره ما</span>
          </Link>
        </li>
        
        {/* Contact Menu */}
        <li>
          <Link
            href="/contact"
            className="flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors text-gray-700 hover:bg-gray-100"
          >
            <Phone className="w-5 h-5 text-purple-500" />
            <span className="text-xs">تماس با ما</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;