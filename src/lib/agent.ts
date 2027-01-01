import { COLOURS, ITEMS, MATERIALS, STATUSES, type Product, type Status } from "@/data/catalog";

// The agent can only produce one of these plans. It never touches the catalog itself:
// the interface runs the plan, and only after a person approves it.
export type Filter = Partial<Pick<Product, "material" | "item" | "colour" | "status">>;
export type Plan =
  | { action: "count"; filter: Filter }
  | { action: "update"; filter: Filter; to: Status }
  | { action: "refuse"; reason: string };
export type Planner = "rules" | "model";

const FIELDS = { material: MATERIALS, item: ITEMS, colour: COLOURS, status: STATUSES } as const;
const HELP = "Name a material, item, color or status, and say what to do with the matches.";
const NO_TOOL = "I have no tool for that. I can only count products and change their status.";

const singular = (word: string) => (word === "scarves" ? "scarf" : word.replace(/s$/, ""));

/** Turns a request into a plan without a model. */
export function planWithRules(request: string): Plan {
  const text = request.toLowerCase();
  if (/\b(delete|remove|erase|drop|price|discount|rename|create)\b/.test(text)) {
    return { action: "refuse", reason: NO_TOOL };
  }

  let to: Status | undefined;
  let rest = text;
  const target = text.match(/\b(?:to|as|into)\s+(draft|pending|published)\b/);
  if (target) {
    to = STATUSES.find((s) => s.toLowerCase() === target[1]);
    rest = text.replace(target[0], " ");
  } else if (/\bunpublish\b/.test(text)) {
    to = "Draft";
  } else if (/\bpublish\b/.test(text)) {
    to = "Published";
  }

  const words = new Set((rest.match(/[a-z]+/g) ?? []).map(singular));
  const pick = <T extends string>(options: readonly T[]) =>
    options.find((option) => words.has(singular(option.toLowerCase())));
  const filter = clean({
    material: pick(MATERIALS),
    item: pick(ITEMS),
    colour: pick(COLOURS),
    status: pick(STATUSES),
  });

  if (Object.keys(filter).length === 0) return { action: "refuse", reason: HELP };
  if (to) return { action: "update", filter, to };
  if (/\b(how many|count|find|show|list|which)\b/.test(text)) return { action: "count", filter };
  return { action: "refuse", reason: HELP };
}

function clean(filter: Filter): Filter {
  return Object.fromEntries(Object.entries(filter).filter(([, value]) => value)) as Filter;
}

/** Model output is untrusted input: accept it only if every value is one we know. */
export function parsePlan(json: string): Plan | null {
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    return null;
  }
  if (typeof raw !== "object" || raw === null) return null;
  const { action, to, ...fields } = raw as Record<string, unknown>;
  if (action === "refuse") return { action, reason: NO_TOOL };

  const filter: Record<string, string> = {};
  for (const [key, options] of Object.entries(FIELDS)) {
    const value = fields[key];
    if (value === undefined || value === null) continue;
    if (!(options as readonly unknown[]).includes(value)) return null;
    filter[key] = value as string;
  }
  if (Object.keys(filter).length === 0) return null;
  if (action === "count") return { action, filter };
  if (action === "update" && STATUSES.includes(to as Status)) return { action, filter, to: to as Status };
  return null;
}

// Chrome's built-in Prompt API: https://developer.chrome.com/docs/ai/prompt-api
type Session = {
  prompt(text: string, options: { responseConstraint: object; signal: AbortSignal }): Promise<string>;
  destroy(): void;
};
type LanguageModelApi = {
  availability(options: object): Promise<string>;
  create(options: object): Promise<Session>;
};

const LANGUAGES = {
  expectedInputs: [{ type: "text", languages: ["en"] }],
  expectedOutputs: [{ type: "text", languages: ["en"] }],
};
const SCHEMA = {
  type: "object",
  properties: {
    action: { enum: ["count", "update", "refuse"] },
    material: { enum: MATERIALS },
    item: { enum: ITEMS },
    colour: { enum: COLOURS },
    status: { enum: STATUSES },
    to: { enum: STATUSES },
  },
  required: ["action"],
  additionalProperties: false,
};
const SYSTEM = `Turn a request about a product catalog into JSON.
"count" counts matching products. "update" changes the status of matching products to "to".
Use material, item, colour and status only when the request mentions them; "status" is the current status.
Use "refuse" for anything else, such as deleting products or changing prices.`;

async function planWithModel(request: string): Promise<Plan | null> {
  const api = (globalThis as { LanguageModel?: LanguageModelApi }).LanguageModel;
  // Only use a model that is already installed. Never start a large download for a demo.
  if (!api || (await api.availability(LANGUAGES)) !== "available") return null;
  const signal = AbortSignal.timeout(8000);
  const session = await api.create({
    ...LANGUAGES,
    signal,
    initialPrompts: [{ role: "system", content: SYSTEM }],
  });
  try {
    return parsePlan(await session.prompt(request, { responseConstraint: SCHEMA, signal }));
  } finally {
    session.destroy();
  }
}

export async function makePlan(request: string): Promise<{ plan: Plan; planner: Planner }> {
  const plan = await planWithModel(request).catch(() => null);
  return plan ? { plan, planner: "model" } : { plan: planWithRules(request), planner: "rules" };
}

/** Products a plan would count or change. Products already at the target status are skipped. */
export function findMatches(products: Product[], plan: Plan): Product[] {
  if (plan.action === "refuse") return [];
  const entries = Object.entries(plan.filter) as [keyof Filter, string][];
  return products.filter(
    (product) =>
      entries.every(([key, value]) => product[key] === value) &&
      (plan.action === "count" || product.status !== plan.to),
  );
}
