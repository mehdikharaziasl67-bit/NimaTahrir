// app/models/Cart.ts
import { CartItem } from './CartItem';

export interface Cart {
  cart_id: number;         // شناسه سبد
  user_id?: number;        // شناسه کاربر (اختیاری)
  total_price: number;     // مجموع کل سبد
  total_quantity: number;  // تعداد کل آیتم‌ها
  products: CartItem[];    // آیتم‌های سبد
  createdAt?: string;
  updatedAt?: string;
}
