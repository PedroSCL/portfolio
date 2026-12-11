type Point = { x: number; y: number };

function position(element: HTMLElement, xName: string, yName: string, point: Point) {
  element.style.setProperty(xName, `${point.x.toFixed(2)}px`);
  element.style.setProperty(yName, `${point.y.toFixed(2)}px`);
}

function revealWithoutScrollTimeline() {
  if (CSS.supports("animation-timeline: view()") || !("IntersectionObserver" in window)) return undefined;

  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (isIntersecting) {
        (target as HTMLElement).dataset.revealed = "";
        observer.unobserve(target);
      }
    }
  }, { threshold: 0.12 });
  document.querySelectorAll(".section, .contact-callout").forEach((element) => {
    if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
  });
  return observer;
}

export function startPointerMotion(initialEvent: PointerEvent) {
  const hero = document.querySelector<HTMLElement>(".hero");
  const observer = revealWithoutScrollTimeline();
  let glow: Point | undefined;
  let pending: PointerEvent | undefined;
  let frame = 0;
  let spotlight: HTMLElement | null = null;
  let button: HTMLElement | null = null;
  let magnet = { x: 0, y: 0 };

  function render() {
    frame = 0;
    if (!pending) return;
    const { clientX, clientY, target } = pending;
    const element = target instanceof Element ? target : null;
    const nextSpotlight = element?.closest<HTMLElement>("[data-spotlight]") ?? null;
    const nextButton = element?.closest<HTMLElement>(".button-primary") ?? null;
    const spotlightRect = nextSpotlight?.getBoundingClientRect();
    const buttonRect = nextButton?.getBoundingClientRect();
    const heroRect = hero && hero.contains(element) ? hero.getBoundingClientRect() : null;

    if (spotlight !== nextSpotlight && spotlight) delete spotlight.dataset.lit;
    spotlight = nextSpotlight;
    if (spotlight && spotlightRect) {
      position(spotlight, "--mx", "--my", { x: clientX - spotlightRect.left, y: clientY - spotlightRect.top });
      spotlight.dataset.lit = "";
    }

    if (button !== nextButton) {
      if (button) delete button.dataset.magneticActive;
      magnet = { x: 0, y: 0 };
    }
    button = nextButton;
    if (button && buttonRect) {
      magnet = {
        x: Math.max(-5, Math.min(5, (clientX - buttonRect.left - buttonRect.width / 2 + magnet.x) * 0.12)),
        y: Math.max(-4, Math.min(4, (clientY - buttonRect.top - buttonRect.height / 2 + magnet.y) * 0.18)),
      };
      position(button, "--magnet-x", "--magnet-y", magnet);
      button.dataset.magneticActive = "";
    }

    if (!hero || !heroRect) {
      if (hero) delete hero.dataset.glow;
      glow = undefined;
      return;
    }
    const goal = { x: clientX - heroRect.left, y: clientY - heroRect.top };
    glow ??= { x: heroRect.width / 2, y: heroRect.height / 2 };
    const distance = Math.hypot(goal.x - glow.x, goal.y - glow.y);
    glow.x += (goal.x - glow.x) * 0.13;
    glow.y += (goal.y - glow.y) * 0.13;
    position(hero, "--glow-x", "--glow-y", glow);
    hero.dataset.glow = "";
    if (distance > 0.65) frame = requestAnimationFrame(render);
  }

  function move(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    pending = event;
    if (!frame) frame = requestAnimationFrame(render);
  }

  function clear() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    pending = undefined;
    glow = undefined;
    if (hero) delete hero.dataset.glow;
    if (spotlight) delete spotlight.dataset.lit;
    if (button) delete button.dataset.magneticActive;
    spotlight = null;
    button = null;
    magnet = { x: 0, y: 0 };
  }

  move(initialEvent);
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("blur", clear);
  window.addEventListener("scroll", clear, { passive: true });
  document.documentElement.addEventListener("pointerleave", clear, { passive: true });
  return () => {
    clear();
    observer?.disconnect();
    document.querySelectorAll("[data-revealed]").forEach((element) => element.removeAttribute("data-revealed"));
    window.removeEventListener("pointermove", move);
    window.removeEventListener("blur", clear);
    window.removeEventListener("scroll", clear);
    document.documentElement.removeEventListener("pointerleave", clear);
  };
}
