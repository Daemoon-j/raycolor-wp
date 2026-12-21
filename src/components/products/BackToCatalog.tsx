
"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import {
  requestCatalogRestore,
} from "@/src/lib/catalog-session";

export default function BackToCatalog() {
  return (
    <Link
      href="/products/"
      scroll={false}
      onClick={requestCatalogRestore}
      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-brown transition-colors hover:text-brand-red-dark hover:underline"
    >
      <ArrowLeft
        aria-hidden="true"
        className="size-4"
      />

      Volver al catálogo
    </Link>
  );
}
