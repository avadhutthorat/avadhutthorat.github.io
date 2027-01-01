// Deterministic sample data for the agent demo, so server and client markup match.

export const STATUSES = ["Draft", "Pending", "Published"] as const;
export const MATERIALS = ["Linen", "Cotton", "Wool", "Denim", "Canvas", "Leather", "Fleece", "Corduroy"] as const;
export const ITEMS = ["Shirt", "Jacket", "Tote", "Trousers", "Scarf", "Apron", "Cap", "Overshirt", "Backpack", "Belt"] as const;
export const COLOURS = ["Navy", "Rust", "Olive", "Chalk", "Black", "Mustard", "Teal"] as const;

export type Status = (typeof STATUSES)[number];
export type Product = {
  id: number;
  material: (typeof MATERIALS)[number];
  item: (typeof ITEMS)[number];
  colour: (typeof COLOURS)[number];
  status: Status;
};

export const TOTAL = 10_000;

export const catalog: Product[] = Array.from({ length: TOTAL }, (_, id) => ({
  id,
  material: MATERIALS[id % 8],
  item: ITEMS[(id * 7 + (id >> 3)) % 10],
  colour: COLOURS[(id * 3 + (id >> 4)) % 7],
  status: STATUSES[(id * 5 + (id >> 2)) % 3],
}));
