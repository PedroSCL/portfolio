import { ptBR as copy } from "@/data/locale";
import { isPublished, projects } from "@/data/projects";

export function ProjectIndex() {
  const published = projects.filter(isPublished);
  const inDevelopment = projects.filter((project) => !isPublished(project));
  const showStatus = published.some((project) => project.published.status);
  const showYear = published.some((project) => project.published.year);

  return (
    <div className="project-index" data-status={showStatus} data-year={showYear}>
      {published.length > 0 && (
        <>
          <div className="project-columns project-head mono" aria-hidden="true">
            <span>Projeto</span><span>Categoria</span><span>Stack</span>
            {showStatus && <span>Status</span>}
            {showYear && <span>Ano</span>}
            <span />
          </div>
          <ul>
            {published.map((project) => (
              <li key={project.slug}>
                <details id={project.slug}>
                  <summary className="project-columns">
                    <strong>{project.title}</strong>
                    <span className="project-category">{project.category}</span>
                    <span className="project-stack mono">{project.stack.join(" · ")}</span>
                    {showStatus && <span className="mono">{project.published.status}</span>}
                    {showYear && <span className="mono">{project.published.year}</span>}
                    <span className="project-indicator" aria-hidden="true" />
                  </summary>
                  <div className="project-preview">
                    <p>{project.published.problem}</p>
                    <p>{project.published.takeaway}</p>
                    <div className="link-row">
                      <a href={project.published.codeUrl} aria-label={`${copy.code} — ${project.title}`}>{copy.code}</a>
                      {project.published.demoUrl && <a href={project.published.demoUrl} aria-label={`${copy.demo} — ${project.title}`}>{copy.demo}</a>}
                    </div>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </>
      )}
      {inDevelopment.length > 0 && (
        <div className="development">
          <span className="mono">Em desenvolvimento</span>
          <ul aria-label="Projetos em desenvolvimento">
            {inDevelopment.map((project) => <li key={project.slug}>{project.title}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
