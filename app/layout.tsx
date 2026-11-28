import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Technology in AVT — From Generative AI to Cloud Editors",
  description:
    "A visual study guide to Chapter 4 of Bolaños García-Escribano (2025): generative AI, subtitle constraints, cloud editors, and the 2026 industry update.",
  keywords: [
    "audiovisual translation",
    "AVT",
    "subtitling",
    "dubbing",
    "audio description",
    "generative AI",
    "cloud editors",
    "OOONA",
    "ZOOdubs",
    "Stellar",
    "TRADILEX",
  ],
  authors: [{ name: "Study guide" }],
  openGraph: {
    title: "Technology in Audiovisual Translation",
    description:
      "From Generative AI to Cloud Editors — a visual guide to Chapter 4 (pp. 181–212) with a 2026 industry update.",
    type: "article",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f3ff" },
    { media: "(prefers-color-scheme: dark)", color: "#100a20" },
  ],
};

const themeScript = `(function(){try{var s=localStorage.getItem("avt-theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${fraunces.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--surface)] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:shadow-lg"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
