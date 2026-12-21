
import Link from "next/link";

import {
  ChevronRight,
  Download,
  FileText,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

import type {
  Product,
  Category,
} from "@/src/types/catalog";

import { siteConfig } from "@/src/config/site";
import { getTechnicalSheetPath } from "@/src/lib/catalog";

import ProductImage from "./ProductImage";
import ProductCard from "./ProductCard";
import BackToCatalog from "./BackToCatalog";
import ShareTechnicalSheet from "./ShareTechnicalSheet";

import {
  hasProductImage,
} from "@/src/lib/catalog-resources";

interface ProductDetailsProps {
  product: Product;
  category: Category;
  relatedProducts: Product[];
}

export default function ProductDetails({
  product,
  category,
  relatedProducts,
}: ProductDetailsProps) {
  const technicalSheetPath =
    getTechnicalSheetPath(product);

  const whatsappMessage = encodeURIComponent(
    `Hola, me gustaría solicitar información y una cotización del producto ${product.name}.`
  );

  const whatsappUrl =
    `${siteConfig.contact.whatsapp.url}?text=${whatsappMessage}`;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-standard px-gutter py-8 lg:py-12">

        {/* Breadcrumb */}
        <nav
          aria-label="Ruta de navegación"
          className="mb-8"
        >
          <ol className="flex flex-wrap items-center gap-2 text-sm text-brand-brown">

            <li>
              <Link
                href="/"
                className="hover:underline"
              >
                Inicio
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight className="size-4" />
            </li>

            <li>
              <Link
                href="/products/"
                className="hover:underline"
              >
                Productos
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight className="size-4" />
            </li>

            <li
              aria-current="page"
              className="font-semibold"
            >
              {product.name}
            </li>

          </ol>
        </nav>

        {/* Main product layout */}
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">

          {/* Product illustration */}
          <div className="overflow-hidden rounded-2xl border border-brand-brown/10">
            <ProductImage
              key={product.id}
              productId={product.id}
              productName={product.name}
              hasImage={hasProductImage(product.id)}
            />
          </div>

          {/* Product information */}
          <div className="min-w-0">

            {/* Category */}
            <span className="mb-5 inline-block rounded-md bg-brand-orange/40 px-4 py-2 text-sm font-semibold text-brand-brown">
              {category.name}
            </span>

            {/* Product heading */}
            <h1 className="mb-5 text-section leading-tight font-black text-brand-brown">
              {product.name}
            </h1>

            <div
              aria-hidden="true"
              className="mb-6 h-1 w-12 rounded-full bg-brand-red"
            />

            {/* Product description */}
            {product.description.trim() !== "" && (
              <p className="mb-8 text-body leading-relaxed whitespace-pre-line text-body-text">
                {product.description}
              </p>
            )}

            {/* Product features */}
            {product.features.length > 0 && (
              <div className="mb-8">

                <h2 className="mb-4 text-xl font-bold text-brand-brown">
                  Características
                </h2>

                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li
                      key={`${feature}-${index}`}
                      className="flex items-start gap-3 text-body-text"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 size-5 shrink-0 text-brand-brown"
                      />

                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

              </div>
            )}

            {/* Product presentations */}
            {product.presentations.length > 0 && (
              <div className="mb-8">

                <h2 className="mb-4 text-xl font-bold text-brand-brown">
                  Presentaciones
                </h2>

                <ul className="flex flex-wrap gap-3">
                  {product.presentations.map(
                    (presentation, index) => (
                      <li
                        key={`${presentation}-${index}`}
                        className="rounded-lg border border-brand-brown/10 bg-brand-cream px-4 py-2 text-sm font-medium text-brand-brown"
                      >
                        {presentation}
                      </li>
                    )
                  )}
                </ul>

              </div>
            )}

            {/* Technical sheet */}
            {technicalSheetPath && (
              <div className="mb-6 border-t border-brand-brown/10 pt-6">

                <h2 className="mb-4 text-xl font-bold text-brand-brown">
                  Información técnica
                </h2>

                <a
                  href={technicalSheetPath}
                  download={`${product.slug}-technical-sheet.pdf`}
                  className="flex items-center gap-4 rounded-xl border border-brand-brown/10 bg-brand-cream p-4 transition-colors hover:bg-brand-orange/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-brown"
                >
                  <FileText
                    aria-hidden="true"
                    className="size-8 shrink-0 text-brand-brown"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-brand-brown">
                      Descargar ficha técnica
                    </p>

                    <p className="mt-1 text-xs text-body-text">
                      Documento PDF
                    </p>
                  </div>

                  <Download
                    aria-hidden="true"
                    className="size-5 shrink-0 text-brand-brown"
                  />

                </a>

                <div className="mt-3">
                  <ShareTechnicalSheet product={product} />
                </div>

              </div>
            )}

            {/* Quote request */}
            <div className="mt-8">

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-brand-red px-6 py-4 font-heading font-bold text-white transition-colors hover:bg-brand-red-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
              >
                <MessageCircle
                  aria-hidden="true"
                  className="size-5 shrink-0"
                />

                Solicitar cotización
              </a>

              <p className="mt-3 text-center text-sm text-muted">
                Contacta a nuestro equipo de ventas por WhatsApp.
              </p>

            </div>

            {/* Back to catalog */}
            <BackToCatalog />

          </div>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section
            aria-labelledby="related-products-heading"
            className="mt-16 border-t border-brand-brown/10 pt-10 lg:mt-20 lg:pt-12"
          >

            <h2
              id="related-products-heading"
              className="mb-8 text-subheading font-bold text-brand-brown"
            >
              Productos relacionados
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                  categoryName={category.name}
                  hasImage={hasProductImage(relatedProduct.id)}
                />
              ))}

            </div>

          </section>
        )}

      </div>
    </section>
  );
}
