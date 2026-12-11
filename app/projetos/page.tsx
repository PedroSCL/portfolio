import { ContactCallout } from "@/components/profile-parts";
import { ProjectIndex } from "@/components/project-index";
import { Shell } from "@/components/shell";
import { PageIntro, Section } from "@/components/ui";
import { pageMetadata } from "@/data/site";

export const metadata = pageMetadata("Projetos", "Projetos de engenharia de dados, análise e BI de Pedro Henrique. Conheça também os estudos de caso complementares em IA e desenvolvimento.", "/projetos/");

export default function ProjectsPage() {
  return (
    <Shell route="projetos">
      <PageIntro label="/projetos/" title="Meus projetos">Aqui reúno projetos de engenharia de dados, análise e BI, além de trabalhos complementares em IA e desenvolvimento.</PageIntro>
      <Section id="dados" label="todos-os-projetos" title="Dados"><ProjectIndex group="data" /></Section>
      <Section id="outros-projetos" label="outros-projetos" title="Outros projetos: IA e desenvolvimento"><ProjectIndex group="other" /></Section>
      <ContactCallout />
    </Shell>
  );
}
