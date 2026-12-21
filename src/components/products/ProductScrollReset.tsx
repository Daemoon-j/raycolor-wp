"use client";

import { useEffect } from "react";

interface ProductScrollResetProps {
  slug: string;
}

export default function ProductScrollReset({
  slug,
}: ProductScrollResetProps) {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [slug]);

  return null;
}