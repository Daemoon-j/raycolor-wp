"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { NavigationLink } from "@/src/types/navigation";

interface NavigationDropdownProps {
  label: string;
  items: readonly NavigationLink[];
}

export default function NavigationDropdown({
  label,
  items,
}: NavigationDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={dropdownRef}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      {/* Dropdown trigger */}
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((previous) => !previous)}
        className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-sm font-heading text-navigation font-semibold tracking-wide text-nav-text transition-colors hover:text-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
      >
        {label}

        <ChevronDown
          aria-hidden="true"
          className={`size-4 transition-transform duration-200 motion-reduce:transition-none ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown links */}
      {isOpen && (
        <div className="absolute top-full left-1/2 z-50 mt-6 min-w-60 -translate-x-1/2 rounded-xl border border-brand-brown/10 bg-brand-cream p-2 shadow-xl">
          {items.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              className="block rounded-lg px-4 py-3 text-sm font-semibold text-nav-text transition-colors hover:bg-brand-brown/10 hover:text-brand-red focus-visible:outline-2 focus-visible:outline-brand-red"
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}