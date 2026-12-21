
import { notFound } from "next/navigation";
import ProductScrollReset from "@/src/components/products/ProductScrollReset";
import ProductDetails from "@/src/components/products/ProductDetails";

import {
  getProducts,
  getProductBySlug,
  getCategoryById,
  getProductsByCategory,
} from "@/src/lib/catalog";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getProducts().map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getCategoryById(
    product.categoryId
  );

  if (!category) {
    notFound();
  }

  const relatedProducts = getProductsByCategory(
    product.categoryId
  )
    .filter(
      (relatedProduct) =>
        relatedProduct.id !== product.id
    )
    .sort((first, second) =>
      first.name.localeCompare(
        second.name,
        "es",
        { sensitivity: "base" }
      )
    )
    .slice(0, 4);

  return (
    <main>
      <ProductScrollReset slug={product.slug} />

      <ProductDetails
        product={product}
        category={category}
        relatedProducts={relatedProducts}
      />
    </main>
  );
}
