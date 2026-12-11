import { HeroWord } from "@/components/hero-word";
import { ContactCallout, OnlineLinks, Portrait, ResumeLink } from "@/components/profile-parts";
import { ProjectIndex } from "@/components/project-index";
import { Shell } from "@/components/shell";
import { Section } from "@/components/ui";
import { profile } from "@/data/portfolio";
import { isPublished, projects } from "@/data/projects";
import { localPath, pageMetadata } from "@/data/site";

export const metadata = pageMetadata(
  "Dados, BI e Automação",
  `${profile.name}, bacharel em Ciência da Computação, com experiência em dados de crédito, SQL, Python e Power BI.`,
  "/",
);

export default function Home() {
  return (
    <Shell route="inicio">
      <section className="hero" id="inicio" aria-labelledby="nome">
        <HeroWord />
        <div className="hero-content">
          <p className="code-label">/início/</p>
          <h1 id="nome">Oi, eu sou o Pedro<span>.</span></h1>
          <p className="hero-role">{profile.headline}</p>
          <p className="lede hero-lede">{profile.aboutOpening}</p>
          <div className="actions">
            <a className="button button-primary" href="#sobre">Sobre mim</a>
            <ResumeLink />
          </div>
        </div>
      </section>

      <Section id="sobre" label="sobre-mim" title="Como eu trabalho">
        <div className="about-grid">
          <div className="about-copy">
            <p>Sou bacharel em Ciência da Computação. No Banco do Brasil, trabalhei com dados de crédito para pessoa física. Também desenvolvo aplicações full stack com TypeScript, React, Next.js e Node.js.</p>
            <a className="text-link" href={localPath("/sobre/")}>Mais sobre mim</a>
          </div>
          <div className="about-side">
            <div className="profile-block"><h3 className="code-label">onde-estou</h3><p>{profile.location}</p></div>
            <div className="profile-block"><h3 className="code-label">online</h3><OnlineLinks /></div>
          </div>
          <Portrait />
        </div>
      </Section>

      {projects.some(isPublished) && (
        <Section id="projetos" label="projetos-em-destaque" title="Projetos em destaque">
          <ProjectIndex limit={3} />
          <a className="text-link" href={localPath("/projetos/")}>Todos os projetos</a>
        </Section>
      )}

      <ContactCallout />
    </Shell>
  );
}
