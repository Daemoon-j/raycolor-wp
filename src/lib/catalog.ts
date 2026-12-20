import type { Category, Product } from "@/src/types/catalog";

import categoriesData from "@/src/data/catalog/categories.json";

import waterBasedAuxiliaries from "@/src/data/catalog/products/water-based-auxiliaries.json";
import adhesives from "@/src/data/catalog/products/adhesives.json";
import plastisolAuxiliaries from "@/src/data/catalog/products/plastisol-auxiliaries.json";
import rayAccessories from "@/src/data/catalog/products/ray-accessories.json";
import waterBased from "@/src/data/catalog/products/water-based.json";
import plastisolWhites from "@/src/data/catalog/products/plastisol-whites.json";
import emulsions from "@/src/data/catalog/products/emulsions.json";
import paper from "@/src/data/catalog/products/paper.json";
import plastisolPastes from "@/src/data/catalog/products/plastisol-pastes.json";
import cleaningChemicals from "@/src/data/catalog/products/cleaning-chemicals.json";
import ecoplusInks from "@/src/data/catalog/products/ecoplus-inks.json";
import specialties from "@/src/data/catalog/products/specialties.json";
import plastisols from "@/src/data/catalog/products/plastisols.json";

// Categories
const categories: Category[] = categoriesData;

// Products
const products: Product[] = [
  ...waterBasedAuxiliaries,
  ...adhesives,
  ...plastisolAuxiliaries,
  ...rayAccessories,
  ...waterBased,
  ...plastisolWhites,
  ...emulsions,
  ...paper,
  ...plastisolPastes,
  ...cleaningChemicals,
  ...ecoplusInks,
  ...specialties,
  ...plastisols,
];

// Get all active categories
export function getCategories(): Category[] {
  return categories
    .filter((category) => category.active)
    .sort((a, b) => a.order - b.order);
}

// Get category by ID
export function getCategoryById(id: string): Category | undefined {
  return getCategories().find((category) => category.id === id);
}

// Get all active products
export function getProducts(): Product[] {
  const activeCategoryIds = new Set(
    getCategories().map((category) => category.id)
  );

  return products.filter(
    (product) =>
      product.active && activeCategoryIds.has(product.categoryId)
  );
}

// Get products by category
export function getProductsByCategory(categoryId: string): Product[] {
  return getProducts().filter(
    (product) => product.categoryId === categoryId
  );
}

// Get product by slug
export function getProductBySlug(slug: string): Product | undefined {
  return getProducts().find((product) => product.slug === slug);
}

// Get featured products
export function getFeaturedProducts(): Product[] {
  return getProducts().filter((product) => product.featured);
}

// Get product image path
export function getProductImagePath(productId: string): string {
  return `/catalog/products/${productId}/image.webp`;
}

// Get technical sheet path
export function getTechnicalSheetPath(product: Product): string | null {
  if (!product.hasTechnicalSheet) {
    return null;
  }

  return `/catalog/products/${product.id}/technical-sheet.pdf`;
}