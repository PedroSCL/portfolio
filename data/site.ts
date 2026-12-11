import type { Metadata } from "next";
import { profile } from "./portfolio";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const localPath = (path: string) => `${basePath}${path}`;

export const navigation = [
  { id: "inicio", path: "/", label: "Início", code: "/inicio/" },
  { id: "sobre", path: "/sobre/", label: "Sobre", code: "/sobre/" },
  { id: "projetos", path: "/projetos/", label: "Projetos", code: "/projetos/" },
  { id: "trajetoria", path: "/trajetoria/", label: "Trajetória", code: "/trajetoria/" },
  { id: "contato", path: "/contato/", label: "Contato", code: "/contato/" },
] as const;

export type RouteId = (typeof navigation)[number]["id"];

const portfolioTitle = `${profile.name} | Dados, BI e Automação`;
const portfolioDescription = `${profile.name}, bacharel em Ciência da Computação com experiência em dados de crédito, SQL, Python, pipelines ETL e Power BI.`;

export function pageMetadata(title: string, description: string | undefined, path: string): Metadata {
  const site = (process.env.SITE_URL || "https://pedroscl-portfolio.vercel.app").replace(/\/$/, "");
  const url = `${site}${path}`;
  const fullTitle = path === "/" ? portfolioTitle : `${title} | ${portfolioTitle}`;
  const pageDescription = description || portfolioDescription;
  const image = { url: `${site}/og.png`, width: 1200, height: 630, alt: `${profile.name} — ${profile.headline}` };

  return {
    title: fullTitle,
    description: pageDescription,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "pt_BR", url, title: fullTitle, description: pageDescription, images: [image] },
    twitter: { card: "summary_large_image", title: fullTitle, description: pageDescription, images: [{ url: image.url, alt: image.alt }] },
  };
}
