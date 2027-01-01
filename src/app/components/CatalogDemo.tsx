"use client";

import { useRef, useState } from "react";
import { products, STATUSES, TOTAL, type Status } from "@/data/catalog";

const ROW = 48;
const VIEW = 336;
const OVERSCAN = 3;

function filter(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return words.length ? products.filter((p) => words.every((w) => p.search.includes(w))) : products;
}

export default function CatalogDemo() {
  const list = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<{ rows: typeof products; ms: number | null }>({
    rows: products,
    ms: null,
  });
  const [first, setFirst] = useState(0);
  const [edited, setEdited] = useState<Record<number, Status>>({});

  const { rows, ms } = result;
  const start = Math.max(0, first - OVERSCAN);
  const visible = rows.slice(start, first + Math.ceil(VIEW / ROW) + OVERSCAN);

  function search(value: string) {
    const begin = performance.now();
    const next = filter(value);
    setResult({ rows: next, ms: performance.now() - begin });
    setQuery(value);
    setFirst(0);
    list.current?.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <section id="demo" aria-labelledby="demo-title" className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid gap-3 p-4 sm:p-5">
        <h2 id="demo-title" className="font-semibold">Try it: a catalog of {TOTAL.toLocaleString("en-US")} sample products</h2>
        <input
          type="search"
          value={query}
          onChange={(e) => search(e.target.value)}
          aria-label="Search products"
          placeholder="Try “linen navy”"
          className="h-12 w-full rounded-[10px] border border-control bg-bg px-4 placeholder:text-muted"
        />
      </div>

      <div
        ref={list}
        role="region"
        aria-label="Products"
        tabIndex={0}
        onScroll={(e) => setFirst(Math.floor(Math.max(0, e.currentTarget.scrollTop) / ROW))}
        style={{ height: VIEW }}
        className="overflow-y-auto border-y border-line -outline-offset-3"
      >
        {rows.length === 0 ? (
          <div className="grid h-full place-content-center justify-items-center gap-3">
            <p>No products match “{query}”.</p>
            <button type="button" className="link" onClick={() => search("")}>Clear search</button>
          </div>
        ) : (
          <ul className="relative" style={{ height: rows.length * ROW }}>
            {visible.map((product, i) => {
              const status = edited[product.id] ?? product.status;
              const next = STATUSES[(STATUSES.indexOf(status) + 1) % STATUSES.length];
              return (
                <li
                  key={product.id}
                  aria-setsize={rows.length}
                  aria-posinset={start + i + 1}
                  style={{ height: ROW, top: (start + i) * ROW }}
                  className="absolute inset-x-0 flex items-center gap-4 border-b border-line px-4 sm:px-5"
                >
                  <span className="hidden w-20 text-sm text-muted tabular-nums sm:block">{product.sku}</span>
                  <span className="min-w-0 flex-1 truncate">{product.name}</span>
                  <button
                    type="button"
                    onClick={() => setEdited((old) => ({ ...old, [product.id]: next }))}
                    aria-label={`${product.sku}: ${status}. Change to ${next}`}
                    className="flex h-9 w-28 items-center gap-2 rounded-lg px-2 text-sm font-medium hover:bg-bg"
                  >
                    <span className="dot" data-status={status} />
                    {status}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <p className="flex flex-wrap gap-x-5 gap-y-1 px-4 py-3 text-sm text-muted sm:px-5">
        <span role="status">{rows.length.toLocaleString("en-US")} {rows.length === 1 ? "match" : "matches"}</span>
        <span data-testid="rendered">{visible.length} rows in the DOM</span>
        {ms !== null && <span>Searched in {ms < 0.1 ? "under 0.1" : ms.toFixed(1)} ms</span>}
      </p>
    </section>
  );
}
