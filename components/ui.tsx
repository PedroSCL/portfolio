import type { ReactNode } from "react";

export function ExternalLink({ href, children, context }: { href: string; children: ReactNode; context?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only">{context ? ` — ${context}` : ""} (abre em nova aba)</span>
    </a>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="portfolio-section" id={id} aria-labelledby={`${id}-title`}>
      <h2 className="section-heading" id={`${id}-title`}>{title}</h2>
      <div className="section-body">{children}</div>
    </section>
  );
}
