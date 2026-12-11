import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { optionalEffects } from "@/data/effects";
import { ptBR } from "@/data/locale";
import { localPath } from "@/data/site";
import "./globals.css";

const newsreader = localFont({
  src: "../node_modules/@fontsource/newsreader/files/newsreader-latin-600-normal.woff2",
  weight: "600",
  variable: "--font-newsreader",
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

const sans = localFont({
  src: "../node_modules/@fontsource/dm-sans/files/dm-sans-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-dm-sans",
  adjustFontFallback: "Arial",
  preload: true,
  display: "swap",
});

const sansBold = localFont({
  src: "../node_modules/@fontsource/dm-sans/files/dm-sans-latin-700-normal.woff2",
  weight: "700",
  variable: "--font-dm-sans-bold",
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  icons: { icon: localPath("/favicon.svg") },
};

const restoreTheme = `try {
  const theme = localStorage.getItem("portfolio-theme");
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
} catch {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={ptBR.lang} className={`${newsreader.variable} ${sans.variable} ${sansBold.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
        <link rel="stylesheet" href={localPath("/motion.css")} media="(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)" />
      </head>
      <body data-route-fade={optionalEffects.pageTransition ? "true" : undefined}>{children}</body>
    </html>
  );
}
