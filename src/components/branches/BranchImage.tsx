
"use client";

import Image from "next/image";

import { useState } from "react";

import { Store } from "lucide-react";

interface BranchImageProps {
  branchId: string;
  branchName: string;
  hasImage: boolean;
}

export default function BranchImage({
  branchId,
  branchName,
  hasImage,
}: BranchImageProps) {
  const [hasError, setHasError] = useState(false);

  const showFallback = !hasImage || hasError;

  return (
    <div className="relative isolate aspect-video overflow-hidden bg-brand-cream">

      {showFallback ? (
        <>

          {/* Decorative background */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-br from-brand-cream to-brand-orange/60"
          />

          {/* Decorative circles */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 flex items-center justify-center"
          >
            <div className="absolute size-80 rounded-full border border-brand-red/10" />

            <div className="absolute size-64 rounded-full border border-brand-red/10" />

            <div className="absolute size-48 rounded-full border border-brand-red/10" />

            <div className="absolute size-32 rounded-full border border-brand-red/10" />
          </div>

          {/* Fallback content */}
          <div className="flex h-full flex-col items-center justify-center">

            <div className="flex size-16 items-center justify-center rounded-2xl bg-white shadow-sm">

              <Store
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-9 text-brand-red"
              />

            </div>

            <p className="mt-3 font-heading text-base font-bold text-foreground">
              Ray Color
            </p>

            <p className="mt-1 text-xs text-secondary-text">
              Sucursal
            </p>

          </div>

        </>
      ) : (
        <Image
          src={`/branches/${branchId}/image.webp`}
          alt={`Sucursal Ray Color ${branchName}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          onError={() => setHasError(true)}
        />
      )}

    </div>
  );
}
