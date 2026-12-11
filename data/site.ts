import type { Metadata } from "next";
import { profile } from "./portfolio";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const localPath = (path: string) => `${basePath}${path}`;

export const navigation = [
  { id: "inicio", path: "/", label: "Início", code: "/" },
  { id: "sobre", path: "/sobre/", label: "Sobre", code: "/sobre/" },
  { id: "projetos", path: "/projetos/", label: "Projetos", code: "/projetos/" },
  { id: "trajetoria", path: "/trajetoria/", label: "Trajetória", code: "/trajetoria/" },
  { id: "contato", path: "/contato/", label: "Contato", code: "/contato/" },
] as const;

export type RouteId = (typeof navigation)[number]["id"];

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const site = (process.env.SITE_URL || "https://pedroscl-portfolio.vercel.app").replace(/\/$/, "");
  const url = `${site}${path}`;
  const fullTitle = `${title} | Pedro Henrique Lima`;
  const image = { url: `${site}/og.png`, width: 1200, height: 630, alt: `${profile.name} — ${profile.headline}` };

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "pt_BR", url, title: fullTitle, description, images: [image] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [{ url: image.url, alt: image.alt }] },
  };
}
