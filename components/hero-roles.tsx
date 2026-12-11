"use client";

import { useEffect, useRef, useState } from "react";

type RolesProps = { roles: readonly string[]; pause: string; resume: string };

export function HeroRoles({ roles, pause, resume }: RolesProps) {
  const region = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const element = region.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
    let inView = false;
    let interval: number | undefined;

    function sync() {
      window.clearInterval(interval);
      const allowed = !reduced.matches && !connection?.saveData;
      setEnabled(allowed);
      if (allowed && !paused && inView && !document.hidden) {
        interval = window.setInterval(() => setIndex((current) => (current + 1) % roles.length), 3400);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    reduced.addEventListener("change", sync);
    connection?.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      window.clearInterval(interval);
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      connection?.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused, roles.length]);

  return (
    <div className="portfolio-roles" ref={region}>
      <span className="sr-only">{roles.join(" · ")}</span>
      <span className="portfolio-role-window" aria-hidden="true">
        {roles.map((role, position) => <span key={role} data-current={index === position ? "" : undefined}>{role}</span>)}
      </span>
      <button className="portfolio-role-toggle" type="button" aria-label={paused ? resume : pause} title={paused ? resume : pause}
        disabled={!enabled} onClick={() => setPaused((current) => !current)}>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d={paused ? "m6 4 6 4-6 4z" : "M6 4v8m4-8v8"} />
        </svg>
      </button>
    </div>
  );
}
