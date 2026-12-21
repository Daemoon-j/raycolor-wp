
"use client";

import { useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";

import type { Category } from "@/src/types/catalog";

interface ProductFiltersProps {
  categories: Category[];
  selectedCategory: string;
  productCount: number;
  categoryCounts: Record<string, number>;
  onCategoryChange: (categoryId: string) => void;
}

export default function ProductFilters({
  categories,
  selectedCategory,
  productCount,
  categoryCounts,
  onCategoryChange,
}: ProductFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  function handleCategoryChange(categoryId: string) {
    onCategoryChange(categoryId);
    setIsOpen(false);
  }

  function getCategoryClassName(categoryId: string) {
    const baseClassName =
      "flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-3 text-left text-sm transition-colors duration-200";

    const activeClassName =
      "bg-brand-orange font-bold text-brand-brown";

    const inactiveClassName =
      "text-brand-brown hover:bg-brand-orange/30";

    return `${baseClassName} ${
      selectedCategory === categoryId
        ? activeClassName
        : inactiveClassName
    }`;
  }

  return (
    <aside
      aria-label="Filtros del catálogo"
      className="overflow-hidden rounded-xl bg-brand-cream"
    >

      {/* Desktop heading */}
      <div className="hidden items-center gap-3 bg-brand-orange px-5 py-4 lg:flex">
        <SlidersHorizontal
          aria-hidden="true"
          className="size-5 text-brand-brown"
        />

        <h2 className="text-lg font-bold text-brand-brown">
          Categorías
        </h2>
      </div>

      {/* Mobile toggle */}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="catalog-category-list"
        onClick={() => setIsOpen((previous) => !previous)}
        className="flex w-full cursor-pointer items-center justify-between gap-3 bg-brand-orange px-5 py-4 text-brand-brown lg:hidden"
      >
        <span className="flex items-center gap-3 font-heading font-bold">
          <SlidersHorizontal
            aria-hidden="true"
            className="size-5"
          />
          Categorías
        </span>

        <ChevronDown
          aria-hidden="true"
          className={`size-5 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Category list */}
      <div
        id="catalog-category-list"
        className={`${isOpen ? "block" : "hidden"} p-3 lg:block`}
      >

        {/* All products */}
        <button
          type="button"
          aria-pressed={selectedCategory === "all"}
          onClick={() => handleCategoryChange("all")}
          className={getCategoryClassName("all")}
        >
          <span>Todos los productos</span>
          <span className="shrink-0 text-xs">
            {productCount}
          </span>
        </button>

        {/* Individual categories */}
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            aria-pressed={selectedCategory === category.id}
            onClick={() =>
              handleCategoryChange(category.id)
            }
            className={getCategoryClassName(category.id)}
          >
            <span>{category.name}</span>

            <span className="shrink-0 text-xs">
              {categoryCounts[category.id] ?? 0}
            </span>
          </button>
        ))}

      </div>
    </aside>
  );
}
