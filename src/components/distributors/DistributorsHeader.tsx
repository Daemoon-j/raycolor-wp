import Link from "next/link";
import { ChevronRight } from "lucide-react";
import DistributorsIllustration from "@/src/components/distributors/DistributorsIllustration";
import DistributorDirectory from "@/src/components/distributors/DistributorDirectory";

interface DistributorsHeaderProps {
  distributorCount: number;
  stateCount: number;
}

export default function DistributorsHeader({
  distributorCount,
  stateCount,
}: DistributorsHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-r from-brand-cream via-brand-orange/65 to-brand-orange">
      <div className="mx-auto max-w-standard px-gutter py-5 sm:py-6 lg:py-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Ruta de navegación"
          className="mb-4 lg:mb-5"
        >
          <ol className="flex flex-wrap items-center gap-2 text-sm text-body-text">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-brand-red-dark"
              >
                Inicio
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight className="size-4" />
            </li>

            <li
              aria-current="page"
              className="font-semibold text-brand-red-dark"
            >
              Distribuidores
            </li>
          </ol>
        </nav>

        {/* Header content */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          {/* Text content */}
          <div>
            {/* Eyebrow */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-brand-red/10 px-4 py-2">
              <span className="size-2 rounded-full bg-brand-red" />

              <span className="text-eyebrow font-bold tracking-widest text-brand-red-dark uppercase">
                Nuestra red comercial
              </span>
            </div>

            {/* Main heading */}
            <h1 className="text-display leading-[1.1] font-black tracking-tight text-foreground">
              <span className="block">
                Nuestros
              </span>

              <span className="block text-brand-red-dark">
                distribuidores
              </span>
            </h1>

            {/* Description */}
            <p className="mt-5 max-w-xl text-body leading-relaxed text-body-text">
              Encuentra productos Ray Color a través de nuestra
              red de distribuidores en México.
            </p>

            {/* National presence */}
            <div className="mt-6 flex items-center gap-2">
              <span className="size-2 rounded-full bg-brand-red" />

              <p className="text-sm font-semibold text-brand-red-dark">
                Presencia nacional
              </p>
            </div>
          </div>

          {/* Distribution illustration */}
          <DistributorsIllustration
            distributorCount={distributorCount}
            stateCount={stateCount}
          />
        </div>
      </div>
    </section>
  );
}