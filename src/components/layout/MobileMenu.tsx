"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { siteConfig } from "@/src/config/site";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedDropdown, setExpandedDropdown] =
  useState<string | null>(null);

  function closeMenu() {
    setIsOpen(false);
    setExpandedDropdown(null);
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        document.getElementById("mobile-menu-toggle")?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:hidden">

      {/* Mobile quote button */}
      <a
        href={siteConfig.contact.whatsapp.url}
        target="_blank"
        rel="noreferrer"
        className="rounded-full bg-brand-red px-3 py-2.5 text-xs font-bold whitespace-nowrap text-white transition-colors hover:bg-brand-red-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red sm:px-5 sm:text-sm"
      >
        Cotizar
      </a>

      {/* Menu toggle */}
      <button
        id="mobile-menu-toggle"
        type="button"
        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => {
          if (isOpen) {
            closeMenu();
          } else {
            setIsOpen(true);
          }
        }}
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-brand-brown transition-colors hover:bg-brand-brown/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
      >
        {isOpen ? (
          <X className="size-6 shrink-0" aria-hidden="true" />
        ) : (
          <Menu className="size-6 shrink-0" aria-hidden="true" />
        )}
      </button>

      {/* Mobile navigation */}
      <nav
        id="mobile-navigation"
        aria-label="Navegación móvil"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--spacing-header))] overflow-y-auto border-t border-brand-brown/10 bg-brand-cream px-6 py-4 shadow-lg lg:hidden"
      >
        {siteConfig.navigation.map((item) =>
          "children" in item ? (
            <div key={item.label}>
              {/* Dropdown trigger */}
              <button
                type="button"
                aria-expanded={expandedDropdown === item.label}
                onClick={() =>
                  setExpandedDropdown((previous) =>
                    previous === item.label ? null : item.label
                  )
                }
                className="flex w-full cursor-pointer items-center justify-between rounded-lg px-4 py-3 text-left font-semibold text-brand-brown transition-colors hover:bg-brand-brown/10 hover:text-brand-red focus-visible:outline-2 focus-visible:outline-brand-red"
              >
                {item.label}

                <ChevronDown
                  aria-hidden="true"
                  className={`size-5 transition-transform duration-200 motion-reduce:transition-none ${
                    expandedDropdown === item.label
                      ? "rotate-180"
                      : ""
                  }`}
                />
              </button>

              {/* Dropdown links */}
              {expandedDropdown === item.label && (
                <div className="ml-4 border-l-2 border-brand-red/30 pl-3">
                  {item.children.map(({ label, href }) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={closeMenu}
                      className="block rounded-lg px-4 py-3 text-sm font-medium text-brand-brown transition-colors hover:bg-brand-brown/10 hover:text-brand-red focus-visible:outline-2 focus-visible:outline-brand-red"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="block rounded-lg px-4 py-3 font-semibold text-brand-brown transition-colors hover:bg-brand-brown/10 hover:text-brand-red focus-visible:outline-2 focus-visible:outline-brand-red"
            >
              {item.label}
            </Link>
          )
        )}
      </nav>
    </div>
  );
}