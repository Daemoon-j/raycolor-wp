export interface CatalogState {
  searchQuery: string;
  selectedCategory: string;
  sortOrder: "asc" | "desc";
  currentPage: number;
  scrollPosition: number;
}