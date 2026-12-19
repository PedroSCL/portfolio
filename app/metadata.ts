import type { Metadata } from "next";
import { copy, type Locale } from "@/content";

const site = (process.env.SITE_URL || "https://pedroscl-portfolio.vercel.app").replace(/\/$/, "");

export function metadataFor(locale: Locale): Metadata {
  const t = copy[locale];
  const path = locale === "pt" ? "/" : "/en/";
  return {
    metadataBase: new URL(site),
    title: t.title,
    description: t.description,
    icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/favicon.svg` },
    alternates: { canonical: path, languages: { "pt-BR": "/", en: "/en/" } },
    openGraph: { type: "website", url: path, title: t.title, description: t.description, images: ["/og.png"] },
  };
}
