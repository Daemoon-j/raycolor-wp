import type { Distributor } from "@/src/types/distributor";
import distributorsData from "@/src/data/distributors.json";

const distributors: Distributor[] = distributorsData;

export function getDistributors(): Distributor[] {
  return distributors
    .filter((distributor) => distributor.active)
    .sort((a, b) => a.order - b.order);
}

export function getDistributorById(
  id: string
): Distributor | undefined {
  return getDistributors().find(
    (distributor) => distributor.id === id
  );
}

export function getDistributorStates(): string[] {
  return [
    ...new Set(
      getDistributors().map(
        (distributor) => distributor.address.state
      )
    ),
  ].sort((a, b) => a.localeCompare(b, "es"));
}

export function getDistributorsByState(
  state: string
): Distributor[] {
  return getDistributors().filter(
    (distributor) => distributor.address.state === state
  );
}

export function getDistributorFullAddress(
  distributor: Distributor
): string {
  const address = distributor.address;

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