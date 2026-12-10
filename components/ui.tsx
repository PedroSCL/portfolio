import type { ReactNode } from "react";

export function Section({ id, number, title, children }: { id: string; number: string; title: string; children: ReactNode }) {
  return (
    <section className="portfolio-section" id={id} aria-labelledby={`${id}-title`}>
      <header className="section-heading">
        <span className="section-number" aria-hidden="true">{number}</span>
        <h2 id={`${id}-title`}>{title}</h2>
      </header>
      <div className="section-body">{children}</div>
    </section>
  );
}
