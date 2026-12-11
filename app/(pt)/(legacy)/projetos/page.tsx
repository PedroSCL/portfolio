import { ContactCallout } from "@/components/profile-parts";
import { ProjectIndex } from "@/components/project-index";
import { Shell } from "@/components/shell";
import { PageIntro, Section } from "@/components/ui";
import { publishedProjects } from "@/data/projects";
import { pageMetadata } from "@/data/site";

export const metadata = pageMetadata("Projetos", "Projetos de engenharia de dados, análise e BI de Pedro Henrique. Conheça também os estudos de caso complementares em IA e desenvolvimento.", "/projetos/");

export default function ProjectsPage() {
  const intro = publishedProjects("data").length
    ? "Aqui reúno projetos de engenharia de dados, análise e BI, além de trabalhos complementares em IA e desenvolvimento."
    : "Estou montando meu portfólio de dados. Por enquanto, aqui estão projetos de IA e desenvolvimento.";

  return (
    <Shell route="projetos">
      <PageIntro label="/projetos/" title="Meus projetos">{intro}</PageIntro>
      <Section id="dados" label="projetos-de-dados" title="Dados"><ProjectIndex group="data" /></Section>
      <Section id="outros-projetos" label="outros-projetos" title="Outros projetos:" secondLine="IA e desenvolvimento"><ProjectIndex group="other" /></Section>
      <ContactCallout />
    </Shell>
  );
}
