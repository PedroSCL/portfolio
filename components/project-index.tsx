import { ptBR as copy } from "@/data/locale";
import { profile } from "@/data/portfolio";
import { isPublished, projects } from "@/data/projects";

export function ProjectIndex() {
  const published = projects.filter(isPublished);

  if (!published.length) {
    return (
      <div className="detail-row">
        <h3 className="detail-label">GitHub</h3>
        <div className="project-details">
          <p>{copy.projectsComingSoon}</p>
          <a href={profile.github}>Ver meu perfil no GitHub</a>
        </div>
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
                <a href={details.codeUrl} aria-label={`${copy.code} — ${title}`}>{copy.code}</a>
                {details.demoUrl && <a href={details.demoUrl} aria-label={`${copy.demo} — ${title}`}>{copy.demo}</a>}
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
