// CartContext.tsx
"use client";
import { createContext, useContext, ReactNode } from "react";
import { useCart } from "@/app/hooks/cart/useCart";

type CartContextType = ReturnType<typeof useCart>;

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useCart(); // هوک بالا
  return <CartContext.Provider value={cart}>{children}</CartContext.Provider>;
}

export function useCartStore() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCartStore باید داخل CartProvider استفاده شود");
  return context;
}
