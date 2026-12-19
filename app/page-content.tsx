import { copy, links, type Locale } from "@/content";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Home({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <main>
      <header className="top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="photo"
          src={`${base}/optimized/me-160.webp`}
          srcSet={`${base}/optimized/me-160.webp 1x, ${base}/optimized/me-320.webp 2x`}
          width={80}
          height={80}
          alt=""
        />
        <div>
          <h1>{t.name}</h1>
          <p className="links">
            <a href={`mailto:${links.email}`}>{t.linkLabels.email}</a>
            <a href={links.linkedin}>LinkedIn</a>
            <a href={links.github}>GitHub</a>
            <a href={`${base}${links.resume}`}>{t.linkLabels.resume}</a>
            <a href={`${base}${t.linkLabels.otherHref}`} hrefLang={locale === "pt" ? "en" : "pt-BR"}>{t.linkLabels.other}</a>
          </p>
        </div>
      </header>

      {t.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

      <section>
        <h2>{t.nowTitle} <small>{t.nowUpdated}</small></h2>
        <ul>{t.now.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section>
        <h2>{t.workTitle}</h2>
        {t.jobs.map((job) => (
          <div className="entry" key={job.role}>
            <p className="when">{job.when}</p>
            <div>
              <h3>{job.role}</h3>
              <p className="where">{job.where}</p>
              <p>{job.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section>
        <h2>{t.projectsTitle}</h2>
        <p className="note">{t.projectsNote}</p>
        {t.projects.map((project) => (
          <div className="project" key={project.name}>
            <h3><a href={project.url}>{project.name}</a></h3>
            <p>{project.text}</p>
            <p className="stack">{project.stack}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>{t.toolsTitle}</h2>
        <dl className="tools">
          {t.tools.map((group) => (
            <div key={group.label}>
              <dt>{group.label}</dt>
              <dd>{group.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2>{t.educationTitle}</h2>
        <p>{t.education}</p>
      </section>

      <footer>{t.footer}</footer>
    </main>
  );
}
