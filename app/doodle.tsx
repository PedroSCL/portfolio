"use client";

import { useState, type PointerEvent } from "react";

export type Stroke = string;

// Camada transparente por cima da folha: com a caneta na mão, o visitante risca o que quiser.
export function DoodleLayer({ active, strokes, onStroke }: {
  active: boolean; strokes: Stroke[]; onStroke: (stroke: Stroke) => void;
}) {
  const [current, setCurrent] = useState<Stroke | null>(null);

  function at(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    return `${Math.round(event.clientX - box.left)} ${Math.round(event.clientY - box.top)}`;
  }

  function finish() {
    if (current) onStroke(current);
    setCurrent(null);
  }

  return (
    <svg
      className={`doodles${active ? " active" : ""}`}
      aria-hidden="true"
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        const p = at(event);
        setCurrent(`M${p} L${p}`);
      }}
      onPointerMove={(event) => { if (current) setCurrent(`${current} L${at(event)}`); }}
      onPointerUp={finish}
      onPointerCancel={finish}
    >
      {[...strokes, ...(current ? [current] : [])].map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}
