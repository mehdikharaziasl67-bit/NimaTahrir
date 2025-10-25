// مدل ادمین
export interface Admin {
  id: number;
  full_name: string;
  phone_number: string;
  email: string;
  role: 'admin' | 'super_admin';
  permissions: string[];
  is_super_admin: boolean;
  is_active: boolean;
  last_login_at: string | null;
  created_at: string;
  updated_at: string;
}

// پاسخ‌های API ورود ادمین
export interface CheckAdminResponse {
  exists: boolean;
  message: string;
}

export interface SendOtpResponse {
  message: string;
  method: 'sms' | 'email';
  contact: string;
}

export interface VerifyOtpResponse {
  message: string;
  access_token: string;
  token_type: string;
  expires_in: number;
  admin: Admin;
}

// پاسخ خطا
export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}