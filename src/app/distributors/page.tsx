import DistributorsHeader from "@/src/components/distributors/DistributorsHeader";
import DistributorDirectory from "@/src/components/distributors/DistributorDirectory";

import {
  getDistributors,
  getDistributorStates,
} from "@/src/lib/distributors";

export default function DistributorsPage() {
  const distributors = getDistributors();
  const states = getDistributorStates();

  return (
    <main>
      {/* Distributors header */}
      <DistributorsHeader
        distributorCount={distributors.length}
        stateCount={states.length}
      />

      {/* Distributors directory */}
      <section
        id="distributor-directory"
        className="mx-auto max-w-standard scroll-mt-header px-gutter py-10 sm:py-12 lg:py-14"
      >
        {/* Directory heading */}
        <div className="mb-8">
          <h2 className="text-section font-black tracking-tight text-foreground">
            Nuestra red de distribuidores
          </h2>

          <p className="mt-3 max-w-2xl text-body leading-relaxed text-body-text">
            Consulta los establecimientos donde puedes encontrar
            nuestros productos y sus medios de contacto.
          </p>
        </div>

        {/* Distributor directory */}
        <DistributorDirectory distributors={distributors} />
      </section>
    </main>
  );
}