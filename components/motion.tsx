"use client";

import { useEffect } from "react";

export function Motion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    async function start() {
      if (preference.matches) return;
      const { gsap } = await import("gsap");
      if (cancelled || preference.matches) return;
      const word = document.querySelector<SVGSVGElement>(".hero-word");
      const setX = word ? gsap.quickSetter(word, "x", "px") : undefined;
      let frame = 0;
      const updateWord = () => {
        frame = 0;
        if (!word || !setX) return;
        const room = (word.parentElement?.clientWidth ?? 0) - word.clientWidth;
        setX(-Math.min(window.scrollY * 0.1, 36, Math.max(0, room)));
      };
      function onScroll() {
        if (!frame && setX) frame = window.requestAnimationFrame(updateWord);
      }
      const tweens = new Set<gsap.core.Tween>();
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          const tween = gsap.fromTo(entry.target, { y: 9 }, {
            y: 0,
            duration: 0.28,
            clearProps: "transform",
            onComplete: () => { tweens.delete(tween); },
          });
          tweens.add(tween);
        }
      }, { threshold: 0.13 });
      document.querySelectorAll("[data-enter]").forEach((section) => observer.observe(section));
      updateWord();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      cleanup = () => {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        if (frame) window.cancelAnimationFrame(frame);
        for (const tween of tweens) {
          tween.kill();
          gsap.set(tween.targets(), { clearProps: "transform" });
        }
        if (word) gsap.set(word, { clearProps: "transform" });
      };
    }

    function preferenceChanged() {
      if (preference.matches) cleanup?.();
      else window.addEventListener("scroll", start, { once: true, passive: true });
    }
    window.addEventListener("scroll", start, { once: true, passive: true });
    preference.addEventListener("change", preferenceChanged);
    return () => {
      cancelled = true;
      cleanup?.();
      preference.removeEventListener("change", preferenceChanged);
      window.removeEventListener("scroll", start);
    };
  }, []);

  return null;
}
