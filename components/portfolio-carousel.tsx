"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type CarouselLabels = { name: string; previous: string; next: string; browse: string; position: string };

export function PortfolioCarousel({ children, count, labels }: { children: ReactNode; count: number; labels: CarouselLabels }) {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const carousel = root.current;
    const viewport = list.current;
    if (!carousel || !viewport || count < 2) return;
    carousel.dataset.ready = "";
    let frame = 0;

    function update() {
      frame = 0;
      if (!viewport) return;
      const left = viewport.getBoundingClientRect().left + viewport.clientLeft;
      let nearest = 0;
      let distance = Infinity;
      for (let position = 0; position < viewport.children.length; position++) {
        const offset = Math.abs(viewport.children[position].getBoundingClientRect().left - left);
        if (offset < distance) {
          nearest = position;
          distance = offset;
        }
      }
      setIndex(nearest);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    viewport.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      delete carousel.dataset.ready;
      viewport.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  function goTo(position: number) {
    const viewport = list.current;
    const slide = viewport?.children[position];
    if (!viewport || !slide || position === index) return;
    const left = viewport.scrollLeft + slide.getBoundingClientRect().left - viewport.getBoundingClientRect().left - viewport.clientLeft;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    viewport.scrollTo({ left, behavior });
  }

  function handleKey(event: KeyboardEvent<HTMLOListElement>) {
    if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const positions: Record<string, number> = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: count - 1 };
    const position = positions[event.key];
    if (position === undefined || count < 2) return;
    event.preventDefault();
    goTo(position);
  }

  return (
    <div className="portfolio-carousel" ref={root}>
      {count > 1 && <div className="portfolio-carousel-bar">
        <p id="project-carousel-help">{labels.browse}</p>
        <div className="portfolio-carousel-controls">
          <button type="button" aria-label={labels.previous} aria-controls="project-carousel-list" aria-disabled={index === 0} onClick={() => goTo(index - 1)}><span aria-hidden="true">←</span></button>
          <span role="status">{labels.position.replace("{current}", String(index + 1)).replace("{total}", String(count))}</span>
          <button type="button" aria-label={labels.next} aria-controls="project-carousel-list" aria-disabled={index === count - 1} onClick={() => goTo(index + 1)}><span aria-hidden="true">→</span></button>
        </div>
      </div>}
      <ol ref={list} id="project-carousel-list" className="portfolio-project-list" aria-label={labels.name}
        aria-describedby={count > 1 ? "project-carousel-help" : undefined} tabIndex={count > 1 ? 0 : undefined} onKeyDown={handleKey}>
        {children}
      </ol>
    </div>
  );
}
