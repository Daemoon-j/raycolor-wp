
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function CatalogHeader() {
  return (
    <section
      aria-labelledby="catalog-heading"
      className="relative isolate overflow-hidden border-b-8 border-brand-accent bg-linear-to-br from-brand-orange via-brand-orange to-brand-cream"
    >
      
        {/* Product illustration */}
        <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full lg:w-2/5"
        >
        <Image
            src="/images/products-example.webp"
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-contain object-right"
        />

        {/* Mobile gradient overlay */}
        <div
            className="absolute inset-0 bg-linear-to-r from-brand-orange via-brand-orange/90 to-brand-orange/10 lg:hidden"
        />
        </div>


      <div className="mx-auto max-w-standard px-gutter">

        {/* Breadcrumb */}
        <nav
          aria-label="Ruta de navegación"
          className="pt-6"
        >
          <ol className="flex items-center gap-2 text-sm text-brand-brown">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-brand-red-dark hover:underline"
              >
                Inicio
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight className="size-4" />
            </li>

            <li aria-current="page" className="font-semibold">
              Productos
            </li>
          </ol>
        </nav>

        {/* Main content */}
        <div className="relative z-10 py-8 sm:py-10 lg:py-12">

          {/* Text content */}
          <div className="min-w-0 lg:max-w-[65%]">

            {/* Eyebrow */}
            <div className="mb-4 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-0.75 w-10 shrink-0 rounded-full bg-brand-red"
              />

              <p className="text-eyebrow font-bold uppercase tracking-widest text-brand-brown">
                Nuestro catálogo
              </p>
            </div>

            {/* Heading */}
            <h1
              id="catalog-heading"
              className="mb-4 text-section leading-tight font-black text-brand-brown"
            >
              Productos Ray Color
            </h1>

            {/* Description */}
            <p className="max-w-xl text-body leading-relaxed text-brand-brown">
              Soluciones para la serigrafía y la industria de la
              impresión. Descubre nuestras diferentes líneas de
              productos.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}
