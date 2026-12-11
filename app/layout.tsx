import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { ptBR } from "@/data/locale";
import { localPath } from "@/data/site";
import "./globals.css";

const newsreader = localFont({
  src: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2",
  weight: "600 650",
  variable: "--font-newsreader",
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

const sans = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "400 730",
  variable: "--font-dm-sans",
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
    <html lang={ptBR.lang} className={`${newsreader.variable} ${sans.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
      <body>{children}</body>
    </html>
  );
}
