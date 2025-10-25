"use client";

import useLatestProducts from "@/app/hooks/product/useLatestProducts";
import useFeaturedProducts from "@/app/hooks/product/useFeaturedProducts";
import useDiscountProducts from "@/app/hooks/product/useDiscountProducts";
import usePopularProducts from "@/app/hooks/product/usePopularProducts";
import ProductsCarousel from "@/app/components/product/ProductsCarousel";

export default function HomePage() {
  const { products, loading } = useLatestProducts();
  const { featured, loadingFeatured } = useFeaturedProducts();
  const { discounts, loadingDiscounts } = useDiscountProducts();
  const { populars, loadingPopular } = usePopularProducts();

  return (
    <div className="w-11/12 mx-auto">
      {!loading && (
        <ProductsCarousel
          title="🆕 جدیدترین محصولات"
          products={products}
          section="latest" 
          autoPlay={true}     // 🟢 فعال شدن حالت اسکرول خودکار
          interval={5000} 
        />
      )}
      {!loadingFeatured && (
        <ProductsCarousel
          title="⭐ محصولات ویژه"
          products={featured}
          section="featured"
          autoPlay={true}     // 🟢 فعال شدن حالت اسکرول خودکار
          interval={5000} 
        />
      )}
      {!loadingDiscounts && (
        <ProductsCarousel
          title="💸 تخفیف‌های ویژه"
          products={discounts}
          section="discounts"
          autoPlay={true}     // 🟢 فعال شدن حالت اسکرول خودکار
          interval={5000} 
        />
      )}
      {!loadingPopular && (
        <ProductsCarousel
          title="❤️ محصولات محبوب"
          products={populars}
          section="popular"
          autoPlay={true}     // 🟢 فعال شدن حالت اسکرول خودکار
          interval={5000} 
        />
      )}
    </div>
  );
}
