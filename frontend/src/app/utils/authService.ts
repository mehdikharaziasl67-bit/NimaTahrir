// src/services/authService.ts

import axios from 'axios';

const API_URL = 'http://localhost:8000/api'; // آدرس بک‌اند خودت رو تنظیم کن

export async function login(email: string, password: string) {
  try {
    const response = await axios.post(`${API_URL}/login`, {
      email,
      password,
    });

    const { access_token } = response.data;

    // ذخیره توکن در localStorage (یا cookie)
    localStorage.setItem('access_token', access_token);

    return access_token;
  } catch (error: any) {
    console.error('Login failed:', error.response?.data || error.message);
    throw error;
  }
}
