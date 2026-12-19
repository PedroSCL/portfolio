"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { copy, links, type Locale } from "@/content";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const tabIds = ["sobre", "trabalho", "projetos", "ferramentas"] as const;
type TabId = (typeof tabIds)[number];

// Transforma [[trecho]] em marca-texto.
function Highlighted({ text }: { text: string }) {
  return text.split(/\[\[(.+?)\]\]/).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

function Polaroid({ t }: { t: (typeof copy)[Locale] }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      className={`polaroid${flipped ? " flipped" : ""}`}
      onClick={() => setFlipped(!flipped)}
      aria-pressed={flipped}
      aria-label={t.flipHint}
      title={t.flipHint}
    >
      <span className="polaroid-inner">
        <span className="polaroid-face front">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}/optimized/me-320.webp`} width={180} height={180} alt="" />
          <span className="hand caption">{t.photoCaption}</span>
        </span>
        <span className="polaroid-face back">
          <span className="hand">{t.photoBack}</span>
          <span className="hand back-mail">{links.email}</span>
        </span>
      </span>
    </button>
  );
}

function ProjectCard({ project, t, index }: {
  project: (typeof copy)[Locale]["projects"][number]; t: (typeof copy)[Locale]; index: number;
}) {
  const [open, setOpen] = useState(false);
  const id = `card-${index}`;
  return (
    <article className={`card${open ? " open" : ""}`} style={{ "--tilt": `${index % 2 ? 1.4 : -1.2}deg` } as CSSProperties}>
      <button type="button" className="card-head" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span className="card-title">{project.name}</span>
        <span className="card-tagline">{project.tagline}</span>
        <span className="hand card-toggle">{open ? t.closeCard : t.openCard} <span aria-hidden="true">{open ? "↑" : "↓"}</span></span>
      </button>
      <div className="card-body" id={id} hidden={!open}>
        <p>{project.text}</p>
        <p className="meta">{project.stack}</p>
        <a href={project.url}>{t.codeLink} →</a>
      </div>
    </article>
  );
}

export function Notebook({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [tab, setTab] = useState<TabId>("sobre");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Abre a aba indicada no endereço (#projetos, por exemplo).
  useEffect(() => {
    const fromHash = () => {
      const hash = window.location.hash.slice(1) as TabId;
      if (tabIds.includes(hash)) setTab(hash);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  function select(next: TabId, focus = false) {
    setTab(next);
    history.replaceState(null, "", next === "sobre" ? window.location.pathname : `#${next}`);
    if (focus) tabRefs.current[tabIds.indexOf(next)]?.focus();
  }

  function onKey(event: KeyboardEvent) {
    const i = tabIds.indexOf(tab);
    if (event.key === "ArrowRight") select(tabIds[(i + 1) % tabIds.length], true);
    else if (event.key === "ArrowLeft") select(tabIds[(i - 1 + tabIds.length) % tabIds.length], true);
    else return;
    event.preventDefault();
  }

  const labels: Record<TabId, string> = {
    sobre: t.tabs.about, trabalho: t.tabs.work, projetos: t.tabs.projects, ferramentas: t.tabs.tools,
  };

  return (
    <div className="page">
      <header>
        <h1><span className="hand greeting">{t.greeting}</span><span className="name">{t.name}</span></h1>
        <Polaroid t={t} />
      </header>

      <main>
        <div className="tabs" role="tablist" aria-label={t.name} onKeyDown={onKey}>
          {tabIds.map((id, i) => (
            <button
              key={id}
              ref={(el) => { tabRefs.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={tab === id}
              aria-controls={`panel-${id}`}
              tabIndex={tab === id ? 0 : -1}
              className={`tab tab-${i}`}
              onClick={() => select(id)}
            >
              {labels[id]}
            </button>
          ))}
        </div>

        <section className="sheet" role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} key={tab}>
          {tab === "sobre" && t.intro.map((paragraph) => <p key={paragraph}><Highlighted text={paragraph} /></p>)}

          {tab === "trabalho" && (
            <>
              <h2>{t.workTitle}</h2>
              {t.jobs.map((job) => (
                <div className="job" key={job.role}>
                  <h3>{job.role}</h3>
                  <p className="meta">{job.where} · {job.when}</p>
                  <p>{job.text}</p>
                </div>
              ))}
              <h2>{t.educationTitle}</h2>
              <p>{t.education}</p>
            </>
          )}

          {tab === "projetos" && (
            <>
              <h2>{t.projectsTitle}</h2>
              <p className="aside-note">{t.projectsNote}</p>
              <div className="cards">
                {t.projects.map((project, i) => <ProjectCard key={project.name} project={project} t={t} index={i} />)}
              </div>
            </>
          )}

          {tab === "ferramentas" && (
            <>
              <h2>{t.toolsTitle}</h2>
              {t.tools.map((group, g) => (
                <div className="tool-group" key={group.label}>
                  <h3>{group.label}</h3>
                  <ul className={`stickers stickers-${g}`}>
                    {group.items.split(", ").map((item, i) => (
                      <li key={item} style={{ "--i": i } as CSSProperties}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </>
          )}
        </section>
      </main>

      <aside>
        <div className="note">
          <b>{t.nowTitle}</b>
          <ul>{t.now.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>

        <ul className="links">
          <li><a href={`mailto:${links.email}`}>{t.linkLabels.email}</a></li>
          <li><a href={links.linkedin}>LinkedIn</a></li>
          <li><a href={links.github}>GitHub</a></li>
          <li><a href={`${base}${links.resume}`}>{t.linkLabels.resume}</a></li>
          <li><a href={`${base}${t.linkLabels.otherHref}`} hrefLang={locale === "pt" ? "en" : "pt-BR"}>{t.linkLabels.other}</a></li>
        </ul>
      </aside>

      <footer>{t.footer}</footer>
    </div>
  );
}
