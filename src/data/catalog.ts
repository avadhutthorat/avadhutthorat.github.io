// Deterministic sample data for the catalog demo, so server and client markup match.

export const STATUSES = ["Draft", "Pending", "Published"] as const;
export type Status = (typeof STATUSES)[number];
export type Product = { id: number; sku: string; name: string; search: string; status: Status };

const materials = ["Linen", "Cotton", "Wool", "Denim", "Canvas", "Leather", "Fleece", "Corduroy"];
const items = ["Shirt", "Jacket", "Tote", "Trousers", "Scarf", "Apron", "Cap", "Overshirt", "Backpack", "Belt"];
const colours = ["Navy", "Rust", "Olive", "Chalk", "Black", "Mustard", "Teal"];

export const TOTAL = 10_000;

export const products: Product[] = Array.from({ length: TOTAL }, (_, id) => {
  const name = `${materials[id % 8]} ${items[(id * 7 + (id >> 3)) % 10]}, ${colours[(id * 3 + (id >> 4)) % 7]}`;
  const sku = `AT-${String(id + 1).padStart(5, "0")}`;
  return {
    id,
    sku,
    name,
    search: `${sku} ${name}`.toLowerCase(),
    status: STATUSES[(id * 5 + (id >> 2)) % 3],
  };
});
