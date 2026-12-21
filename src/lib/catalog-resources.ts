
import { existsSync } from "node:fs";
import path from "node:path";

import type { Product } from "@/src/types/catalog";

export function hasProductImage(
  productId: string
): boolean {
  const imagePath = path.join(
    process.cwd(),
    "public",
    "catalog",
    "products",
    productId,
    "image.webp"
  );

  return existsSync(imagePath);
}

export function getAvailableProductImages(
  products: Product[]
): string[] {
  return products
    .filter((product) =>
      hasProductImage(product.id)
    )
    .map((product) => product.id);
}
