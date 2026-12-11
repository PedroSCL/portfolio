import { ptBR as copy } from "@/data/locale";
import { profile } from "@/data/portfolio";
import { isPublished, projects } from "@/data/projects";
import { ExternalLink } from "./ui";

export function ProjectIndex() {
  const published = projects.filter(isPublished);

  if (!published.length) {
    return (
      <div className="project-details project-empty">
        <p>{copy.projectsComingSoon}</p>
        <ExternalLink href={profile.github}>Ver meu perfil no GitHub</ExternalLink>
      </div>
    );
  }

  return (
    <ul>
      {published.map(({ slug, title, category, stack, published: details }) => (
        <li key={slug}>
          <article className="detail-row" id={slug}>
            <div>
              <h3 className="detail-label">{title}</h3>
              <p className="project-meta">{category}{details.status && ` · ${details.status}`}{details.year && ` · ${details.year}`}</p>
            </div>
            <div className="project-details">
              <p>{details.problem}</p>
              <p>{details.takeaway}</p>
              <p className="project-meta">{stack.join(" · ")}</p>
              <div className="link-row">
                <ExternalLink href={details.codeUrl} context={title}>{copy.code}</ExternalLink>
                {details.demoUrl && <ExternalLink href={details.demoUrl} context={title}>{copy.demo}</ExternalLink>}
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
