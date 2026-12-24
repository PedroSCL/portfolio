// Aplica o modo escolhido antes de a página aparecer, para não piscar no claro. O padrão é claro.
export const themeScript =
  'try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}';

function applyOpposite() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Sem armazenamento, a troca vale só para esta visita.
  }
}

// As cores novas se abrem em círculo a partir do botão, onde o navegador permite.
export function toggleTheme(button: HTMLElement) {
  if (!document.startViewTransition) return applyOpposite();
  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(applyOpposite).ready.then(
    () => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(.45, .05, .3, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    },
    () => {}, // Clique duplo cancela a primeira transição; as cores já foram trocadas.
  );
}
