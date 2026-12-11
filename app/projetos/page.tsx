import { ContactCallout } from "@/components/profile-parts";
import { ProjectIndex } from "@/components/project-index";
import { Shell } from "@/components/shell";
import { PageIntro, Section } from "@/components/ui";
import { pageMetadata } from "@/data/site";

export const metadata = pageMetadata("Projetos", "Projetos e estudos de caso de Pedro Henrique Lima em engenharia de dados, análise, BI e desenvolvimento.", "/projetos/");

export default function ProjectsPage() {
  return (
    <Shell route="projetos">
      <PageIntro label="/projetos/" title="Meus projetos">Aqui reúno projetos de dados, BI e desenvolvimento que posso compartilhar.</PageIntro>
      <Section id="todos-os-projetos" label="todos-os-projetos" title="Projetos publicados"><ProjectIndex /></Section>
      <ContactCallout />
    </Shell>
  );
}
