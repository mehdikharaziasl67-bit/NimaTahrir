'use client';

import { useState, useEffect } from 'react';
import useAuth from '@/app/hooks/auth/useAuth';
import useAxiosPrivate from '@/app/hooks/useAxiosPrivate';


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
  children: Category[]; // همیشه آرایه حتی اگر زیر دسته نداشته باشه
}

interface UseCategoryTreeResult {
  categories: Category[];
  isLoading: boolean;
  error: Error | null;
}

// متغیر سراسری برای کش دسته‌بندی‌ها
let cachedCategories: Category[] | null = null;
let isFetching = false;
let fetchPromise: Promise<Category[]> | null = null;

export function useCategory(): UseCategoryTreeResult {
  const { auth } = useAuth();
  const axiosPrivate = useAxiosPrivate();

  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // اگر داده‌ها قبلاً کش شده‌اند، از کش استفاده کن
    if (cachedCategories) {
      setCategories(cachedCategories);
      setIsLoading(false);
      return;
    }

    // اگر در حال واکشی هستیم، صبر کن تا تموم بشه
    if (isFetching && fetchPromise) {
      fetchPromise.then(data => {
        setCategories(data);
        setIsLoading(false);
      }).catch(err => {
        setError(err);
        setIsLoading(false);
      });
      return;
    }

    let cancel = false;

    async function fetchCategories() {
      isFetching = true;
      setIsLoading(true);
      setError(null);

      try {
        // Directly fetch the tree structure from the dedicated endpoint
        const res = await axiosPrivate.get<Category[]>('/categories/tree');
        if (!cancel) {
          cachedCategories = res.data;
          setCategories(res.data);
        }
        return res.data;
      } catch (err) {
        if (!cancel) setError(err as Error);
        throw err;
      } finally {
        if (!cancel) setIsLoading(false);
        isFetching = false;
        fetchPromise = null;
      }
    }

    fetchPromise = fetchCategories();

    return () => {
      cancel = true;
    };
  }, [auth.accessToken]);

  return { categories, isLoading, error };
}