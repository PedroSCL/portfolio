import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactCallout } from "@/components/profile-parts";
import { Shell } from "@/components/shell";
import { ExternalLink, PageIntro, Section } from "@/components/ui";
import { publishedProjects } from "@/data/projects";
import { localPath, pageMetadata } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  const paths = publishedProjects().map(({ slug }) => ({ slug }));
  // A exportação exige uma entrada. Este caminho cai no 404 quando o catálogo está vazio.
  return paths.length ? paths : [{ slug: "_sem-projetos" }];
}

async function findProject(params: Props["params"]) {
  const { slug } = await params;
  return publishedProjects().find((project) => project.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await findProject(params);
  if (!project) notFound();
  const context = project.group === "other" ? "Projeto complementar no portfólio de dados de Pedro Henrique." : "Estudo de caso do portfólio de dados de Pedro Henrique.";
  return pageMetadata(project.title, `${project.published.problem} ${context}`, `/projetos/${project.slug}/`);
}

export default async function ProjectPage({ params }: Props) {
  const project = await findProject(params);
  if (!project) notFound();
  const details = project.published;

  return (
    <Shell route="projetos" detail={`/projetos/${project.slug}/`}>
      <PageIntro label="estudo-de-caso" title={project.title}>{project.category}{details.year && ` · ${details.year}`}</PageIntro>
      {details.cover && (
        // Case covers may be external, and the static export has no image optimizer.
        // eslint-disable-next-line @next/next/no-img-element
        <img className="case-cover" src={details.cover.src.startsWith("/") ? localPath(details.cover.src) : details.cover.src}
          width={960} height={540} alt={details.cover.alt} decoding="async" />
      )}
      <Section id="problema" label="problema" title="O problema"><p>{details.problem}</p></Section>
      {details.data && <Section id="dados" label="dados" title="Os dados"><p>{details.data}</p></Section>}
      {details.solution && <Section id="solucao" label="solução" title="A solução"><p>{details.solution}</p></Section>}
      {details.takeaway && <Section id="resultado" label="resultado" title="Resultado"><p>{details.takeaway}</p></Section>}
      <Section id="stack" label="tecnologias" title="Tecnologias e código">
        <ul className="tags">{project.stack.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        <div className="actions">
          <ExternalLink className="button button-primary" href={details.codeUrl}>Ver repositório</ExternalLink>
          {details.demoUrl && <ExternalLink className="button button-outline" href={details.demoUrl}>Ver demo</ExternalLink>}
        </div>
      </Section>
      <ContactCallout />
    </Shell>
  );
}
