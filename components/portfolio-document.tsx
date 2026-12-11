import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { optionalEffects } from "@/data/effects";
import { localPath } from "@/data/site";
import "@/app/globals.css";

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

export const portfolioDocumentMetadata: Metadata = {
  icons: { icon: localPath("/favicon.svg") },
};

const restoreTheme = `try {
  const theme = localStorage.getItem("portfolio-theme");
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
} catch {}`;

export function PortfolioDocument({ children, lang }: { children: ReactNode; lang: "pt-BR" | "en" }) {
  return (
    <html lang={lang} className={`${newsreader.variable} ${sans.variable}`} suppressHydrationWarning>
      <body data-route-fade={optionalEffects.pageTransition ? "true" : undefined}>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
        {children}
      </body>
    </html>
  );
}
