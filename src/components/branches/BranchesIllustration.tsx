
import {
  Store,
  BadgeCheck,
} from "lucide-react";

interface BranchesIllustrationProps {
  branchCount: number;
}

export default function BranchesIllustration({
  branchCount,
}: BranchesIllustrationProps) {
  return (
    <div className="relative isolate mx-auto aspect-5/4 w-full max-w-105">

      {/* Decorative circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
      >
        <div className="absolute aspect-square w-full rounded-full border border-brand-red/15" />

        <div className="absolute aspect-square w-4/5 rounded-full border border-brand-red/15" />

        <div className="absolute aspect-square w-3/5 rounded-full border border-brand-red/15" />

        <div className="absolute aspect-square w-2/5 rounded-full border border-brand-red/15" />
      </div>

      {/* Decorative dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <span className="absolute top-[14%] left-[18%] size-2 rounded-full bg-brand-red/30" />

        <span className="absolute top-[18%] right-[12%] size-3 rounded-full bg-brand-red/30" />

        <span className="absolute bottom-[16%] left-[20%] size-2 rounded-full bg-brand-red/30" />

        <span className="absolute right-[10%] bottom-[14%] size-2.5 rounded-full bg-brand-red/30" />
      </div>

      {/* Location pin */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 240 280"
          className="h-[82%] w-auto overflow-visible"
        >
          <defs>
            <linearGradient
              id="branches-pin-gradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="var(--color-brand-red)"
              />

              <stop
                offset="100%"
                stopColor="var(--color-brand-red-dark)"
              />
            </linearGradient>

            <filter
              id="branches-pin-shadow"
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
            >
              <feDropShadow
                dx="0"
                dy="10"
                stdDeviation="10"
                floodColor="#BD1D22"
                floodOpacity="0.2"
              />
            </filter>
          </defs>

          {/* Ground shadow */}
          <ellipse
            cx="120"
            cy="265"
            rx="65"
            ry="11"
            fill="var(--color-brand-red-dark)"
            opacity="0.12"
          />

          {/* Pin body */}
          <path
            d="
              M120 250
              C95 215 30 150 30 100
              A90 90 0 1 1 210 100
              C210 150 145 215 120 250
              Z
            "
            fill="url(#branches-pin-gradient)"
            filter="url(#branches-pin-shadow)"
          />

          {/* Pin center */}
          <circle
            cx="120"
            cy="100"
            r="36"
            fill="var(--color-brand-cream)"
          />
        </svg>
      </div>

      {/* Branch count card */}
      <div className="absolute top-[8%] left-0 flex items-center gap-3 rounded-2xl border border-white/80 bg-white p-3 shadow-lg sm:p-4">

        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-cream sm:size-12">

          <Store
            aria-hidden="true"
            className="size-5 text-brand-red sm:size-6"
          />

        </div>

        <div>
          <p className="font-heading text-sm font-bold text-foreground sm:text-base">
            {branchCount}{" "}
            {branchCount === 1
              ? "sucursal"
              : "sucursales"}
          </p>

          <p className="mt-0.5 text-xs text-muted sm:text-sm">
            En México
          </p>
        </div>

      </div>

      {/* Customer service card */}
      <div className="absolute right-0 bottom-[12%] flex items-center gap-3 rounded-2xl border border-white/80 bg-white p-3 shadow-lg sm:p-4">

        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-cream sm:size-12">

          <BadgeCheck
            aria-hidden="true"
            className="size-5 text-brand-red sm:size-6"
          />

        </div>

        <div>
          <p className="font-heading text-sm font-bold text-foreground sm:text-base">
            Atención
          </p>

          <p className="mt-0.5 text-xs text-muted sm:text-sm">
            Especializada
          </p>
        </div>

      </div>

    </div>
  );
}
