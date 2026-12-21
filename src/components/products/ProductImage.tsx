
"use client";

import { useState } from "react";
import Image from "next/image";
import { Package } from "lucide-react";

import {
  getProductImagePath,
} from "@/src/lib/catalog-assets";

interface ProductImageProps {
  productId: string;
  productName: string;
  hasImage: boolean;
}

export default function ProductImage({
  productId,
  productName,
  hasImage,
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  const showFallback = !hasImage || hasError;

  return (
    <div className="relative isolate aspect-4/3 overflow-hidden bg-brand-cream">

      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-3/5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-orange/30"
      />

      {showFallback ? (

        /* Image fallback */
        <div className="flex h-full flex-col items-center justify-center gap-3 text-brand-brown">

          <Package
            aria-hidden="true"
            className="size-16 opacity-60"
            strokeWidth={1.25}
          />

          <span className="text-xs font-medium">
            Imagen no disponible
          </span>

        </div>

      ) : (

        /* Product image */
        <div className="absolute inset-5 transition-transform duration-300 motion-safe:group-hover:scale-105">

          <Image
            src={getProductImagePath(productId)}
            alt={productName}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-contain"
            onError={() => setHasError(true)}
          />

        </div>

      )}

    </div>
  );
}
