// File: app/hooks/useCategoryTree.ts
'use client';

import { useState, useEffect } from 'react';
import useAuth from '@/app/hooks/auth/useAuth';
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";

export interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string | null;
  image: string | null;
  description: string;
  parent_id: number | null;
  order: number;
  status: string;
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
  children?: Category[];
}

interface UseCategoryTreeResult {
  categories: Category[];
  isLoading: boolean;
  error: Error | null;
}

export function useCategory(): UseCategoryTreeResult {
  const { auth } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  const axiosPrivate=useAxiosPrivate();
  useEffect(() => {
    let cancel = false;

    async function fetchAllCategories() {
      setIsLoading(true);
      setError(null);

      // build headers (always an object)
      

      try {
        // fetch flat list
        const res = await axiosPrivate.get<Category[]>('/categories');
        if (cancel) return;

        const flat = res.data;
        const map = new Map<number, Category>();
        flat.forEach(cat => {
          map.set(cat.id, { ...cat, children: [] });
        });

        // build tree
        const tree: Category[] = [];
        map.forEach(cat => {
          if (cat.parent_id && map.has(cat.parent_id)) {
            map.get(cat.parent_id)!.children!.push(cat);
          } else {
            tree.push(cat);
          }
        });

        setCategories(tree);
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
  }, [auth.accessToken]);

  return { categories, isLoading, error };
}
