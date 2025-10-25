// 'use client';

// import { useState, useEffect } from 'react';
// import useAuth from '@/app/hooks/auth/useAuth';
// import useAxiosPrivate from '@/app/hooks/useAxiosPrivate';

// // نوع داده‌ای که از این API میاد
// export interface ParentCategory {
//   id: number;
//   name: string;
//   slug?: string; // اختیاری شد
//   image?: string | null; // اختیاری شد
// }

// interface UseParentCategoriesResult {
//   categories: ParentCategory[];
//   isLoading: boolean;
//   error: Error | null;
// }

// export function useParentCategories(): UseParentCategoriesResult {
//   const { auth } = useAuth();
//   const axiosPrivate = useAxiosPrivate();

//   const [categories, setCategories] = useState<ParentCategory[]>([]);
//   const [isLoading, setIsLoading] = useState<boolean>(true);
//   const [error, setError] = useState<Error | null>(null);

//   useEffect(() => {
//     async function fetchCategories() {
//       setIsLoading(true);
//       setError(null);

//       try {
//         const res = await axiosPrivate.get<ParentCategory[]>('/parent-categories');
//         setCategories(res.data);
//       } catch (err: any) {
//         setError(err instanceof Error ? err : new Error(err?.message || 'Request failed'));
//       } finally {
//         setIsLoading(false);
//       }
//     }

//     fetchCategories();
//   }, [axiosPrivate]);

//   return { categories, isLoading, error };
// }
// File: app/hooks/useCategoryTree.ts
'use client';

import { useState, useEffect } from 'react';
import useAuth from '@/app/hooks/auth/useAuth';
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";

export interface Category {
  id: number;
  name: string;
  slug: string;
  image: string | null;
}

interface UseCategoryTreeResult {
  categories: Category[];
  isLoading: boolean;
  error: Error | null;
}

export function useParentCategories() {
  const axiosPrivate = useAxiosPrivate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  
  useEffect(() => {
    let cancel = false;

    async function fetchAllCategories() {
      setIsLoading(true);
      setError(null);

      // build headers (always an object)
      

      try {
        // fetch flat list
        const res = await axiosPrivate.get<Category[]>('/categories/parents');
        if (cancel) return;
        setCategories(res.data);
        console.log('parent-categories====', res.data);
      } catch (err) {
        if (!cancel) setError(err as Error);
      } finally {
        if (!cancel) setIsLoading(false);
      }
    }

    fetchAllCategories();
    return () => {
      cancel = true;
    };
  }, [axiosPrivate]);
  
  return { categories, isLoading, error };
}
