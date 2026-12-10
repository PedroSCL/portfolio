import type { ReactNode } from "react";

export function Section({ id, number, title, children }: { id: string; number: string; title: string; children: ReactNode }) {
  return (
    <section className="editorial-section" id={id} aria-labelledby={`${id}-title`}>
      <header className="section-heading">
        <span className="section-number" aria-hidden="true">{number}</span>
        <h2 id={`${id}-title`}>{title}</h2>
      </header>
      <div className="section-body">{children}</div>
    </section>
  );
}

export function DataFlow() {
  return (
    <svg className="data-flow" viewBox="0 0 360 48" role="img" aria-label="Fluxo de dados: fonte, transformação e destino">
      <g className="flow-track" fill="none" strokeWidth="1.5">
        <path d="M6 8h165m9 0h166m-5-4 5 4-5 4" />
        <circle cx="6" cy="8" r="4" />
        <path d="m176 3 5 5-5 5-5-5Z" />
        <path d="M350 4h8v8h-8z" />
      </g>
      <g fill="currentColor">
        <text x="1" y="36">Fonte</text>
        <text x="176" y="36" textAnchor="middle">Transformação</text>
        <text x="359" y="36" textAnchor="end">Destino</text>
      </g>
    </svg>
  );
}
