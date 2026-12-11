import { ContactCallout, OnlineLinks, Portrait } from "@/components/profile-parts";
import { Shell } from "@/components/shell";
import { PageIntro, Section } from "@/components/ui";
import { profile, skills } from "@/data/portfolio";
import { localPath, pageMetadata } from "@/data/site";

export const metadata = pageMetadata("Sobre mim", "Como trabalho com dados, BI e desenvolvimento. Conheça minhas competências, minha formação e minha atuação com dados de crédito.", "/sobre/");

export default function AboutPage() {
  return (
    <Shell route="sobre">
      <PageIntro label="/sobre/" title="Como eu trabalho">{profile.aboutOpening}</PageIntro>
      <Section id="sobre-mim" label="sobre-mim" title="Meu caminho em dados">
        <div className="about-grid">
          <div className="about-copy">
            <p>Sou bacharel em Ciência da Computação pela Universidade Católica de Brasília.</p>
            {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a className="text-link" href={localPath("/trajetoria/")}>Ver minha trajetória</a>
          </div>
          <div className="about-side">
            <div className="profile-block"><h3 className="code-label">onde-estou</h3><p>{profile.location}</p></div>
            <div className="profile-block"><h3 className="code-label">online</h3><OnlineLinks /></div>
          </div>
          <Portrait />
        </div>
      </Section>
      <Section id="competencias" label="competências" title="Ferramentas que uso">
        <dl className="detail-list">
          {skills.map(({ title, items }) => <div key={title}><dt>{title}</dt><dd>{items.join(" · ")}</dd></div>)}
        </dl>
      </Section>
      <ContactCallout />
    </Shell>
  );
}
