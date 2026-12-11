import type { ReactNode } from "react";
import { ptBR } from "@/data/locale";
import { profile } from "@/data/portfolio";
import { localPath, navigation, type RouteId } from "@/data/site";
import { MobileMenu } from "./mobile-menu";
import { PointerMotion } from "./pointer-motion";
import { ThemeToggle } from "./theme-toggle";
import { ExternalLink } from "./ui";

const icons: Record<RouteId, string> = {
  inicio: "m3 11 9-8 9 8M6 10v10h12V10m-8 10v-6h4v6",
  sobre: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  projetos: "M4 6h16v11H4zm-2 14h20M9 10l-2 2 2 2m6-4 2 2-2 2",
  trajetoria: "M3 20h18M6 16v-5m6 5V4m6 12V8",
  contato: "M3 5h18v14H3zm0 1 9 7 9-7",
};

export function Shell({ route, detail, children }: { route: RouteId; detail?: string; children: ReactNode }) {
  const current = navigation.find((item) => item.id === route)!;

  return (
    <>
      <a className="skip-link" href="#conteudo">{ptBR.skip}</a>
      <div className="site-frame" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href={localPath("/")}><span className="brand-mark" aria-hidden="true">PH</span>{profile.shortName}</a>
        <div className="header-actions"><ThemeToggle /><MobileMenu active={route} /></div>
      </header>
      <nav className="site-rail" aria-label="Navegação principal">
        <ul>
          {navigation.map((item) => (
            <li key={item.id}>
              <a href={localPath(item.path)} aria-label={item.label} aria-current={route === item.id ? (detail ? "location" : "page") : undefined}>
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icons[item.id]} />
                </svg>
                <span aria-hidden="true">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <main id="conteudo" className="shell" tabIndex={-1}>{children}</main>
      <footer className="site-footer shell">
        <p>© 2026 {profile.name}</p>
        <div className="footer-links">
          <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={profile.github}>GitHub</ExternalLink>
        </div>
      </footer>
      <div className="site-status">
        <nav className="breadcrumb" aria-label="Você está aqui">
          <ol>
            {route !== "inicio" && <li><a href={localPath("/")}>Início</a></li>}
            <li>
              {detail ? <a href={localPath(current.path)}>{current.code}</a> : <span aria-current="page">{current.code}</span>}
            </li>
            {detail && <li><span aria-current="page">{detail}</span></li>}
          </ol>
        </nav>
        {route !== "contato" && <a className="status-contact" href={localPath("/contato/")}>Vamos conversar</a>}
      </div>
      <PointerMotion />
    </>
  );
}
