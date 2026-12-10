import Image from "next/image";
import { ProjectIndex } from "@/components/project-index";
import { ThemeToggle } from "@/components/theme-toggle";
import { DataFlow, Section } from "@/components/ui";
import { ptBR as copy } from "@/data/locale";
import { profile, skills, timeline } from "@/data/portfolio";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">{copy.skip}</a>
      <header className="site-header shell">
        <a className="masthead mono" href="#inicio">PH<span>.</span> Portfólio</a>
        <nav aria-label="Navegação principal">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {copy.navigation.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
          </ul>
        </nav>
        <ThemeToggle />
      </header>

      <main id="conteudo" className="shell" tabIndex={-1}>
        <section id="inicio" className="hero" aria-labelledby="nome">
          <div className="hero-copy">
            <p className="hero-topic mono">{profile.headline}</p>
            <h1 id="nome">{profile.shortName}<span>{profile.surname}</span></h1>
            <p className="hero-intro">Estudante de Ciência da Computação e estagiário de dados no Banco do Brasil, com atuação em crédito para pessoa física.</p>
            <div className="link-row hero-links">
              <a href="#projetos">{copy.viewProjects}</a>
              <a href={profile.linkedin}>LinkedIn</a>
              <a href={profile.github}>GitHub</a>
              {profile.resumePath && <a href={`${basePath}${profile.resumePath}`} download>{copy.downloadResume}</a>}
            </div>
          </div>
          <div className="hero-aside">
            <figure className="portrait">
              <div className="portrait-crop">
                <Image src={`${basePath}${profile.photoPath}`} alt={`Retrato de ${profile.shortName}`} width={640} height={768} />
              </div>
            </figure>
            <DataFlow />
          </div>
        </section>

        <Section id="sobre" number="01" title={copy.sections.about}>
          <div className="about">{profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </Section>

        <Section id="competencias" number="02" title={copy.sections.skills}>
          <dl className="skills">
            {skills.map(({ title, items }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd><ul className="mono">{items.map((item) => <li key={item}>{item}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="projetos" number="03" title={copy.sections.projects}>
          <ProjectIndex />
        </Section>

        <Section id="trajetoria" number="04" title={copy.sections.timeline}>
          <ol className="timeline">
            {timeline.map((item) => (
              <li key={item.title}>
                <p className="timeline-period mono">{item.period}</p>
                <div>
                  <h3>{item.title}</h3>
                  {"detail" in item && <p className="timeline-detail">{item.detail}</p>}
                  {"description" in item && <p className="timeline-description">{item.description}</p>}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contato" number="05" title={copy.sections.contact}>
          <p>{copy.contactIntro}</p>
          <address className="link-row mt-4 not-italic">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
          </address>
        </Section>
      </main>

      <footer className="site-footer shell mono">{profile.name}</footer>
    </>
  );
}
