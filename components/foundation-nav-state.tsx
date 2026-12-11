"use client";

import { useEffect } from "react";

export function FoundationNavState({ alternate }: { alternate: string }) {
  useEffect(() => {
    const links = document.querySelectorAll<HTMLElement>("[data-section-link]");
    const sections = [...document.querySelectorAll<HTMLElement>("[data-foundation-section]")].reverse();
    const language = document.querySelector<HTMLAnchorElement>("[data-language-link]");
    let frame = 0;
    let previous = "";

    function update() {
      frame = 0;
      const boundary = Math.min(180, innerHeight / 3);
      const current = sections.find((section) => section.getBoundingClientRect().top <= boundary)?.id ?? "";
      if (current === previous) return;
      previous = current;
      for (const link of links) {
        if (link.dataset.sectionLink === current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
      if (language) language.href = alternate + (current ? `#${current}` : "");
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      cancelAnimationFrame(frame);
    };
  }, [alternate]);

  return null;
}
