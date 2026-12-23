import { Store } from "lucide-react";

import type { Distributor } from "@/src/types/distributor";

import DistributorCard from "@/src/components/distributors/DistributorCard";

interface DistributorDirectoryProps {
  distributors: Distributor[];
}

export default function DistributorDirectory({
  distributors,
}: DistributorDirectoryProps) {
  if (distributors.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-foreground/10 bg-brand-cream/40 px-6 py-10 text-center">
        <Store
          aria-hidden="true"
          className="mb-4 size-10 text-brand-red"
        />

        <h3 className="font-heading text-xl font-bold text-foreground">
          No hay distribuidores disponibles
        </h3>

        <p className="mt-2 text-sm text-body-text">
          Contacta con nuestro equipo de ventas para recibir
          más información.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {distributors.map((distributor) => (
        <DistributorCard
          key={distributor.id}
          distributor={distributor}
        />
      ))}
    </div>
  );
}