import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { ptBR } from "@/data/locale";
import { profile } from "@/data/portfolio";
import "./globals.css";

const newsreader = localFont({
  src: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-newsreader",
  adjustFontFallback: "Times New Roman",
  display: "optional",
});

const sans = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--font-dm-sans",
  display: "optional",
});

const plex = localFont({
  src: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-plex",
  adjustFontFallback: false,
  preload: false,
  display: "optional",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteUrl = (process.env.SITE_URL || "https://pedroscl-portfolio.vercel.app").replace(/\/$/, "");
const title = "Pedro Henrique Lima | Bacharel em Ciência da Computação";
const description = `${profile.name}, bacharel em Ciência da Computação, com experiência em dados de crédito, SQL, Python e Power BI.`;
const socialImage = {
  url: `${siteUrl}/og.png`,
  width: 1200,
  height: 630,
  alt: `${profile.name} — ${profile.headline}`,
};

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: `${basePath}/favicon.svg` },
  metadataBase: new URL(siteUrl),
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    type: "website",
    locale: ptBR.openGraphLocale,
    title,
    description,
    url: `${siteUrl}/`,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: socialImage.url, alt: socialImage.alt }],
  },
};

const restoreTheme = `try {
  const theme = localStorage.getItem("portfolio-theme");
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
} catch {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={ptBR.lang} className={`${newsreader.variable} ${sans.variable} ${plex.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
      <body>{children}</body>
    </html>
  );
}
