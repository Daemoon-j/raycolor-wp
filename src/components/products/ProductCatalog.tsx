
"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  saveCatalogState,
  getCatalogState,
  consumeCatalogRestore,
} from "@/src/lib/catalog-session";
import { SearchX, X } from "lucide-react";

import type { Category, Product } from "@/src/types/catalog";

import ProductFilters from "./ProductFilters";
import ProductGrid from "./ProductGrid";
import ProductPagination from "./ProductPagination";
import ProductSearch, {
  type SortOrder,
} from "./ProductSearch";

interface ProductCatalogProps {
  categories: Category[];
  products: Product[];
  availableImageIds: string[];
}

const PRODUCTS_PER_PAGE = 12;

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export default function ProductCatalog({
  categories,
  products,
  availableImageIds,
}: ProductCatalogProps) {

  /* Catalog state */
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("all");
  const [sortOrder, setSortOrder] =
    useState<SortOrder>("asc");
    const [currentPage, setCurrentPage] = useState(1);
    const [isRestored, setIsRestored] = useState(false);

    const [restoreScroll, setRestoreScroll] =
      useState<number | null>(null);


/* Restore catalog state */
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const shouldRestore = consumeCatalogRestore();

      if (shouldRestore) {
        const savedState = getCatalogState();

        if (savedState) {
          setSearchQuery(savedState.searchQuery);
          setSelectedCategory(savedState.selectedCategory);
          setSortOrder(savedState.sortOrder);
          setCurrentPage(savedState.currentPage);
          setRestoreScroll(savedState.scrollPosition);
        }
      }

      setIsRestored(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  
/* Save catalog state */
useEffect(() => {
  if (!isRestored || restoreScroll !== null) {
    return;
  }

  function persistState() {
    saveCatalogState({
      searchQuery,
      selectedCategory,
      sortOrder,
      currentPage,
      scrollPosition: window.scrollY,
    });
  }

  persistState();

  window.addEventListener(
    "scroll",
    persistState,
    { passive: true }
  );

  return () => {
    window.removeEventListener(
      "scroll",
      persistState
    );
  };
}, [
  searchQuery,
  selectedCategory,
  sortOrder,
  currentPage,
  isRestored,
  restoreScroll,
]);


/* Restore scroll position */
useEffect(() => {
  if (!isRestored || restoreScroll === null) {
    return;
  }

  const frame = requestAnimationFrame(() => {
    window.scrollTo({
      top: restoreScroll,
      behavior: "instant",
    });

    setRestoreScroll(null);
  });

  return () => cancelAnimationFrame(frame);
}, [isRestored, restoreScroll]);

/* Available product images */
const availableImages = useMemo(
  () => new Set(availableImageIds),
  [availableImageIds]
);

/* Category lookup */
    const categoryNames = useMemo(() => {
        return new Map(
            categories.map((category) => [
                category.id,
                category.name,
            ])
        );
    }, [categories]);

  /* Category counts */
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};

    for (const product of products) {
      counts[product.categoryId] =
        (counts[product.categoryId] ?? 0) + 1;
    }

    return counts;
  }, [products]);

  /* Filtered and sorted products */
  const filteredProducts = useMemo(() => {
    const normalizedQuery = normalizeText(searchQuery);

    return products
      .filter((product) => {
        const matchesCategory =
          selectedCategory === "all" ||
          product.categoryId === selectedCategory;

        const matchesSearch = normalizeText(
          product.name
        ).includes(normalizedQuery);

        return matchesCategory && matchesSearch;
      })
      .sort((first, second) => {
        const comparison = first.name.localeCompare(
          second.name,
          "es",
          { sensitivity: "base" }
        );

        return sortOrder === "asc"
          ? comparison
          : -comparison;
      });
  }, [products, selectedCategory, searchQuery, sortOrder]);

/* Pagination */
const totalPages = Math.ceil(
  filteredProducts.length / PRODUCTS_PER_PAGE
);

const activePage = Math.min(
  currentPage,
  Math.max(1, totalPages)
);

const paginatedProducts = useMemo(() => {
  const startIndex =
    (activePage - 1) * PRODUCTS_PER_PAGE;

  const endIndex =
    startIndex + PRODUCTS_PER_PAGE;

  return filteredProducts.slice(
    startIndex,
    endIndex
  );
}, [filteredProducts, activePage]);

  /* Selected category name */
  const selectedCategoryName =
    categories.find(
      (category) => category.id === selectedCategory
    )?.name ?? "Todos los productos";

  /* Active filters */
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "all" ||
    sortOrder !== "asc";

 function handleSearchChange(value: string) {
  setSearchQuery(value);
  setCurrentPage(1);
}

function handleCategoryChange(categoryId: string) {
  setSelectedCategory(categoryId);
  setCurrentPage(1);
}

function handleSortChange(value: SortOrder) {
  setSortOrder(value);
  setCurrentPage(1);
}

function handlePageChange(page: number) {
  if (page < 1 || page > totalPages) {
    return;
  }

  setCurrentPage(page);

  document
    .getElementById("product-catalog-heading")
    ?.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "instant"
        : "smooth",
      block: "start",
    });
}

function clearFilters() {
  setSearchQuery("");
  setSelectedCategory("all");
  setSortOrder("asc");
  setCurrentPage(1);
}

  return (
    <section
      aria-labelledby="product-catalog-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-standard px-gutter py-8 lg:py-12">

        {/* Catalog toolbar */}
        <div className="mb-8">
          <ProductSearch
            searchQuery={searchQuery}
            sortOrder={sortOrder}
            onSearchChange={handleSearchChange}
            onSortChange={handleSortChange}
            />
        </div>

        {/* Catalog layout */}
        <div className="grid items-start gap-8 lg:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[18rem_minmax(0,1fr)]">

          {/* Category sidebar */}
          <ProductFilters
            categories={categories}
            selectedCategory={selectedCategory}
            productCount={products.length}
            categoryCounts={categoryCounts}
            onCategoryChange={handleCategoryChange}
          />

          {/* Product results */}
          <div className="min-w-0">

            {/* Results heading */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

              <div>
                <h2
                    id="product-catalog-heading"
                    className="mb-2 scroll-mt-[calc(var(--spacing-header)+1.5rem)] text-subheading font-bold text-brand-brown"
                >
                  {selectedCategoryName}
                </h2>

                <p
                  role="status"
                  className="text-sm text-muted"
                >
                  {filteredProducts.length}{" "}
                  {filteredProducts.length === 1
                    ? "producto encontrado"
                    : "productos encontrados"}
                </p>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-brand-brown/20 px-4 py-2 text-sm font-semibold text-brand-brown transition-colors hover:bg-brand-cream"
                >
                  <X className="size-4" />
                  Limpiar filtros
                </button>
              )}

            </div>

            {/* Product results */}
            {filteredProducts.length > 0 ? (

                <>
                <ProductGrid
                    products={paginatedProducts}
                    categoryNames={categoryNames}
                    availableImages={availableImages}
                />

                <ProductPagination
                    currentPage={activePage}
                    totalPages={totalPages}
                    totalProducts={filteredProducts.length}
                    pageSize={PRODUCTS_PER_PAGE}
                    onPageChange={handlePageChange}
                />
                </>

            ) : (

              /* Empty state */
              <div className="flex flex-col items-center rounded-xl border border-brand-brown/10 bg-brand-cream px-6 py-16 text-center">

                <SearchX
                  aria-hidden="true"
                  className="mb-5 size-12 text-brand-brown"
                />

                <h3 className="mb-3 text-xl font-bold text-brand-brown">
                  No se encontraron productos
                </h3>

                <p className="mb-6 max-w-md text-sm leading-relaxed text-body-text">
                  Intenta buscar con otro nombre o selecciona
                  una categoría diferente.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="cursor-pointer rounded-lg bg-brand-orange px-6 py-3 font-semibold text-brand-brown transition-colors hover:bg-brand-amber"
                >
                  Ver todos los productos
                </button>

              </div>

            )}

          </div>
        </div>
      </div>
    </section>
  );
}
