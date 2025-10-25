import { useState, useEffect } from 'react';
import axios from '@/app/utils/axios';
import useAuth from '@/app/hooks/auth/useAuth';

interface CartCountResponse {
  total_quantity: number;
  total_items: number;
}

export const useCartCount = () => {
  const [cartCount, setCartCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { auth } = useAuth();

  useEffect(() => {
    const fetchCartCount = async () => {
      // Only fetch if user is logged in
      if (!auth?.user) {
        setCartCount(0);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await axios.get<CartCountResponse>('/cart/count');
        setCartCount(response.data.total_quantity);
        setError(null);
      } catch (err) {
        console.error('Error fetching cart count:', err);
        setError('Failed to fetch cart count');
        setCartCount(0);
      } finally {
        setLoading(false);
      }
    };

    fetchCartCount();
  }, [auth]);

  return { cartCount, loading, error };
};