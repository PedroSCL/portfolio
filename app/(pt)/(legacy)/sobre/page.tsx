import { ContactCallout, OnlineLinks, Portrait } from "@/components/profile-parts";
import { Shell } from "@/components/shell";
import { Spotlight } from "@/components/spotlight";
import { PageIntro, Section } from "@/components/ui";
import { profile, skills } from "@/data/portfolio";
import { localPath, pageMetadata } from "@/data/site";

export const metadata = pageMetadata("Sobre mim", "Sou bacharel em Ciência da Computação. Conheça minha experiência com dados de crédito e como trabalho com SQL, Python, pipelines ETL e Power BI.", "/sobre/");

export default function AboutPage() {
  return (
    <Shell route="sobre">
      <PageIntro label="/sobre/" title="Como eu trabalho">{profile.aboutOpening}</PageIntro>
      <Section id="sobre-mim" label="sobre-mim" title="Meu caminho em dados">
        <div className="about-grid">
          <div className="about-copy">
            <p>Sou bacharel em Ciência da Computação pela Universidade Católica de Brasília.</p>
            {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p>Também desenvolvo aplicações full stack e projetos de inteligência artificial.</p>
            <a className="text-link" href={localPath("/trajetoria/")}>Ver minha trajetória</a>
          </div>
          <Portrait sizes="(min-width: 37rem) 208px, 216px" />
          <div className="about-side">
            <div className="profile-block"><h3 className="code-label">onde-estou</h3><p>{profile.location}</p></div>
            <div className="profile-block"><h3 className="code-label">online</h3><OnlineLinks /></div>
          </div>
        </div>
      </Section>
      <Section id="competencias" label="competências" title="Competências em dados">
        <dl className="detail-list">
          {skills.map((skill) => (
            <div key={skill.title} data-spotlight="">
              <Spotlight />
              <dt>{skill.title}{"complementary" in skill && <span className="skill-note">Complementar</span>}</dt>
              <dd>{skill.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <ContactCallout />
    </Shell>
  );
}
