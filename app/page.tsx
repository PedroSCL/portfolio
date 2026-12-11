import Image from "next/image";
import portrait from "@/public/img_portflolio.jpg";
import { ProjectIndex } from "@/components/project-index";
import { ThemeToggle } from "@/components/theme-toggle";
import { ExternalLink, Section } from "@/components/ui";
import { ptBR as copy } from "@/data/locale";
import { profile, skills, timeline } from "@/data/portfolio";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const [degree, focus] = profile.headline.split(" · ");

function ResumeLink({ primary = false }: { primary?: boolean }) {
  return <a className={primary ? "resume-link primary-link" : "resume-link"} href={`${basePath}${profile.resumePath}`} download>{copy.downloadResume}</a>;
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">{copy.skip}</a>
      <header className="site-header shell">
        <a className="masthead" href="#inicio">{profile.shortName}</a>
        <nav aria-label="Navegação principal">
          <ul className="flex flex-wrap gap-y-1">
            {copy.navigation.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
          </ul>
        </nav>
        <ThemeToggle />
      </header>

      <main id="conteudo" className="shell" tabIndex={-1}>
        <section id="inicio" className="hero" aria-labelledby="nome">
          <div className="hero-copy">
            <p className="availability">{profile.available}</p>
            <h1 id="nome">{profile.shortName}{" "}<span>{profile.surname}</span></h1>
            <p className="hero-topic">{degree}{" · "}<span>{focus}</span></p>
            <p className="hero-intro">Trabalhei com dados de crédito para pessoa física no Banco do Brasil. Também desenvolvo aplicações full stack com TypeScript, React, Next.js e Node.js.</p>
            <div className="link-row hero-links">
              <ResumeLink primary />
              <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
              <ExternalLink href={profile.github}>GitHub</ExternalLink>
            </div>
          </div>
          <figure className="portrait">
            <Image
              src={portrait}
              alt={`Retrato de ${profile.shortName}`}
              loading="eager"
              fetchPriority="high"
            />
          </figure>
        </section>

        <Section id="sobre" title={copy.sections.about}>
          <div className="about">
            <p><strong>{profile.aboutOpening}</strong>{" "}{profile.about[0]}</p>
            <p>{profile.about[1]}</p>
          </div>
        </Section>

        <Section id="competencias" title={copy.sections.skills}>
          <dl>
            {skills.map(({ title, items }) => (
              <div className="detail-row" key={title}>
                <dt className="detail-label">{title}</dt>
                <dd>{items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="trajetoria" title={copy.sections.timeline}>
          <div className="timeline-groups">
            {timeline.map(({ title, entries }) => (
              <div className="timeline-group" key={title}>
                <h3>{title}</h3>
                <ol className="timeline">
                  {entries.map((item) => (
                    <li key={item.title}>
                      <h4>{item.title}</h4>
                      <p className="timeline-detail">{item.detail}</p>
                      <p className="timeline-period">{item.period}</p>
                      {"description" in item && <p className="timeline-description">{item.description}</p>}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projetos" title={copy.sections.projects}>
          <ProjectIndex />
        </Section>

        <Section id="contato" title={copy.sections.contact}>
          <p>{copy.contactIntro}</p>
          <address className="link-row mt-4 not-italic">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
            <ResumeLink />
          </address>
        </Section>

      </main>

      <footer className="site-footer shell">
        <p>© 2026 {profile.name}</p>
        <div className="footer-links">
          <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={profile.github}>GitHub</ExternalLink>
        </div>
      </footer>
    </>
  );
}
