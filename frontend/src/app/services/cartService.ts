import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL; // مثلا http://localhost:8000/api

export const getCartCount = async (token: string): Promise<number> => {
  try {
    const response = await axios.get<{ count: number }>(
      `${API_URL}/cart/count`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data.count;
  } catch (error) {
    console.error("Error fetching cart count:", error);
    return 0;
  }
};
