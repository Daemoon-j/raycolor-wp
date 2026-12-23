import { Globe2, Store } from "lucide-react";

interface DistributorsIllustrationProps {
  distributorCount: number;
  stateCount: number;
}

export default function DistributorsIllustration({
  distributorCount,
  stateCount,
}: DistributorsIllustrationProps) {
  return (
    <div
      aria-hidden="true"
      className="relative isolate mx-auto aspect-5/4 w-full max-w-105"
    >
      {/* Decorative rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="absolute aspect-square w-full rounded-full border border-brand-red/15" />
        <div className="absolute aspect-square w-4/5 rounded-full border border-brand-red/15" />
        <div className="absolute aspect-square w-3/5 rounded-full border border-brand-red/15" />
        <div className="absolute aspect-square w-2/5 rounded-full border border-brand-red/15" />
      </div>

      {/* Decorative dots */}
      <div className="absolute top-[18%] left-[15%] size-2 rounded-full bg-brand-red/30" />
      <div className="absolute top-[12%] right-[25%] size-3 rounded-full bg-brand-red/20" />
      <div className="absolute bottom-[15%] left-[25%] size-3 rounded-full bg-brand-red/20" />
      <div className="absolute right-[10%] bottom-[35%] size-2 rounded-full bg-brand-red/30" />

      {/* Distribution network */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 360 300"
          className="h-[90%] w-auto overflow-visible"
          fill="none"
        >
          <defs>
            <linearGradient
              id="distributor-pin-gradient"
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
              id="distributor-pin-shadow"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feDropShadow
                dx="0"
                dy="6"
                stdDeviation="6"
                floodColor="#704010"
                floodOpacity="0.18"
              />
            </filter>
          </defs>

          {/* Ground shadow */}
          <ellipse
            cx="180"
            cy="270"
            rx="105"
            ry="14"
            fill="var(--color-brand-brown)"
            opacity="0.08"
          />

          {/* Network connections */}
          <g
            stroke="var(--color-brand-red)"
            strokeWidth="2"
            strokeDasharray="6 7"
            opacity="0.4"
          >
            <path d="M85 85 L180 155" />
            <path d="M180 155 L280 100" />
            <path d="M180 155 L115 235" />
            <path d="M85 85 L280 100" />
            <path d="M280 100 L115 235" />
          </g>

          {/* Secondary location pins */}
          <g
            fill="url(#distributor-pin-gradient)"
            filter="url(#distributor-pin-shadow)"
          >
            <g transform="translate(85 85) scale(0.8)">
              <path d="M0 32 C-10 18 -30 0 -30 -18 A30 30 0 1 1 30 -18 C30 0 10 18 0 32 Z" />
              <circle
                cy="-18"
                r="11"
                fill="var(--color-brand-cream)"
              />
            </g>

            <g transform="translate(280 100) scale(0.85)">
              <path d="M0 32 C-10 18 -30 0 -30 -18 A30 30 0 1 1 30 -18 C30 0 10 18 0 32 Z" />
              <circle
                cy="-18"
                r="11"
                fill="var(--color-brand-cream)"
              />
            </g>

            <g transform="translate(115 235) scale(0.7)">
              <path d="M0 32 C-10 18 -30 0 -30 -18 A30 30 0 1 1 30 -18 C30 0 10 18 0 32 Z" />
              <circle
                cy="-18"
                r="11"
                fill="var(--color-brand-cream)"
              />
            </g>
          </g>

          {/* Main location pin */}
          <g
            transform="translate(180 155) scale(1.65)"
            filter="url(#distributor-pin-shadow)"
          >
            <path
              d="M0 32 C-10 18 -30 0 -30 -18 A30 30 0 1 1 30 -18 C30 0 10 18 0 32 Z"
              fill="url(#distributor-pin-gradient)"
            />
            <circle
              cy="-18"
              r="12"
              fill="var(--color-brand-cream)"
            />
          </g>
        </svg>
      </div>

      {/* Distributor count */}
      <div className="absolute top-[8%] left-0 flex items-center gap-3 rounded-2xl border border-white/80 bg-white p-3 shadow-lg sm:p-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-cream sm:size-12">
          <Store className="size-5 text-brand-red sm:size-6" />
        </div>

        <div>
          <p className="font-heading text-xs font-bold text-foreground sm:text-sm">
            {distributorCount} distribuidores
          </p>

          <p className="mt-1 text-xs text-muted">
            Red comercial
          </p>
        </div>
      </div>

      {/* State count */}
      <div className="absolute right-0 bottom-[12%] flex items-center gap-3 rounded-2xl border border-white/80 bg-white p-3 shadow-lg sm:p-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-cream sm:size-12">
          <Globe2 className="size-5 text-brand-red sm:size-6" />
        </div>

        <div>
          <p className="font-heading text-xs font-bold text-foreground sm:text-sm">
            {stateCount} estados
          </p>

          <p className="mt-1 text-xs text-muted">
            En México
          </p>
        </div>
      </div>
    </div>
  );
}