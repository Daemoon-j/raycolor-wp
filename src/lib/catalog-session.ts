
import type { CatalogState } from "@/src/types/catalog-state";

const STORAGE_KEY = "raycolor-catalog-state";
const RESTORE_KEY = "raycolor-catalog-restore";

export function saveCatalogState(
  state: CatalogState
): void {
  try {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(state)
    );
  } catch {
    // Storage may be unavailable.
  }
}

export function getCatalogState(): CatalogState | null {
  try {
    const storedState =
      sessionStorage.getItem(STORAGE_KEY);

    if (!storedState) {
      return null;
    }

    return JSON.parse(storedState) as CatalogState;
  } catch {
    return null;
  }
}

export function requestCatalogRestore(): void {
  try {
    sessionStorage.setItem(RESTORE_KEY, "true");
  } catch {
    // Storage may be unavailable.
  }
}

export function consumeCatalogRestore(): boolean {
  try {
    const shouldRestore =
      sessionStorage.getItem(RESTORE_KEY) === "true";

    sessionStorage.removeItem(RESTORE_KEY);

    return shouldRestore;
  } catch {
    return false;
  }
}
