import { CopyEmail } from "@/components/copy-email";
import { Portrait, ResumeLink } from "@/components/profile-parts";
import { Shell } from "@/components/shell";
import { ExternalLink, PageIntro, Section } from "@/components/ui";
import { ptBR } from "@/data/locale";
import { profile } from "@/data/portfolio";
import { pageMetadata } from "@/data/site";

export const metadata = pageMetadata("Contato", "Fale comigo sobre oportunidades em análise, engenharia de dados e BI. Confira também meu GitHub e meu currículo.", "/contato/");

export default function ContactPage() {
  return (
    <Shell route="contato">
      <PageIntro label="/contato/" title="Vamos conversar?">{ptBR.contactIntro}</PageIntro>
      <Section id="vamos-conversar" label="vamos-conversar" title="Como falar comigo">
        <div className="contact-layout">
          <div>
            <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <div className="actions">
              <a className="button button-primary" href={`mailto:${profile.email}`}>Enviar e-mail</a>
              <ExternalLink className="button button-outline" href={profile.linkedin}>LinkedIn</ExternalLink>
              <ExternalLink className="button button-outline" href={profile.github}>GitHub</ExternalLink>
              <ResumeLink />
            </div>
            <CopyEmail email={profile.email} />
          </div>
          <Portrait />
        </div>
      </Section>
    </Shell>
  );
}
