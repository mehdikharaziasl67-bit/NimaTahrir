import useAxiosPrivate from "./useAxiosPrivate";
import { useCart } from '@/app/hooks/cart/useCart';
export function useUpdateCartItem() {
  const axiosPrivate = useAxiosPrivate();
  const {fetchCart}=useCart();
  const updateQuantity = async (cartItemId: number, quantity: number) => {
    try {
      await axiosPrivate.put(`/cart/item/${cartItemId}`, { quantity });
      await fetchCart();
      
      return true;
    } catch (error) {
      console.error("خطا در تغییر تعداد:", error);
      return false;
    }
  };

  return { updateQuantity };
}
