
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface ProductPaginationProps {
  currentPage: number;
  totalPages: number;
  totalProducts: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export default function ProductPagination({
  currentPage,
  totalPages,
  totalProducts,
  pageSize,
  onPageChange,
}: ProductPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const firstProduct =
    (currentPage - 1) * pageSize + 1;

  const lastProduct = Math.min(
    currentPage * pageSize,
    totalProducts
  );

  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  const navigationClassName =
    "inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-brand-brown/20 text-brand-brown transition-colors hover:bg-brand-orange/40 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-brown";

  return (
    <nav
      aria-label="Paginación de productos"
      className="mt-10 border-t border-brand-brown/10 pt-6"
    >

      {/* Results range */}
      <p className="mb-5 text-center text-sm text-muted">
        Mostrando {firstProduct}–{lastProduct} de{" "}
        {totalProducts} productos
      </p>

      {/* Pagination controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">

        {/* Previous page */}
        <button
          type="button"
          aria-label="Página anterior"
          disabled={currentPage === 1}
          onClick={() =>
            onPageChange(currentPage - 1)
          }
          className={navigationClassName}
        >
          <ChevronLeft
            aria-hidden="true"
            className="size-5"
          />
        </button>

        {/* Page numbers */}
        {pages.map((page) => (
          <button
            key={page}
            type="button"
            aria-label={`Página ${page}`}
            aria-current={
              currentPage === page
                ? "page"
                : undefined
            }
            onClick={() => onPageChange(page)}
            className={`inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-sm font-semibold text-brand-brown transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-brown ${
              currentPage === page
                ? "bg-brand-orange"
                : "bg-brand-cream hover:bg-brand-orange/40"
            }`}
          >
            {page}
          </button>
        ))}

        {/* Next page */}
        <button
          type="button"
          aria-label="Página siguiente"
          disabled={currentPage === totalPages}
          onClick={() =>
            onPageChange(currentPage + 1)
          }
          className={navigationClassName}
        >
          <ChevronRight
            aria-hidden="true"
            className="size-5"
          />
        </button>

      </div>
    </nav>
  );
}
