
import CatalogHeader from "@/src/components/products/CatalogHeader.";
import ProductCatalog from "@/src/components/products/ProductCatalog";

import {
  getCategories,
  getProducts,
} from "@/src/lib/catalog";

import {
  getAvailableProductImages,
} from "@/src/lib/catalog-resources";

export default function ProductsPage() {
  const categories = getCategories();
  const products = getProducts();

  const availableImageIds =
    getAvailableProductImages(products);

  return (
    <main>
      <CatalogHeader />

      <ProductCatalog
        categories={categories}
        products={products}
        availableImageIds={availableImageIds}
      />
    </main>
  );
}
