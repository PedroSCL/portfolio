import type { ReactNode } from "react";
import { languageLink, messages, navigationIds, restoreLanguage, sectionIds, technologies, type Locale } from "@/data/interactive";
import { profile } from "@/data/portfolio";
import { publishedProjects } from "@/data/projects";
import { localPath } from "@/data/site";
import { FoundationNavState } from "./foundation-nav-state";
import { MobileMenu } from "./mobile-menu";
import { Portrait } from "./profile-parts";
import { ThemeToggle } from "./theme-toggle";
import "@/app/interactive.css";

const socialIcons = {
  linkedin: "M4 10v10M4 5v.1M9 20V10m0 4a4 4 0 0 1 8 0v6",
  github: "M8 20v-3c-3 0-4-2-4-5 0-2 1-3 2-4L6 4c2 0 4 2 4 2h4s2-2 4-2l-0 4c1 1 2 2 2 4 0 3-1 5-4 5v3",
  email: "M3 6h18v12H3zM3 7l9 7 9-7",
};

function Icon({ name }: { name: keyof typeof socialIcons }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={socialIcons[name]} />
  </svg>;
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="portfolio-section" id={id} data-foundation-section="" aria-labelledby={`${id}-heading`} tabIndex={-1}>
      <h2 id={`${id}-heading`}>{title}</h2>
      <div className="portfolio-section-body">{children}</div>
    </section>
  );
}

export function FoundationPage({ locale }: { locale: Locale }) {
  const copy = messages[locale];
  const { labels } = copy;
  const titles = Object.fromEntries(sectionIds.map((id, index) => [id, copy.nav[index]]));
  const alternate = languageLink(locale);
  const items = navigationIds.map((id) => ({ section: id, href: `#${id}`, label: titles[id], text: titles[id] }));
  const github = <a href={profile.github} target="_blank" rel="noopener noreferrer">{labels.github}</a>;
  const resume = <a href={localPath(profile.resumePath)}>{labels.resume}</a>;
  const emailUrl = `mailto:${profile.email}`;

  return (
    <div className="portfolio-foundation">
      <script dangerouslySetInnerHTML={{ __html: restoreLanguage }} />
      <noscript><style>{`
        .portfolio-foundation :is(.theme-toggle, .mobile-menu) { display: none; }
        @media (max-width: 55.99rem) {
          .portfolio-header-inner { flex-wrap: wrap; }
          .portfolio-header-inner .portfolio-nav { display: block; order: 1; flex-basis: 100%; padding-block: .5rem; }
          .portfolio-nav ul { display: flex; flex-wrap: wrap; gap: .5rem 1rem; }
        }
      `}</style></noscript>
      <a href="#conteudo" className="skip-link">{labels.skip}</a>
      <header className="portfolio-header">
        <div className="portfolio-header-inner">
          <a className="portfolio-brand" href="#inicio" aria-label={labels.home}><span aria-hidden="true">PH</span><span>{profile.shortName}</span></a>
          <nav className="portfolio-nav" aria-label={labels.navigation}>
            <ul>{items.map((item) => <li key={item.href}><a href={item.href} data-section-link={item.section}>{item.text}</a></li>)}</ul>
          </nav>
          <div className="portfolio-controls header-actions">
            <a className="portfolio-language" href={alternate} data-language-link="" hrefLang={locale === "pt" ? "en" : "pt-BR"} aria-label={labels.language}>{locale === "pt" ? "EN" : "PT"}</a>
            <ThemeToggle labels={labels} />
            <MobileMenu items={items} labels={{ open: labels.menu, close: labels.close, navigation: labels.navigation }} />
          </div>
        </div>
      </header>

      <nav className="portfolio-social" aria-label={labels.social}>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn (${labels.newTab})`} title="LinkedIn"><Icon name="linkedin" /></a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub (${labels.newTab})`} title="GitHub"><Icon name="github" /></a>
        <a href={emailUrl} aria-label={labels.email} title={labels.email}><Icon name="email" /></a>
      </nav>

      <main id="conteudo" className="portfolio-container" tabIndex={-1}>
        <section className="portfolio-intro" id="inicio" aria-labelledby="portfolio-name">
          <div>
            <p className="portfolio-positioning">{copy.positioning}</p>
            <h1 id="portfolio-name">{profile.shortName} <span>{profile.surname}</span></h1>
          </div>
          <div className="portfolio-intro-aside"><p>{copy.intro}</p><p>{labels.location}</p></div>
        </section>

        <Section id="sobre" title={titles.sobre}>
          <div className="portfolio-about">
            <div>
              {copy.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <blockquote>{copy.quote}</blockquote>
            </div>
            <Portrait alt={labels.portrait} motion={false} />
          </div>
        </Section>

        <Section id="atuacao" title={titles.atuacao}>
          <ul className="portfolio-rows">{copy.work.map(({ title, description }) => (
            <li key={title}><h3>{title}</h3><p>{description}</p></li>
          ))}</ul>
        </Section>

        <Section id="carreira" title={titles.carreira}>
          <ol className="portfolio-rows">{copy.career.map(({ title, detail, period, description }) => (
            <li key={title}><p className="portfolio-period">{period}</p><h3>{title}</h3><p>{detail}</p>{description && <p>{description}</p>}</li>
          ))}</ol>
        </Section>

        <Section id="projetos" title={titles.projetos}>
          <ul className="portfolio-rows">{publishedProjects().map(({ slug, title, stack, published }) => {
            const project = copy.projectCopy[slug];
            if (locale === "en" && !project) return null;
            const projectTitle = project?.title ?? title;
            return <li key={slug}>
              <h3>{projectTitle}</h3>
              <p>{project?.description ?? published.problem}</p>
              <p>{project?.evidence ?? published.takeaway ?? published.solution}</p>
              <p className="portfolio-stack">{stack.join(" · ")}</p>
              <a href={published.codeUrl} target="_blank" rel="noopener noreferrer">{labels.code}<span className="sr-only"> — {projectTitle} ({labels.newTab})</span></a>
            </li>;
          })}</ul>
          {publishedProjects("data").length === 0 && <p className="portfolio-pending">{labels.pending} {github}</p>}
        </Section>

        <Section id="tecnologias" title={titles.tecnologias}>
          <dl className="portfolio-rows">{technologies.map((group, index) => (
            <div key={copy.techLabels[index]}><dt>{copy.techLabels[index]}</dt><dd>{group.join(" · ")}</dd></div>
          ))}</dl>
        </Section>

        <Section id="terminal" title={labels.terminal}>
          <nav aria-label={labels.section}><ul className="portfolio-links">{items.map((item) => <li key={item.href}><a href={item.href}>{item.text}</a></li>)}</ul></nav>
        </Section>

        <Section id="contato" title={titles.contato}>
          <p>{labels.contact}</p>
          <ul className="portfolio-links">
            <li><a href={emailUrl}>{profile.email}</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li>{github}</li>
            <li>{resume}</li>
          </ul>
        </Section>
      </main>
      <footer className="portfolio-container portfolio-footer"><p>© 2026 {profile.name}</p><p>{labels.location}</p></footer>
      <FoundationNavState alternate={alternate} />
    </div>
  );
}
