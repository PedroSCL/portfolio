import type { ReactNode } from "react";
import { messages, technologies, type Locale } from "@/data/interactive";
import { profile } from "@/data/portfolio";
import { publishedProjects } from "@/data/projects";
import { localPath } from "@/data/site";
import { PortfolioCarousel } from "./portfolio-carousel";
import { Portrait } from "./profile-parts";
import "@/app/portfolio-sections.css";

const technologyIcons = [
  "M3 7h5m8 0h5M3 17h5m8 0h5M8 4h8v6H8zm0 10h8v6H8zm4-4v4",
  "M4 4v16h16M8 15v-4m4 4V7m4 8V5",
  "M5 6l7 6m7-6-7 6m-7 6 7-6m7 6-7-6M12 12h.01M5 6h.01M19 6h.01M5 18h.01M19 18h.01",
  "m8 6-5 6 5 6m8-12 5 6-5 6m-2-15-4 18",
  "M4 6c0-2 4-3 8-3s8 1 8 3-4 3-8 3-8-1-8-3zm0 0v12c0 2 4 3 8 3s8-1 8-3V6M4 12c0 2 4 3 8 3s8-1 8-3",
];

function Tags({ values }: { values: readonly string[] }) {
  return <ul className="portfolio-tags">{values.map(value => <li key={value}>{value}</li>)}</ul>;
}

function Disclosure({ children, title, summary }: { children: ReactNode; title: string; summary?: string }) {
  return (
    <details className="portfolio-disclosure">
      <summary>
        <span><strong>{title}</strong>{summary && <span className="portfolio-disclosure-summary">{summary}</span>}</span>
        <span className="portfolio-disclosure-mark" aria-hidden="true" />
      </summary>
      <div className="portfolio-disclosure-body">{children}</div>
    </details>
  );
}

export function PortfolioAbout({ locale }: { locale: Locale }) {
  const { about, quote, labels } = messages[locale];
  return (
    <div className="portfolio-about">
      <div>
        {about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <blockquote><p>{quote}</p></blockquote>
      </div>
      <figure className="portfolio-about-portrait">
        <Portrait alt={labels.portrait} motion={false} />
        <figcaption>{labels.location}</figcaption>
      </figure>
    </div>
  );
}

export function PortfolioWork({ locale }: { locale: Locale }) {
  return (
    <ul className="portfolio-work">
      {messages[locale].work.map(({ title, summary, description, stack }) => (
        <li key={title}>
          <Disclosure title={title} summary={summary}>
            <p>{description}</p>
            <Tags values={stack} />
          </Disclosure>
        </li>
      ))}
    </ul>
  );
}

export function PortfolioCareer({ locale }: { locale: Locale }) {
  return (
    <ol className="portfolio-timeline">
      {messages[locale].career.map(({ title, detail, period, description }) => (
        <li key={title}>
          <p className="portfolio-period">{period}</p>
          {description ? (
            <Disclosure title={title} summary={detail}><p>{description}</p></Disclosure>
          ) : (
            <div className="portfolio-timeline-education"><h3>{title}</h3><p>{detail}</p></div>
          )}
        </li>
      ))}
    </ol>
  );
}

function ProjectCover({ slug, cover }: { slug: string; cover?: { src: string; alt: string } }) {
  if (cover) {
    // The static export accepts cover assets already prepared for the project.
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="portfolio-project-cover" src={cover.src.startsWith("/") ? localPath(cover.src) : cover.src} alt={cover.alt} width="640" height="400" loading="lazy" decoding="async" />;
  }
  if (slug !== "ia-tradutor-libras" && slug !== "fixsi") return null;

  return (
    <div className="portfolio-project-cover" aria-hidden="true">
      <svg viewBox="0 0 320 200" width="320" height="200" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path className="portfolio-cover-grid" d="M24 52h272M24 100h272M24 148h272M64 24v152m48-152v152m48-152v152m48-152v152m48-152v152" />
        {slug === "ia-tradutor-libras" ? <>
          <path d="M96 68V41h27m74 0h27v27m0 64v27h-27m-74 0H96v-27" />
          <path d="M144 152l-8-26-15-17a6 6 0 0 1 8-8l12 10V62a5 5 0 0 1 10 0v28-43a5 5 0 0 1 10 0v43-36a5 5 0 0 1 10 0v38-25a5 5 0 0 1 10 0v43c0 12-10 25-12 32l-2 10z" />
          <path className="portfolio-cover-grid" d="m145 62 12-15 10 7 9 13M145 86l12-13 9 7 10 6m-31 0-6 23 18 21m0-57v29m9-22 1 23m9-17-1 18m-36 5 18-7 10 1 8 1-18 26" />
          <circle cx="157" cy="47" r="2.5" /><circle cx="139" cy="109" r="2.5" /><circle cx="157" cy="130" r="2.5" />
          <path d="M50 88h24m-24 11h15m-15 11h21m175-16h24m-24 11h15m-15 11h21" />
        </> : <>
          <rect x="125" y="64" width="70" height="72" rx="5" />
          <path d="M125 81h70m-58 11h46m-46 13h27m-27 13h17M160 64V42m0 94v24m35-60h40m-110 0H85" />
          <rect x="139" y="26" width="42" height="16" rx="3" /><rect x="139" y="160" width="42" height="16" rx="3" />
          <rect x="49" y="82" width="36" height="36" rx="4" /><rect x="235" y="82" width="36" height="36" rx="4" />
          <path d="M58 110c1-10 17-10 18 0m-13-16h8m172 9 5-6 5 5 9-11m-19 17h19M72 68l24-19h27m74 102h27l24-19" />
        </>}
      </svg>
    </div>
  );
}

export function PortfolioProjects({ locale }: { locale: Locale }) {
  const { projectCopy, labels, carousel } = messages[locale];
  const projects = publishedProjects().filter(project => locale === "pt" || projectCopy[project.slug]);
  return (
    <>
      {projects.length > 0 && (
        <PortfolioCarousel labels={carousel} count={projects.length}>
          {projects.map(({ slug, title, stack, published }) => {
            const copy = projectCopy[slug];
            const projectTitle = copy?.title ?? title;
            const evidence = copy?.evidence ?? published.takeaway ?? published.solution;
            return (
              <li className="portfolio-project-slide" key={slug}>
                <article className="portfolio-project-card">
                  <ProjectCover slug={slug} cover={published.cover} />
                  <div className="portfolio-project-copy">
                    <h3>{projectTitle}</h3>
                    <p>{copy?.description ?? published.problem}</p>
                    {evidence && <p className="portfolio-project-evidence">{evidence}</p>}
                    <Tags values={stack} />
                    <a href={published.codeUrl} target="_blank" rel="noopener noreferrer">{labels.code}<span className="sr-only"> — {projectTitle} ({labels.newTab})</span></a>
                  </div>
                </article>
              </li>
            );
          })}
        </PortfolioCarousel>
      )}
      {publishedProjects("data").length === 0 && <p className="portfolio-pending">{labels.pending} <a href={profile.github} target="_blank" rel="noopener noreferrer">{labels.github}</a></p>}
    </>
  );
}

export function PortfolioTechnologies({ locale }: { locale: Locale }) {
  const { techLabels } = messages[locale];
  return (
    <dl className="portfolio-technologies">
      {technologies.map((group, index) => (
        <div key={techLabels[index]}>
          <dt>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d={technologyIcons[index]} />
            </svg>
            {techLabels[index]}
          </dt>
          <dd><Tags values={group} /></dd>
        </div>
      ))}
    </dl>
  );
}
