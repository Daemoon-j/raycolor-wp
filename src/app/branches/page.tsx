
import BranchesHeader from "@/src/components/branches/BranchesHeader";
import BranchGrid from "@/src/components/branches/BranchGrid";

import { getBranches } from "@/src/lib/branches";

import { getAvailableBranchImages } from "@/src/lib/branch-resources";

export default function BranchesPage() {
  const branches = getBranches();

  const availableImageIds =
    getAvailableBranchImages(branches);

  return (
    <main>

      {/* Branches header */}
      <BranchesHeader
        branchCount={branches.length}
      />

      {/* Branches directory */}
      <section
        id="branch-directory"
        className="mx-auto max-w-standard scroll-mt-header px-gutter py-10 sm:py-12 lg:py-14"
      >

        {/* Directory heading */}
        <div className="mb-8">

          <h2 className="text-section font-black tracking-tight text-foreground">
            Encuentra tu sucursal
          </h2>

          <p className="mt-3 max-w-2xl text-body leading-relaxed text-body-text">
            Conoce nuestras ubicaciones, horarios de
            atención y medios de contacto.
          </p>

        </div>

        {/* Branch grid */}
        <BranchGrid
          branches={branches}
          availableImageIds={availableImageIds}
        />

      </section>

    </main>
  );
}
