
import type { Product } from "@/src/types/catalog";

import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  categoryNames: ReadonlyMap<string, string>;
  availableImages: ReadonlySet<string>;
}

export default function ProductGrid({
  products,
  categoryNames,
  availableImages,
}: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          categoryName={
            categoryNames.get(product.categoryId) ??
            "Sin categoría"
          }
          hasImage={availableImages.has(product.id)}
        />
      ))}

    </div>
  );
}
