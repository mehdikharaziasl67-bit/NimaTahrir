"use client";

import { useEffect, useState } from "react";
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";

interface Product {
  id: number;
  name: string;
  price: number;
  discount?: number;
  image: string;
}

export default function HomeProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const axiosPrivate=useAxiosPrivate();

  useEffect(() => {
    const fetchProduct = async()=>{ 
        try{
        const res=await axiosPrivate.get<Product[]>('/products/latestProduct');
        setProducts(res.data);
        } catch (err) {
        console.error("خطا در دریافت محصولات:", err);
      }
    };
    fetchProduct();
  }, [axiosPrivate]);

  return (
    <div className="w-11/12 mx-auto mt-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">جدیدترین محصولات</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl p-4 transition transform hover:scale-105"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-cover rounded-lg"
            />
            <h3 className="mt-3 text-lg font-semibold">{product.name}</h3>

            {product.discount ? (
              <div className="mt-2">
                <span className="text-red-600 font-bold">
                  {(product.price * (1 - product.discount / 100)).toLocaleString()} تومان
                </span>
                <span className="line-through text-gray-400 ml-2 text-sm">
                  {product.price.toLocaleString()}
                </span>
              </div>
            ) : (
              <p className="mt-2 text-purple-700 font-bold">
                {product.price.toLocaleString()} تومان
              </p>
            )}

            <button className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition">
              افزودن به سبد
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
