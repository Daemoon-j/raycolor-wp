
"use client"
import {
  requestCatalogRestore,
} from "@/src/lib/catalog-session";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

import type { Product } from "@/src/types/catalog";

import ProductImage from "./ProductImage";
import ShareTechnicalSheet from "./ShareTechnicalSheet";

interface ProductCardProps {
  product: Product;
  categoryName: string;
  hasImage: boolean;
}

export default function ProductCard({
  product,
  categoryName,
  hasImage,
}: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-brand-brown/10 bg-white transition-shadow duration-300 hover:shadow-lg">

      {/* Product image */}
      <ProductImage
        key={product.id}
        productId={product.id}
        productName={product.name}
        hasImage={hasImage}
      />

      {/* Product information */}
      <div className="flex flex-1 flex-col p-5">

        {/* Category */}
        <div className="mb-3">
          <span className="inline-block rounded-md bg-brand-orange/40 px-3 py-1 text-xs font-semibold text-brand-brown">
            {categoryName}
          </span>
        </div>

        {/* Product name */}
        <h3 className="mb-3 text-lg leading-snug font-bold text-brand-brown">
          {product.name}
        </h3>

        {/* Technical sheet indicator */}
        <div className="mb-5 min-h-6">

          {product.hasTechnicalSheet && (
            <div className="flex items-center gap-2 text-xs text-body-text">

              <FileText
                aria-hidden="true"
                className="size-4 shrink-0 text-brand-brown"
              />

              <span>
                Ficha técnica disponible
              </span>

            </div>
          )}

        </div>

        {/* Product details link */}
        <Link
          href={`/products/${product.slug}/`}
          scroll={true}
          onClick={requestCatalogRestore}
          aria-label={`Ver producto: ${product.name}`}
          className="mt-auto inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand-orange px-4 py-3 text-sm font-bold text-brand-brown transition-colors duration-200 hover:bg-brand-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-brown"
        >
          Ver producto

          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
          />

        </Link>

        {/* Share technical sheet */}
        {product.hasTechnicalSheet && (
          <div className="mt-3">
            <ShareTechnicalSheet product={product} />
          </div>
        )}

      </div>
    </article>
  );
}
