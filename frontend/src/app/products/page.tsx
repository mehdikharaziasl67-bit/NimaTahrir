'use client';

import { useState, useEffect } from "react";
import ProductCategoryPage from "@/app/components/product/ProductCategoryPage";
import { Product } from "@/app/models/Product";
import axios from "@/app/utils/axios";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // This is a placeholder - you would need to implement the actual API endpoint
        const response = await axios.get<Product[]>('/products');
        setProducts(response.data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError("خطا در دریافت محصولات");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <ProductCategoryPage
      products={products}
      loading={loading}
      categoryName="همه محصولات"
    />
  );
}
