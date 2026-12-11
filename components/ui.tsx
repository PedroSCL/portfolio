import type { ReactNode } from "react";

export function ExternalLink({ href, children, context, className }: { href: string; children: ReactNode; context?: string; className?: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only">{context ? ` — ${context}` : ""} (abre em nova aba)</span>
    </a>
  );
}

export function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`} data-enter>
      <header className="section-heading"><span className="code-label">{label}</span><h2 id={`${id}-title`}>{title}</h2></header>
      <div className="section-content">{children}</div>
    </section>
  );
}

export function PageIntro({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <header className="page-intro">
      <p className="code-label">{label}</p>
      <h1>{title}</h1>
      <p className="lede">{children}</p>
    </header>
  );
}
