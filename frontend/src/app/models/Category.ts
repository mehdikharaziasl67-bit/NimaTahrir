export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
  image?: string | null;
  parent_id?: number | null;
  order: number;
  status: 'active' | 'inactive';
  meta_title?: string | null;
  meta_description?: string | null;
  meta_keywords?: string | null;
  parent?: Category | null;
  children?: Category[];
  created_at?: string;
  updated_at?: string;
}