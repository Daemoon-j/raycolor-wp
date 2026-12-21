import type { Product } from "@/src/types/catalog";

export function getProductImagePath(
  productId: string
): string {
  return `/catalog/products/${productId}/image.webp`;
}

export function getTechnicalSheetPath(
  product: Product
): string | null {
  if (!product.hasTechnicalSheet) {
    return null;
  }

  return `/catalog/products/${product.id}/technical-sheet.pdf`;
}