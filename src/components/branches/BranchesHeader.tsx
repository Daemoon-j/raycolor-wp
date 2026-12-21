
import Link from "next/link";

import { ChevronRight } from "lucide-react";

import BranchesIllustration from "@/src/components/branches/BranchesIllustration";

interface BranchesHeaderProps {
  branchCount: number;
}

export default function BranchesHeader({
  branchCount,
}: BranchesHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-r from-brand-cream via-brand-orange/65 to-brand-orange">

      <div className="mx-auto max-w-standard px-gutter py-5 sm:py-6 lg:py-8">

        {/* Breadcrumb */}
        <nav
          aria-label="Ruta de navegación"
          className="mb-4 lg:mb-5"
        >
          <ol className="flex items-center gap-2 text-sm text-secondary-text">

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

            <li
              aria-current="page"
              className="font-semibold text-foreground"
            >
              Sucursales
            </li>

          </ol>
        </nav>

        {/* Banner layout */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">

          {/* Banner content */}
          <div>

            {/* Eyebrow */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-brand-red/10 px-4 py-2">

              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-brand-red"
              />

              <p className="text-eyebrow font-bold tracking-widest text-brand-red-dark uppercase">
                Estamos cerca de ti
              </p>

            </div>

            {/* Main heading */}
            <h1 className="text-display leading-[1.1] font-black tracking-tight text-foreground">

              <span className="block">
                Nuestras
              </span>

              <span className="block text-brand-red-dark">
                sucursales
              </span>

            </h1>

            {/* Description */}
            <p className="mt-5 max-w-xl text-body leading-relaxed text-body-text">
              Encuentra tu sucursal Ray Color y recibe
              atención especializada para tus proyectos
              de impresión.
            </p>

            {/* National presence */}
            <div className="mt-6 flex items-center gap-2">

              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-brand-red"
              />

              <p className="text-sm font-semibold text-brand-red-dark">
                Presencia nacional
              </p>

            </div>

          </div>

          {/* Banner illustration */}
          <BranchesIllustration
            branchCount={branchCount}
          />

        </div>

      </div>

    </section>
  );
}
