import { ContactCallout } from "@/components/profile-parts";
import { Shell } from "@/components/shell";
import { PageIntro, Section } from "@/components/ui";
import { timeline } from "@/data/portfolio";
import { pageMetadata } from "@/data/site";

export const metadata = pageMetadata("Trajetória", "Minha trajetória no Banco do Brasil e na Gravia Perfilados, e meu bacharelado em Ciência da Computação pela UCB.", "/trajetoria/");

export default function TimelinePage() {
  return (
    <Shell route="trajetoria">
      <PageIntro label="/trajetoria/" title="Minha trajetória">Passei pelo suporte de TI, trabalhei com dados de crédito no Banco do Brasil e me formei em Ciência da Computação na UCB.</PageIntro>
      {timeline.map(({ title, entries }) => (
        <Section key={title} id={title === "Experiência" ? "experiencia" : "formacao"} label={title.toLowerCase()} title={title}>
          <ol className="timeline">
            {entries.map((item) => (
              <li key={item.title}>
                <p className="period">{item.period}</p>
                <div><h3>{item.title}</h3><p>{item.detail}</p>
                  {"description" in item && <p className="timeline-description">{item.description}</p>}
                </div>
              </li>
            ))}
          </ol>
        </Section>
      ))}
      <ContactCallout />
    </Shell>
  );
}
