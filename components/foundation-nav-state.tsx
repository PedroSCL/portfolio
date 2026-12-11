"use client";

import { useEffect } from "react";

export function FoundationNavState({ alternate }: { alternate: string }) {
  useEffect(() => {
    const links = document.querySelectorAll<HTMLElement>("[data-section-link]");
    const sections = [...document.querySelectorAll<HTMLElement>("[data-foundation-section]")].reverse();
    const linked = new Set([...links].map((link) => link.dataset.sectionLink));
    const language = document.querySelector<HTMLAnchorElement>("[data-language-link]");
    let frame = 0;
    let previous = "";

    function update() {
      frame = 0;
      const boundary = Math.min(180, innerHeight / 3);
      const reached = sections.filter((section) => section.getBoundingClientRect().top <= boundary);
      const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const current = (atEnd ? sections[0]?.id : reached[0]?.id) ?? "";
      const activeLink = linked.has(current) ? current : reached.find((section) => linked.has(section.id))?.id;
      if (current === previous) return;
      previous = current;
      for (const link of links) {
        if (link.dataset.sectionLink === activeLink) link.setAttribute("aria-current", "location");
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
