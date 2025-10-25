// app/Params.ts
export interface PageProps {
  params: {
    id: string;
  };
  searchParams?: {
    [key: string]: string | string[] | undefined;
  };
}
export interface PropProduct {
  id: number
  title: string
  image: string
  image_url: string; // بجای image
  description: string
  price: number
  discount?: number; // ← درصد تخفیف اختیاری
  timeinput: string
  timeupdate: string | null
}
export interface AuthResponse {
  status: boolean;
  message: string;
  access_token: string;
  user: PropUser; // بهتره نوع دقیق یوزر رو مشخص کنی

}
export interface PropUser {
  id: number;
  phone: string;
  full_name: string;
  email: string;
  profile_image: string;
  address: string;
  postal_code: string;
  created_at: Date;
  updated_at: Date | null;
}

export interface PropCart {
  id: number
  user_id: number // چون bigint توی TS وجود نداره، معمولاً number یا string استفاده میشه
  status: 'active' | 'completed' | 'abandoned' // enum
  total_price: number
  discount_amount: number
  shipping_cost: number
}
interface CartItem {
  id: number;
  productId: number;
  quantity: number;
  price: number;
  totalPrice: number;
}

export interface Cart {
  id: number;
  userId: number;
  status: "active" | "completed" | "abandoned";
  totalPrice: number;
  discountAmount: number;
  shippingCost: number;
  items: CartItem[];
}

export interface PropAut {
  id: number
  name: string
  phone_number: string
}
export interface PropsType {
  params: {
    id: string
  }
  searchParams?: { [key: string]: string | string[] | undefined }
}
export interface Props {
  id: number
}
export interface PropsTypeProduct {
  product: PropProduct[]
}
export type PropsTypeId = PropsType


interface AuthContextType {
  isLoggedIn: boolean;
  login: (token: string) => void;
  logout: () => void;
}
export interface AuthState {
  accessToken: string | null;
  expiresAt: number | null; // زمان انقضا به صورت timestamp
}