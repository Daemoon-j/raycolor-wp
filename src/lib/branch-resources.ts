
import { existsSync } from "node:fs";
import path from "node:path";

import type { Branch } from "@/src/types/branch";

export function hasBranchImage(
  branchId: string,
): boolean {
  const imagePath = path.join(
    process.cwd(),
    "public",
    "branches",
    branchId,
    "image.webp",
  );

  return existsSync(imagePath);
}

export function getAvailableBranchImages(
  branches: Branch[],
): string[] {
  return branches
    .filter((branch) => hasBranchImage(branch.id))
    .map((branch) => branch.id);
}
