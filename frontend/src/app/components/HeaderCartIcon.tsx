"use client";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/app/components/Context/CartContext";

export default function HeaderCartIcon() {
  const { totalQuantity } = useCartStore();

  return (
    <div className="relative cursor-pointer">
      <ShoppingCart size={28} />
      {totalQuantity > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full">
          {totalQuantity}
        </span>
      )}
    </div>
  );
}
