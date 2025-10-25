'use client';

import { useAuth } from '@/app/components/Context/AuthContext';


// یک هوک آماده که همیشه api با توکن رو برمی‌گردونه
export const useApi = () => {
  const { token } = useAuth();
  return createApi(() => token);
};
