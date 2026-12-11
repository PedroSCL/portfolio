import { ptBR } from "@/data/locale";
import { optionalEffects } from "@/data/effects";
import { profile } from "@/data/portfolio";
import { publishedProjects, type ProjectGroup } from "@/data/projects";
import { localPath } from "@/data/site";
import { ExternalLink } from "./ui";
import { Spotlight } from "./spotlight";

export function ProjectIndex({ group, limit }: { group: ProjectGroup; limit?: number }) {
  const published = publishedProjects(group).slice(0, limit);

  if (!published.length) {
    return <div className="project-empty"><p>{group === "data" ? ptBR.projectsComingSoon : "Ainda não publiquei projetos desta área."}</p><ExternalLink href={profile.github}>Ver meu perfil no GitHub</ExternalLink></div>;
  }

  return (
    <ol className="project-list">
      {published.map(({ slug, title, category, stack, published: details }, index) => (
        <li key={slug}>
          <a className="project-row" data-spotlight="" data-tilt={optionalEffects.tilt ? "" : undefined} href={localPath(`/projetos/${slug}/`)}>
            <Spotlight />
            <span className="project-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <div className="project-text">
              <p className="code-label">{category}{details.year && ` · ${details.year}`}</p>
              <h3>{title}</h3>
              <p>{details.problem}</p>
              <ul className="tags" aria-label="Tecnologias">{stack.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            {details.cover && (
              // Published covers already supply their own static URLs.
              // eslint-disable-next-line @next/next/no-img-element
              <img className="project-cover" src={details.cover.src.startsWith("/") ? localPath(details.cover.src) : details.cover.src}
                alt={details.cover.alt} width={640} height={360} loading="lazy" decoding="async" />
            )}
          </a>
        </li>
      ))}
    </ol>
  );
}
