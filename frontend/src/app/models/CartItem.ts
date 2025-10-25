// app/models/CartItem.ts
import { Product } from './Product';

export interface CartItem {
  cart_item_id: number;  // شناسه آیتم در سبد
  product: Product;      // محصول مرتبط
  quantity: number;      // تعداد
  total_price: number;   // قیمت کل = quantity * (discount_price || price)
}
