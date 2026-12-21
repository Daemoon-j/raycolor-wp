
"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";

import type { Product } from "@/src/types/catalog";

import {
  getTechnicalSheetPath,
} from "@/src/lib/catalog-assets";

import ShareTechnicalSheetDialog
  from "./ShareTechnicalSheetDialog";

interface ShareTechnicalSheetProps {
  product: Product;
}

export default function ShareTechnicalSheet({
  product,
}: ShareTechnicalSheetProps) {
  const [isOpen, setIsOpen] = useState(false);

  const [technicalSheetUrl, setTechnicalSheetUrl] =
    useState("");

  const technicalSheetPath =
    getTechnicalSheetPath(product);

  if (!technicalSheetPath) {
    return null;
  }

  function handleOpen() {
    if (!technicalSheetPath) {
      return;
    }

    const absoluteUrl = new URL(
      technicalSheetPath,
      window.location.origin
    ).href;

    setTechnicalSheetUrl(absoluteUrl);
    setIsOpen(true);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        aria-haspopup="dialog"
        aria-label={`Compartir ficha técnica de ${product.name}`}
        className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-whatsapp bg-whatsapp-light px-4 py-3 text-sm font-bold text-whatsapp-dark transition-colors hover:bg-whatsapp hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
      >
        <MessageCircle
          aria-hidden="true"
          className="size-4 shrink-0"
        />

        Compartir ficha técnica
      </button>

      {isOpen && (
        <ShareTechnicalSheetDialog
          productName={product.name}
          technicalSheetUrl={technicalSheetUrl}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
