import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ptBR } from "@/data/locale";
import "./globals.css";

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
    <html lang={ptBR.lang} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
      <body>{children}</body>
    </html>
  );
}
