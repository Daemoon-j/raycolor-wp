"use client";

import Link from "next/link";
import { useState } from "react";

const whatsapp = "https://wa.me/525543703082";

const navigationLinks = [
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Productos", href: "/#productos" },
  { label: "Infraestructura", href: "/#infraestructura" },
  { label: "Contacto", href: "/#contacto" },
];

export default function MobileMenu() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile controls */}
      <div className="flex items-center gap-3 md:hidden">
        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-[#e5262b] px-4 py-2 text-xs font-bold text-white"
        >
          Cotizar
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          className="text-2xl font-bold text-[#704010]"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav className="absolute left-0 top-full flex w-full flex-col gap-5 border-t border-[#704010]/10 bg-[#fff4df] px-6 py-6 md:hidden">
          {navigationLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-semibold text-[#704010] transition-colors hover:text-[#e5262b]"
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}