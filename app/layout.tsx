import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { ptBR } from "@/data/locale";
import "./globals.css";

const space = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--font-space",
  display: "optional",
});

const plex = localFont({
  src: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-plex",
  adjustFontFallback: false,
  display: "optional",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteUrl = process.env.SITE_URL?.replace(/\/$/, "") ?? (
  process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : ""
);
const socialImage = siteUrl ? `${siteUrl}/pedro.webp` : `${basePath}/pedro.webp`;

export const metadata: Metadata = {
  title: ptBR.title,
  description: ptBR.description,
  icons: { icon: `${basePath}/favicon.svg` },
  ...(siteUrl && {
    metadataBase: new URL(siteUrl),
    alternates: { canonical: `${siteUrl}/` },
  }),
  openGraph: {
    type: "website",
    locale: ptBR.openGraphLocale,
    title: ptBR.title,
    description: ptBR.description,
    ...(siteUrl && { url: `${siteUrl}/`, images: [{ url: socialImage, width: 640, height: 768, alt: "Pedro Henrique" }] }),
  },
};

const restoreTheme = `try {
  const theme = localStorage.getItem("portfolio-theme");
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
} catch {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={ptBR.lang} className={`${space.variable} ${plex.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
      <body>{children}</body>
    </html>
  );
}
