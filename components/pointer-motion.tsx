"use client";

import { useEffect } from "react";

const query = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export function PointerMotion() {
  useEffect(() => {
    const media = window.matchMedia(query);
    let cleanup: (() => void) | undefined;
    let revision = 0;

    async function activate(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      window.removeEventListener("pointermove", activate);
      const requested = ++revision;
      try {
        const { startPointerMotion } = await import("./pointer-motion-effects");
        if (media.matches && requested === revision) cleanup = startPointerMotion(event);
      } catch {
        // The page remains usable when the optional module cannot load.
      }
    }

    function disarm() {
      revision++;
      window.removeEventListener("pointermove", activate);
      cleanup?.();
      cleanup = undefined;
    }

    function update() {
      disarm();
      if (media.matches) window.addEventListener("pointermove", activate, { passive: true });
    }

    update();
    media.addEventListener("change", update);
    return () => {
      disarm();
      media.removeEventListener("change", update);
    };
  }, []);

  return null;
}
