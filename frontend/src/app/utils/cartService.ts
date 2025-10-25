// lib/cartService.ts
import axios from 'axios';



export async function fetchCart() {
  const token = localStorage.getItem('access_token');
  try {
    const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/cart`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error: any) {
    throw error;
  }
}
