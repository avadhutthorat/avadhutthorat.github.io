"use client";

import { useRef, useState } from "react";
import { catalog, TOTAL, type Product } from "@/data/catalog";
import { findMatches, makePlan, planWithRules, type Plan, type Planner } from "@/lib/agent";

const EXAMPLES = ["Publish all linen drafts", "Move navy jackets to draft", "Delete every wool scarf"];

type Run = { request: string; plan: Plan; planner: Planner; matches: Product[] };
type Stage = "planning" | "review" | "done" | "rejected";

const number = (n: number) => n.toLocaleString("en-US");
const products = (n: number) => `${number(n)} ${n === 1 ? "product" : "products"}`;
const firstPlan = planWithRules(EXAMPLES[0]);

function Call({ name, args, result }: { name: string; args: object; result: string }) {
  return (
    <li className="grid gap-1 border-b border-line px-4 py-3 sm:px-5">
      <code className="text-sm break-words">
        <b>{name}</b>({Object.entries(args).map(([key, value]) => `${key === "colour" ? "color" : key}: "${value}"`).join(", ")})
      </code>
      <span className="text-sm text-muted">{result}</span>
    </li>
  );
}

export default function AgentDemo() {
  const [items, setItems] = useState(catalog);
  const [before, setBefore] = useState<Product[] | null>(null);
  const [text, setText] = useState("");
  const [stage, setStage] = useState<Stage>("review");
  const [run, setRun] = useState<Run>({
    request: EXAMPLES[0],
    plan: firstPlan,
    planner: "rules",
    matches: findMatches(catalog, firstPlan),
  });
  const outcome = useRef<HTMLParagraphElement>(null);
  const { plan, matches } = run;
  const awaiting = stage === "review" && plan.action === "update" && matches.length > 0;

  async function ask(request: string) {
    if (!request.trim() || stage === "planning") return;
    setStage("planning");
    setBefore(null);
    const next = await makePlan(request);
    setRun({ request, ...next, matches: findMatches(items, next.plan) });
    setStage("review");
    setText("");
  }

  function approve() {
    if (plan.action !== "update") return;
    const ids = new Set(matches.map((p) => p.id));
    setBefore(items);
    setItems(items.map((p) => (ids.has(p.id) ? { ...p, status: plan.to } : p)));
    setStage("done");
    outcome.current?.focus();
  }

  function undo() {
    if (!before) return;
    setItems(before);
    setBefore(null);
    setStage("review");
    outcome.current?.focus();
  }

  let message = "";
  if (stage === "planning") message = "Planning…";
  else if (plan.action === "refuse") message = plan.reason;
  else if (plan.action === "count") message = `${products(matches.length)} found. Nothing was changed.`;
  else if (stage === "done") message = `${products(matches.length)} changed to ${plan.to}.`;
  else if (stage === "rejected") message = "Rejected. Nothing was changed.";
  else if (matches.length === 0) message = "Nothing to change.";
  else message = `Waiting for your approval to change ${products(matches.length)}.`;

  return (
    <section id="demo" aria-labelledby="demo-title" className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid gap-3 border-b border-line p-4 sm:p-5">
        <h2 id="demo-title" className="font-semibold">Ask an agent to edit {number(TOTAL)} products</h2>
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            ask(text);
          }}
        >
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-label="Request for the agent"
            placeholder="Publish black belts"
            maxLength={200}
            className="h-12 min-w-0 flex-1 rounded-[10px] border border-control bg-bg px-4 placeholder:text-muted"
          />
          <button type="submit" className="btn border border-control hover:bg-bg">Ask</button>
        </form>
        <ul aria-label="Example requests" className="flex flex-wrap gap-2">
          {EXAMPLES.map((example) => (
            <li key={example}>
              <button type="button" onClick={() => ask(example)} className="min-h-9 rounded-lg border border-line px-3 text-sm hover:border-control">
                {example}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className={`flex min-h-[27.5rem] flex-col ${stage === "planning" ? "opacity-60" : ""}`}>
        <p className="border-b border-line px-4 py-3 font-semibold sm:px-5">“{run.request}”</p>
        {plan.action !== "refuse" && (
          <ol aria-label="Agent steps">
            <Call name="search_products" args={plan.filter} result={`${products(matches.length)} found`} />
            {plan.action === "update" && (
              <Call
                name="update_status"
                args={{ to: plan.to }}
                result={{ planning: "", review: matches.length ? "Needs approval" : "Skipped", done: "Done", rejected: "Blocked by you" }[stage]}
              />
            )}
          </ol>
        )}
        {plan.action === "update" && matches.length > 0 && (
          <ul aria-label="Preview of changes" className="grid grid-cols-[minmax(0,1fr)] gap-2 px-4 py-4 text-sm sm:px-5">
            {matches.slice(0, 3).map((p) => (
              <li key={p.id} className="flex min-w-0 items-center justify-between gap-3">
                <span className="min-w-0 truncate">{p.material} {p.item}, {p.colour}</span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="dot" data-status={p.status} />
                  {p.status} <span aria-hidden="true">→</span><span className="sr-only">to</span>
                  <span className="dot" data-status={plan.to} />
                  <b>{plan.to}</b>
                </span>
              </li>
            ))}
            {matches.length > 3 && <li className="text-muted">and {number(matches.length - 3)} more</li>}
          </ul>
        )}
        <div className={`grid gap-3 px-4 pt-3 pb-4 sm:px-5 ${matches.length ? "mt-auto" : ""}`}>
          <p ref={outcome} tabIndex={-1} role="status">{message}</p>
          {awaiting && (
            <div className="flex gap-2">
              <button type="button" onClick={approve} className="btn bg-marigold text-petrol hover:bg-[#ffc94d]">Approve</button>
              <button
                type="button"
                onClick={() => {
                  setStage("rejected");
                  outcome.current?.focus();
                }}
                className="btn border border-control hover:bg-bg"
              >
                Reject
              </button>
            </div>
          )}
          {stage === "done" && before && (
            <div><button type="button" onClick={undo} className="btn border border-control hover:bg-bg">Undo</button></div>
          )}
        </div>
      </div>

      <p className="border-t border-line px-4 py-3 text-sm text-muted sm:px-5">
        {run.planner === "model"
          ? "Planned by your browser’s on-device AI model. Nothing left this page."
          : "Planned by built-in rules. Uses on-device AI where the browser has it."}
      </p>
    </section>
  );
}
