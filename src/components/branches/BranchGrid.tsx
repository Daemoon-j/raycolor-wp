
import type { Branch } from "@/src/types/branch";

import BranchCard from "@/src/components/branches/BranchCard";

interface BranchGridProps {
  branches: Branch[];
  availableImageIds: string[];
}

export default function BranchGrid({
  branches,
  availableImageIds,
}: BranchGridProps) {
  const availableImages = new Set(availableImageIds);

  if (branches.length === 0) {
    return (
      <div className="rounded-2xl border border-foreground/10 bg-brand-cream p-8 text-center">

        <p className="font-heading font-bold text-foreground">
          No se encontraron sucursales
        </p>

        <p className="mt-2 text-sm text-body-text">
          Por el momento no hay sucursales disponibles
          para mostrar.
        </p>

      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">

      {branches.map((branch) => (
        <BranchCard
          key={branch.id}
          branch={branch}
          hasImage={availableImages.has(branch.id)}
        />
      ))}

    </div>
  );
}
