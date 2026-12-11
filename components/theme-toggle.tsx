"use client";

import { useSyncExternalStore } from "react";
import { ptBR } from "@/data/locale";

const media = "(prefers-color-scheme: dark)";

function subscribe(callback: () => void) {
  const preference = window.matchMedia(media);
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  preference.addEventListener("change", callback);
  return () => {
    observer.disconnect();
    preference.removeEventListener("change", callback);
  };
}

function isDark() {
  const theme = document.documentElement.dataset.theme;
  return theme ? theme === "dark" : window.matchMedia(media).matches;
}

export function ThemeToggle({ labels = ptBR.theme }: { labels?: { light: string; dark: string } }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  const label = dark ? labels.light : labels.dark;

  function toggle() {
    const theme = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // A preferência continua ativa nesta página.
    }
  }

  return (
    <button className="theme-toggle" type="button" aria-label={label} data-dark={dark} onClick={toggle}>
      {label}
    </button>
  );
}
