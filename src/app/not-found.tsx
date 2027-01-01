import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="shell grid min-h-dvh content-center justify-items-start gap-6">
      <h1 className="text-5xl font-bold tracking-tight">This page doesn&apos;t exist</h1>
      <p className="text-lg text-muted">The link may be old, or the address may have a typo.</p>
      <Link href="/" className="btn bg-marigold text-petrol">Go to the home page</Link>
    </main>
  );
}
