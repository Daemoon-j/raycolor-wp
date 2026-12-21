
import { Search, X } from "lucide-react";

export type SortOrder = "asc" | "desc";

interface ProductSearchProps {
  searchQuery: string;
  sortOrder: SortOrder;
  onSearchChange: (value: string) => void;
  onSortChange: (value: SortOrder) => void;
}

export default function ProductSearch({
  searchQuery,
  sortOrder,
  onSearchChange,
  onSortChange,
}: ProductSearchProps) {
  return (
    <div className="grid gap-4 rounded-xl bg-brand-cream p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:p-5">

      {/* Search input */}
      <div className="relative flex min-w-0 items-center">

        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-4 size-5 text-brand-brown"
        />

        <input
          type="search"
          aria-label="Buscar productos"
          placeholder="Buscar productos..."
          value={searchQuery}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
          className="h-12 w-full rounded-lg border border-brand-brown/20 bg-white pr-12 pl-12 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-brand-brown focus:ring-2 focus:ring-brand-orange [&::-webkit-search-cancel-button]:appearance-none"
        />

        {searchQuery && (
          <button
            type="button"
            aria-label="Limpiar búsqueda"
            onClick={() => onSearchChange("")}
            className="absolute right-2 flex size-9 cursor-pointer items-center justify-center rounded-md text-brand-brown transition-colors hover:bg-brand-cream"
          >
            <X className="size-5" />
          </button>
        )}

      </div>

      {/* Sort selector */}
      <select
        aria-label="Ordenar productos"
        value={sortOrder}
        onChange={(event) =>
          onSortChange(event.target.value as SortOrder)
        }
        className="h-12 w-full cursor-pointer rounded-lg border border-brand-brown/20 bg-white px-4 text-sm font-medium text-brand-brown outline-none focus:border-brand-brown focus:ring-2 focus:ring-brand-orange sm:min-w-52"
      >
        <option value="asc">Nombre A-Z</option>
        <option value="desc">Nombre Z-A</option>
      </select>

    </div>
  );
}
