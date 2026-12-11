import { HeroWord } from "@/components/hero-word";
import { ContactCallout, OnlineLinks, Portrait, ResumeLink } from "@/components/profile-parts";
import { ProjectIndex } from "@/components/project-index";
import { Shell } from "@/components/shell";
import { Section } from "@/components/ui";
import { profile } from "@/data/portfolio";
import { publishedProjects } from "@/data/projects";
import { localPath, pageMetadata } from "@/data/site";

const marquee = "SQL · Python · ETL · Power BI · PySpark · Qualidade de dados";

export const metadata = pageMetadata("Dados, BI e Automação", undefined, "/");

export default function Home() {
  return (
    <Shell route="inicio">
      <section className="hero" id="inicio" aria-labelledby="nome">
        <span className="hero-glow" aria-hidden="true" />
        <div className="hero-content">
          <p className="code-label">/inicio/</p>
          <h1 id="nome">Oi, eu sou o Pedro<span>.</span></h1>
          <p className="hero-role">{profile.headline}</p>
          <p className="lede hero-lede">{profile.aboutOpening}</p>
          <div className="actions">
            <a className="button button-primary" href="#sobre">Sobre mim</a>
            <ResumeLink />
          </div>
        </div>
        <HeroWord />
        <div className="hero-marquee">
          <input id="pause-marquee" type="checkbox" aria-label="Pausar faixa de tecnologias" />
          <div className="hero-marquee-window" aria-hidden="true">
            <div className="hero-marquee-track">
              <span>{marquee} · {marquee} ·</span>
              <span>{marquee} · {marquee} ·</span>
            </div>
          </div>
          <label htmlFor="pause-marquee">Pausar faixa</label>
        </div>
      </section>

      <Section id="sobre" label="sobre-mim" title="Como eu trabalho">
        <div className="about-grid">
          <div className="about-copy">
            {profile.homeAbout.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a className="text-link" href={localPath("/sobre/")}>Mais sobre mim</a>
          </div>
          <Portrait sizes="(min-width: 37rem) 208px, 216px" />
          <div className="about-side">
            <div className="profile-block"><h3 className="code-label">onde-estou</h3><p>{profile.location}</p></div>
            <div className="profile-block"><h3 className="code-label">online</h3><OnlineLinks /></div>
          </div>
        </div>
      </Section>

      {publishedProjects("data").length > 0 && (
        <Section id="projetos" label="projetos-em-destaque" title="Projetos de dados em destaque">
          <ProjectIndex group="data" limit={3} />
          <a className="text-link" href={localPath("/projetos/#dados")}>Todos os projetos de dados</a>
        </Section>
      )}

      <ContactCallout />
    </Shell>
  );
}
