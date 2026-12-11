"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { localPath, navigation, type RouteId } from "@/data/site";

type MenuItem = { href: string; label: string; text: string; active?: boolean; section?: string };

export function MobileMenu({ active, items, labels = { open: "Menu", close: "Fechar", navigation: "Navegação" } }: {
  active?: RouteId;
  items?: MenuItem[];
  labels?: { open: string; close: string; navigation: string };
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(true);
  const [open, setOpen] = useState(false);
  const links = items ?? navigation.map((item) => ({
    href: localPath(item.path), label: item.label, text: item.code, active: active === item.id, section: undefined,
  }));

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 56rem)");
    function closeOnDesktop() {
      if (desktop.matches) dialog.current?.close();
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function showMenu() {
    returnFocus.current = true;
    dialog.current?.showModal();
    setOpen(true);
    closeButton.current?.focus();
  }

  function closeMenu() {
    setOpen(false);
    if (returnFocus.current) trigger.current?.focus({ preventScroll: true });
  }

  function navigateSection(event: MouseEvent<HTMLAnchorElement>, section: string) {
    if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = document.getElementById(section);
    if (!target) return;
    event.preventDefault();
    returnFocus.current = false;
    dialog.current?.close();
    const hash = `#${section}`;
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    target.scrollIntoView();
    target.focus({ preventScroll: true });
  }

  function keepFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const controls = event.currentTarget.querySelectorAll<HTMLElement>("button, a[href]");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <div className="mobile-menu">
      <button type="button" ref={trigger} aria-haspopup="dialog" aria-controls="menu-principal" aria-expanded={open} onClick={showMenu}>{labels.open}</button>
      <dialog id="menu-principal" ref={dialog} aria-labelledby="menu-title" onClose={closeMenu} onKeyDown={keepFocus}>
        <div className="menu-top">
          <h2 id="menu-title">{labels.navigation}</h2>
          <button ref={closeButton} type="button" onClick={() => dialog.current?.close()}>{labels.close}</button>
        </div>
        <nav aria-label={labels.navigation}>
          <ul>
            {links.map((item) => (
              <li key={item.href}>
                <a href={item.href} aria-label={item.label} aria-current={item.active ? "page" : undefined} data-section-link={item.section}
                  onClick={(event) => { if (item.section) navigateSection(event, item.section); }}>{item.text}</a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  );
}
