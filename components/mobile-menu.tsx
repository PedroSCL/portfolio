"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { localPath, navigation, type RouteId } from "@/data/site";

export function MobileMenu({ active }: { active: RouteId }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 56rem)");
    function closeOnDesktop() {
      if (desktop.matches) dialog.current?.close();
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function showMenu() {
    dialog.current?.showModal();
    setOpen(true);
    closeButton.current?.focus();
  }

  function closeMenu() {
    setOpen(false);
    trigger.current?.focus();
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
      <button type="button" ref={trigger} aria-haspopup="dialog" aria-controls="menu-principal" aria-expanded={open} onClick={showMenu}>Menu</button>
      <dialog id="menu-principal" ref={dialog} aria-labelledby="menu-title" onClose={closeMenu} onKeyDown={keepFocus}>
        <div className="menu-top">
          <h2 id="menu-title">Navegação</h2>
          <button ref={closeButton} type="button" onClick={() => dialog.current?.close()}>Fechar</button>
        </div>
        <nav aria-label="Menu principal">
          <ul>
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={localPath(item.path)} aria-label={item.label} aria-current={active === item.id ? "page" : undefined}>{item.code}</a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  );
}
