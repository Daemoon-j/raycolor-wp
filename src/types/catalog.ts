export interface Category {
  id: string;
  code: string | null;
  name: string;
  order: number;
  active: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  description: string;
  features: string[];
  presentations: string[];
  hasTechnicalSheet: boolean;
  featured: boolean;
  active: boolean;
}