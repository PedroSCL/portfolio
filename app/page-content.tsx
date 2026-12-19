import { copy, links, type Locale } from "@/content";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Transforma [[trecho]] em marca-texto.
function Highlighted({ text }: { text: string }) {
  return text.split(/\[\[(.+?)\]\]/).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

export function Home({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <div className="page">
      <header>
        <h1><span className="hand greeting">{t.greeting}</span>{t.name}</h1>
        <figure className="polaroid">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}/optimized/me-320.webp`} width={180} height={180} alt="" />
          <figcaption className="hand">{t.photoCaption}</figcaption>
        </figure>
      </header>

      <main>
        {t.intro.map((paragraph) => <p key={paragraph}><Highlighted text={paragraph} /></p>)}

        <h2>{t.workTitle}</h2>
        {t.jobs.map((job) => (
          <div className="job" key={job.role}>
            <h3>{job.role}</h3>
            <p className="meta">{job.where} · {job.when}</p>
            <p>{job.text}</p>
          </div>
        ))}

        <h2>{t.projectsTitle}</h2>
        <p className="aside-note">{t.projectsNote}</p>
        {t.projects.map((project) => (
          <div className="project" key={project.name}>
            <h3><a href={project.url}>{project.name}</a></h3>
            <p>{project.text}</p>
            <p className="meta">{project.stack}</p>
          </div>
        ))}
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

        <h2 className="small">{t.toolsTitle}</h2>
        <dl className="tools">
          {t.tools.map((group) => (
            <div key={group.label}>
              <dt>{group.label}</dt>
              <dd>{group.items}</dd>
            </div>
          ))}
        </dl>

        <h2 className="small">{t.educationTitle}</h2>
        <p className="edu">{t.education}</p>
      </aside>

      <footer>{t.footer}</footer>
    </div>
  );
}
