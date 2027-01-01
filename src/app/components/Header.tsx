"use client";

import { person } from "@/data/site";

const links = [
  { name: "Work", href: "#work" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

function toggleTheme() {
  const root = document.documentElement;
  const current =
    root.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}

const iconButton =
  "grid size-11 place-items-center rounded-[10px] border border-control hover:bg-surface";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="py-2 text-lg font-bold tracking-tight">{person.name}</a>
        <div className="flex items-center gap-2 md:gap-7">
          <nav aria-label="Main" className="hidden gap-7 md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-2 font-medium decoration-marigold decoration-2 underline-offset-8 hover:underline">
                {link.name}
              </a>
            ))}
          </nav>
          <button type="button" onClick={toggleTheme} className={iconButton} aria-label="Switch between light and dark theme">
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" />
            </svg>
          </button>
          <button type="button" popoverTarget="menu" className={`${iconButton} md:hidden`} aria-label="Menu">
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              <path d="M3 6h14M3 14h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
      <nav id="menu" popover="auto" aria-label="Mobile" className="rounded-2xl border border-control bg-surface p-2 text-ink shadow-xl">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => document.getElementById("menu")?.hidePopover()}
            className="block rounded-lg px-4 py-3 text-lg font-medium hover:bg-bg"
          >
            {link.name}
          </a>
        ))}
      </nav>
    </header>
  );
}
