'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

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

interface CategoryContextType {
  categories: Category[];
  setCategories: (categories: Category[]) => void;
}

const CategoryContext = createContext<CategoryContextType | undefined>(undefined);

export function CategoryProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<Category[]>([]);

  return (
    <CategoryContext.Provider value={{ categories, setCategories }}>
      {children}
    </CategoryContext.Provider>
  );
}

export function useCategoryContext() {
  const context = useContext(CategoryContext);
  if (context === undefined) {
    throw new Error('useCategoryContext must be used within a CategoryProvider');
  }
  return context;
}