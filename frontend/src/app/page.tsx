'use client';
import PromotionalHeader from "@/app/components/main/PromotionalHeader";
import Footer from "@/app/components/main/Footer";
import TechnolifeCategoriesWithDualBorders from "@/app/components/main/TechnolifeCategoriesWithDualBorders";
import ProductsCarousel from "@/app/components/product/ProductsCarousel";
import useLatestProducts from "@/app/hooks/product/useLatestProducts";
import useDiscountProducts from "@/app/hooks/product/useDiscountProducts";
import useFeaturedProducts from "@/app/hooks/product/useFeaturedProducts";
import usePopularProducts from "@/app/hooks/product/usePopularProducts";
import useCategoryProducts from "@/app/hooks/product/useCategoryProducts";

import Link from "next/link";
import SEO from "@/app/components/SEO";
import { MotionDiv } from "@/app/components/motion-wrapper";
import SpecialBanners from "@/app/components/main/SpecialBanners";
import BlogSection from "@/app/components/main/BlogSection";
import FeaturesSection from "@/app/components/main/FeaturesSection";
import Navbar from "./components/Navbar";
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import BannerSlider from "@/app/components/main/BannerSlider";
import CategoryShowcase from "@/app/components/main/CategoryShowcase";
import PWAFeatures from "@/app/components/PWAFeatures";
import NewsletterSignup from "@/app/components/NewsletterSignup";
import CircularCategories from "./components/main/CircularCategories";

export default function Home() {
  const { products: latestProducts, loading: loadingLatest } = useLatestProducts();
  const { discounts: discountProducts, loadingDiscounts } = useDiscountProducts();
  const { featured: featuredProducts, loadingFeatured } = useFeaturedProducts();
  const { populars: popularProducts, loadingPopular } = usePopularProducts();
  
  // Sample category products (in a real app, you would fetch actual category IDs)
  const { products: notebookProducts, loading: loadingNotebooks } = useCategoryProducts(1);
  const { products: penProducts, loading: loadingPens } = useCategoryProducts(2);
  const { products: artProducts, loading: loadingArt } = useCategoryProducts(3);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  // Deal of the Day
  const dealOfTheDay = {
    id: 1,
    image: "https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    title: "پیشنهاد روز",
    description: "تخفیف ویژه امروز",
    discount: "۳۰٪",
    originalPrice: "۱۲۰,۰۰۰",
    discountedPrice: "۸۴,۰۰۰"
  };

  // Top Brands
  const topBrands = [
    { id: 1, name: "تکنولایف", image: "https://placehold.co/150x80?text=Technolife" },
    { id: 2, name: "پنکیلو", image: "https://placehold.co/150x80?text=Pencillo" },
    { id: 3, name: "نوروز", image: "https://placehold.co/150x80?text=Norooz" },
    { id: 4, name: "آرت لاین", image: "https://placehold.co/150x80?text=Artline" },
    { id: 5, name: "فابرکاستل", image: "https://placehold.co/150x80?text=Fabercastell" },
    { id: 6, name: "استدیو کد", image: "https://placehold.co/150x80?text=StudioCode" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 w-full overflow-x-hidden">
      <SEO 
        title="نیما تحریر - فروشگاه آنلاین لوازم التحریر با بهترین قیمت"
        description="خرید آنلاین لوازم التحریر، خودکار، دفتر، کیف مدرسه، لوازم هنری با بهترین قیمت و کیفیت. ارسال رایگان بالای ۵۰۰ هزار تومان."
        keywords="لوازم التحریر, خودکار, دفتر, کیف مدرسه, لوازم هنری, خرید آنلاین, تکنولایف"
      />
      
      {/* Main Content */}
      <main className="flex-grow w-full overflow-x-hidden">
        {/* بخش اصلی */}
        <div className="flex flex-col lg:flex-row gap-6 w-full">
          {/* دسته‌بندی‌ها - فقط در دسکتاپ */}
          

          {/* محتوای اصلی */}
          <div className="flex-1 w-full">
            {/* اسلایدر */}
            <div className="mb-8 w-full rounded-2xl overflow-hidden shadow-lg">
              <BannerSlider />
            </div>

            {/* Category Showcase Section */}
            <div className="mb-8 w-full">
              <CategoryShowcase />
              {/* <CircularCategories /> */}
            </div>

            {/* بخش ویژه */}
            {/* <div className="mb-8 w-full rounded-2xl overflow-hidden shadow-lg">
              <SpecialBanners />
            </div> */}

            {/* محصولات ویژه */}
            {/* <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
              {!loadingFeatured && (
                <ProductsCarousel
                  title="🔥 محصولات ویژه"
                  products={featuredProducts}
                  section="featured"
                  autoPlay={true}
                  interval={5000}
                />
              )}
            </div> */}

            {/* محصولات جدید */}
            <div className="mb-8  w-full rounded-2xl overflow-hidden shadow-lg">
              {!loadingLatest && (
                <ProductsCarousel
                  title="🆕 جدیدترین محصولات"
                  products={latestProducts}
                  section="latest"
                  autoPlay={true}
                  interval={5000}
                />
              )}
            </div>

            {/* محصولات محبوب */}
            <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
              {!loadingPopular && (
                <ProductsCarousel
                  title="❤️ محصولات محبوب"
                  products={popularProducts}
                  section="popular"
                  autoPlay={true}
                  interval={5000}
                />
              )}
            </div>

            {/* پیشنهاد روز */}
            <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
              {/* <DealOfTheDay deal={dealOfTheDay} /> */}
            </div>

            {/* برندهای برتر */}
            <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
              {/* <TopBrands brands={topBrands} /> */}
            </div>

            {/* مقالات و بلاگ */}
            <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
              <BlogSection />
            </div>

            {/* عضویت در خبرنامه */}
            <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
              <NewsletterSignup />
            </div>

            {/* ویژگی‌ها */}
            <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
              <FeaturesSection />
            </div>
          </div>
        </div>
      </main>
      
      {/* PWA Features */}
      <PWAFeatures />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}