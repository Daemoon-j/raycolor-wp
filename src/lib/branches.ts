
import type { Branch } from "@/src/types/branch";

import branchesData from "@/src/data/branches.json";

const branches: Branch[] = branchesData;

export function getBranches(): Branch[] {
  return branches
    .filter((branch) => branch.active)
    .sort((a, b) => a.order - b.order);
}

export function getBranchById(
  id: string
): Branch | undefined {
  return getBranches().find(
    (branch) => branch.id === id
  );
}

export function getBranchStates(): string[] {
  return [
    ...new Set(
      getBranches().map(
        (branch) => branch.address.state
      )
    ),
  ].sort((a, b) => a.localeCompare(b, "es"));
}

export function getBranchesByState(
  state: string
): Branch[] {
  return getBranches().filter(
    (branch) => branch.address.state === state
  );
}

export function getBranchImagePath(
  branchId: string
): string {
  return `/branches/${branchId}/image.webp`;
}

export function getBranchFullAddress(
  branch: Branch
): string {
  const address = branch.address;

  return [
    address.street,
    address.neighborhood,
    address.city,
    address.state,
    address.postalCode,
    address.country,
  ]
    .filter(Boolean)
    .join(", ");
}
