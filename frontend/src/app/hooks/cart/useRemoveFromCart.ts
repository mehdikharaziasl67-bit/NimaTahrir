import useAxiosPrivate from "./useAxiosPrivate";

export function useRemoveFromCart() {
  const axiosPrivate = useAxiosPrivate();

  const removeItem = async (cartItemId: number) => {
    try {
      await axiosPrivate.delete(`/cart/item/${cartItemId}`);
      return true;
    } catch (error) {
      console.error("خطا در حذف آیتم:", error);
      return false;
    }
  };

  return { removeItem };
}
