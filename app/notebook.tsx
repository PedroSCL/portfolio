"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { copy, links, type Copy, type Locale } from "@/content";
import { Chat, FixsiShot, Hand, Zaps } from "./art";
import { DoodleLayer, type Stroke } from "./doodle";
import { CeapGuess, FindTheRow } from "./games";
import { isDark, onThemeChange, toggleTheme } from "./theme";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const tabIds = ["perfil", "experiencia", "projetos", "competencias"] as const;
type TabId = (typeof tabIds)[number];

// Transforma [[trecho]] em marca-texto.
function Highlighted({ text }: { text: string }) {
  return text.split(/\[\[(.+?)\]\]/).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

function Polaroid({ t }: { t: Copy["photo"] }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="photo">
      <button
        type="button"
        className={`polaroid${flipped ? " flipped" : ""}`}
        onClick={() => setFlipped(!flipped)}
        aria-pressed={flipped}
        aria-label={t.hint}
      >
        <span className="polaroid-inner">
          <span className="polaroid-face front">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${base}/optimized/me-320.webp`} width={180} height={180} alt="" />
            <span className="hand caption">{t.caption}</span>
          </span>
          <span className="polaroid-face back">
            <span className="hand">{t.back}</span>
            <span className="hand back-mail">{links.email}</span>
          </span>
        </span>
      </button>
      <span className="hand photo-hint" aria-hidden="true">
        {t.hint}
        <svg viewBox="0 0 60 34"><path pathLength="1" d="M3 26 C 16 34, 38 30, 52 10 M40 10 L 53 8 L 55 21" /></svg>
      </span>
    </div>
  );
}

function About({ t }: { t: Copy }) {
  return (
    <>
      <h2>{t.aboutTitle}</h2>
      <div className="about">
        <div>{t.intro.map((paragraph) => <p key={paragraph}><Highlighted text={paragraph} /></p>)}</div>
        <dl className="facts">
          {t.facts.map((fact, i) => (
            <div key={fact.label} style={{ "--i": i } as CSSProperties}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
          ))}
        </dl>
      </div>
    </>
  );
}

function Entry({ role, place, dates, children }: { role: string; place: string; dates: string; children?: ReactNode }) {
  return (
    <article className="entry">
      <p className="dates">{dates}</p>
      <div>
        <h3>{role}</h3>
        <p className="place">{place}</p>
        {children}
      </div>
    </article>
  );
}

function Work({ t }: { t: Copy }) {
  return (
    <>
      <h2>{t.workTitle}</h2>
      <div className="timeline">
        <Entry {...t.bank}>
          <p>{t.bank.text}</p>
          <h4>{t.bank.restTitle}</h4>
          <ul className="ticks">{t.bank.rest.map((item) => <li key={item}>{item}</li>)}</ul>
          <section className="highlight">
            <h4>{t.bank.flowTitle}</h4>
            <p>{t.bank.flowIntro}</p>
            <ol className="flow">
              {t.bank.flow.map((step, i) => (
                <li key={step} style={{ "--i": i } as CSSProperties}><span className="hand">{i + 1}</span>{step}</li>
              ))}
            </ol>
            <p><Highlighted text={t.bank.result} /></p>
          </section>
        </Entry>
        <Entry {...t.job}><p>{t.job.text}</p></Entry>
      </div>
      <h2>{t.educationTitle}</h2>
      <div className="timeline"><Entry {...t.education} /></div>
    </>
  );
}

const art = { hand: Hand, fixsi: FixsiShot, chat: Chat, zaps: Zaps };

function ProjectCard({ project, t, index }: { project: Copy["projects"][number]; t: Copy; index: number }) {
  const featured = project.art === "ceap";
  const [open, setOpen] = useState(false);
  const Art = project.art === "ceap" ? null : art[project.art];
  const showText = featured || open;
  const id = `card-${index}`;
  const head: ReactNode = (
    <>
      <span className="card-title">{project.name}</span>
      {project.status && <span className="hand card-status">{project.status}</span>}
      <span className="card-tagline">{project.tagline}</span>
    </>
  );

  return (
    <article
      className={`card${showText ? " open" : ""}${featured ? " featured" : ""}`}
      style={{ "--tilt": `${index % 2 ? 1.1 : -0.9}deg` } as CSSProperties}
    >
      {featured ? <div className="card-head">{head}</div> : (
        <button type="button" className="card-head" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {Art && <Art />}
          {head}
          <span className="hand card-toggle">{open ? t.closeCard : t.openCard} <span aria-hidden="true">{open ? "↑" : "↓"}</span></span>
        </button>
      )}
      <div className="card-body" id={id} hidden={!showText}>
        {project.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {featured && <CeapGuess t={t.ceap} />}
        <p className="meta">{project.stack}</p>
        {(project.code || project.demo) && (
          <p className="card-links">
            {project.demo && <a href={project.demo}>{t.demoLink}</a>}
            {project.code && <a href={project.code}>{t.codeLink}</a>}
          </p>
        )}
      </div>
    </article>
  );
}

function Tools({ t }: { t: Copy }) {
  const all = t.tools.flatMap((group) => group.items);
  const [picked, setPicked] = useState(all[0].name);
  const tool = all.find((item) => item.name === picked);
  return (
    <>
      <h2>{t.toolsTitle}</h2>
      <p className="aside-note">{t.toolsHint}</p>
      <div className="tools">
        <div>
          {t.tools.map((group, g) => (
            <div className="tool-group" key={group.label}>
              <h3>{group.label}</h3>
              <ul className={`stickers stickers-${g}`}>
                {group.items.map((item, i) => (
                  <li key={item.name} style={{ "--i": i } as CSSProperties}>
                    <button type="button" aria-pressed={picked === item.name} onClick={() => setPicked(item.name)}>{item.name}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="tool-note" aria-live="polite">
          <div key={picked}><b className="hand">{tool?.name}</b><p>{tool?.where}</p></div>
        </div>
      </div>
      <FindTheRow t={t.game} />
    </>
  );
}

// Barra fixa no pé da tela: os contatos ficam à vista em qualquer aba.
function ContactBar({ t }: { t: Copy["contact"] }) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    await navigator.clipboard.writeText(links.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <footer className="contact-bar">
      <nav aria-label={t.label}>
        <svg className="plane" viewBox="0 0 170 90" aria-hidden="true">
          <path className="trail" d="M4 82 C 30 50, 52 88, 72 62 S 78 34, 104 42" />
          <path d="M108 42 L 164 8 L 138 66 L 126 48 Z M126 48 L 164 8 M126 48 L 124 62 L 131 55" />
        </svg>
        <span className="mail">
          <a href={`mailto:${links.email}`}><span className="wide">{links.email}</span><span className="narrow">{t.email}</span></a>
          <button type="button" className="hand pen-button wide" onClick={copyEmail}>{copied ? t.copied : t.copy}</button>
        </span>
        <a href={links.linkedin}>LinkedIn</a>
        <a href={links.github}>GitHub</a>
        <a href={`${base}${links.resume}`}>{t.resume}</a>
      </nav>
    </footer>
  );
}

function ThemeSwitch({ label }: { label: string }) {
  const dark = useSyncExternalStore(onThemeChange, isDark, () => false);
  const track = useRef<HTMLSpanElement>(null);
  return (
    <button type="button" role="switch" aria-checked={dark} className="hand switch" onClick={() => track.current && toggleTheme(track.current)}>
      {label}<span className="track" ref={track} />
    </button>
  );
}

export function Notebook({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [tab, setTab] = useState<TabId>("perfil");
  const [turns, setTurns] = useState(0);
  const [pen, setPen] = useState(false);
  const [doodles, setDoodles] = useState<Partial<Record<TabId, Stroke[]>>>({});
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
    if (next !== tab) setTurns(turns + 1);
    setTab(next);
    history.replaceState(null, "", next === "perfil" ? window.location.pathname : `#${next}`);
    if (focus) tabRefs.current[tabIds.indexOf(next)]?.focus();
  }

  function onKey(event: KeyboardEvent) {
    const i = tabIds.indexOf(tab);
    if (event.key === "ArrowRight") select(tabIds[(i + 1) % tabIds.length], true);
    else if (event.key === "ArrowLeft") select(tabIds[(i - 1 + tabIds.length) % tabIds.length], true);
    else return;
    event.preventDefault();
  }

  const strokes = doodles[tab] ?? [];
  const labels: Record<TabId, string> = {
    perfil: t.tabs.about, experiencia: t.tabs.work, projetos: t.tabs.projects, competencias: t.tabs.tools,
  };
  const panels: Record<TabId, ReactNode> = {
    perfil: <About t={t} />,
    experiencia: <Work t={t} />,
    projetos: (
      <>
        <h2>{t.projectsTitle}</h2>
        <p className="aside-note">{t.projectsNote}</p>
        <div className="cards">{t.projects.map((project, i) => <ProjectCard key={project.name} project={project} t={t} index={i} />)}</div>
      </>
    ),
    competencias: <Tools t={t} />,
  };

  return (
    <>
      <div className="page">
        <header>
          <div>
            <h1><span className="hand greeting">{t.greeting}</span><span className="name">{t.name}</span></h1>
            <p className="lede">{t.role}</p>
          </div>
          <Polaroid t={t.photo} />
        </header>

        <main>
          <div className="tab-row">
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
            <div className="side-tools">
              {strokes.length > 0 && (
                <button type="button" className="hand pen-button pen" onClick={() => setDoodles({ ...doodles, [tab]: [] })}>{t.pen.clear}</button>
              )}
              <button type="button" className="hand pen-button pen" aria-pressed={pen} onClick={() => setPen(!pen)}>{pen ? t.pen.off : t.pen.on}</button>
              <ThemeSwitch label={t.darkMode} />
              <a href={`${base}${t.other.href}`} hrefLang={locale === "pt" ? "en" : "pt-BR"}>{t.other.label}</a>
            </div>
          </div>

          <div className="sheet">
            {tabIds.map((id) => (
              <section className="panel" role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} hidden={tab !== id} key={id}>
                {panels[id]}
              </section>
            ))}
            <DoodleLayer active={pen} strokes={strokes} onStroke={(stroke) => setDoodles({ ...doodles, [tab]: [...strokes, stroke] })} />
            {turns > 0 && <div className="leaf" key={turns} aria-hidden="true" onAnimationEnd={(event) => { event.currentTarget.hidden = true; }} />}
          </div>
        </main>
      </div>
      <ContactBar t={t.contact} />
    </>
  );
}
