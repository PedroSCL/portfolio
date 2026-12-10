import Image from "next/image";
import { Icon, Section, Tags } from "@/components/ui";
import { ThemeToggle } from "@/components/theme-toggle";
import { ptBR as copy } from "@/data/locale";
import { profile, skills, timeline } from "@/data/portfolio";
import { projects, type Project } from "@/data/projects";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function ProjectCard({ project }: { project: Project }) {
  return (
    <li>
      <article className="card project-card" id={project.slug}>
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="muted project-description">{project.description}</p>
        <Tags items={project.stack} />
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {project.codeUrl
            ? <a className="button" href={project.codeUrl} aria-label={`${copy.code} — ${project.title}`}>{copy.code}</a>
            : <span className="button pending">{copy.codePending}</span>}
          {project.demoUrl && <a className="button" href={project.demoUrl} aria-label={`${copy.demo} — ${project.title}`}>{copy.demo}</a>}
        </div>
      </article>
    </li>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">{copy.skip}</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#inicio"><span aria-hidden="true">PH</span>{profile.shortName}</a>
          <nav aria-label="Navegação principal">
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {copy.navigation.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="conteudo" className="shell" tabIndex={-1}>
        <section id="inicio" className="hero" aria-labelledby="nome">
          <div>
            <p className="eyebrow">{profile.headline}</p>
            <h1 id="nome">{profile.shortName} <span>{profile.surname}</span></h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="flex flex-wrap gap-2.5">
              <a className="button primary" href="#projetos">{copy.viewProjects}</a>
              <a className="button" href={profile.linkedin}>LinkedIn</a>
              <a className="button" href={profile.github}>GitHub</a>
              {profile.resumePath
                ? <a className="button" href={`${basePath}${profile.resumePath}`} download>{copy.downloadResume}</a>
                : <span className="button pending">{copy.resumePending}</span>}
            </div>
          </div>
          {profile.photoPath && (
            <figure className="portrait">
              <Image src={`${basePath}${profile.photoPath}`} alt={`Retrato de ${profile.shortName}`} width={640} height={768} preload />
            </figure>
          )}
        </section>

        <Section id="sobre" title={copy.sections.about}>
          <div className="about muted">{profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </Section>

        <Section id="competencias" title={copy.sections.skills}>
          <ul className="skills-grid">
            {skills.map((skill) => (
              <li className="card" key={skill.title}>
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="skill-icon"><Icon name={skill.icon} /></span>
                  <h3>{skill.title}</h3>
                </div>
                <Tags items={skill.items} />
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projetos" title={copy.sections.projects}>
          <ul className="projects-grid">
            {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </ul>
        </Section>

        <Section id="trajetoria" title={copy.sections.timeline}>
          <ol className="timeline">
            {timeline.map((item) => (
              <li key={item.title}>
                <p className="eyebrow">{item.period}</p>
                <h3>{item.title}</h3>
                <p className="detail">{item.detail}</p>
                <p className="muted">{item.description}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contato" title={copy.sections.contact}>
          <div className="contact">
            <p className="muted">{copy.contactIntro}</p>
            <address className="mt-4 flex flex-wrap gap-2.5 not-italic">
              <a className="button primary" href={`mailto:${profile.email}`}>{profile.email}</a>
              <a className="button" href={profile.linkedin}>LinkedIn</a>
              <a className="button" href={profile.github}>GitHub</a>
            </address>
          </div>
        </Section>
      </main>

      <footer className="site-footer"><div className="shell">{profile.name}</div></footer>
    </>
  );
}
