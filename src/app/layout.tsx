import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { person } from "@/data/site";
import "./globals.css";

const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted" });

const title = `${person.name}, ${person.role}`;
const description =
  "Senior frontend engineer with 7+ years in React and TypeScript, working on design systems, fast data-heavy interfaces and accessible web apps.";

export const metadata: Metadata = {
  metadataBase: new URL(person.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: person.name, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#edf1f2" },
    { media: "(prefers-color-scheme: dark)", color: "#0c1a20" },
  ],
};

// Applies a saved theme before first paint, so the page never flashes the wrong one.
const themeScript = `try{const t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch{}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.role,
  url: person.url,
  sameAs: [person.github, person.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={schibsted.variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
