type ProjectDetails = {
  codeUrl: string;
  problem: string;
  data?: string;
  solution?: string;
  takeaway?: string;
  cover?: { src: string; alt: string };
  demoUrl?: string;
  year?: number;
  status?: string;
};

export type ProjectGroup = "data" | "other";

export type Project = {
  slug: string;
  group: ProjectGroup;
  title: string;
  category: string;
  stack: readonly string[];
  published?: ProjectDetails;
};

export const projects: readonly Project[] = [
  {
    slug: "data-engineering-pipeline",
    group: "data",
    title: "Pipeline de engenharia de dados",
    category: "Engenharia de dados",
    stack: ["Python", "Pandas", "PostgreSQL", "Airflow", "Docker"],
  },
  {
    slug: "business-intelligence-dashboard",
    group: "data",
    title: "Dashboard de Business Intelligence",
    category: "Business Intelligence",
    stack: ["Power BI", "SQL", "DAX", "Power Query"],
  },
  {
    slug: "data-quality-framework",
    group: "data",
    title: "Framework de qualidade de dados",
    category: "Qualidade de dados",
    stack: ["Python", "Great Expectations", "PostgreSQL"],
  },
  {
    slug: "business-process-automation",
    group: "data",
    title: "Automação de processos",
    category: "Automação",
    stack: ["n8n", "FastAPI", "Docker"],
  },
  {
    slug: "exploratory-data-analysis",
    group: "data",
    title: "Análise exploratória de dados",
    category: "Análise de dados",
    stack: ["Python", "Pandas", "Seaborn", "Jupyter"],
  },
  {
    slug: "modern-data-warehouse",
    group: "data",
    title: "Data warehouse moderno",
    category: "Engenharia de dados",
    stack: ["dbt", "Airflow", "PostgreSQL", "Power BI"],
  },
  {
    slug: "ia-tradutor-libras",
    group: "other",
    title: "IA Tradutor de Libras",
    category: "Inteligência artificial",
    stack: ["Python", "OpenCV", "MediaPipe", "LSTM"],
    published: {
      codeUrl: "https://github.com/PedroSCL/IA_Tradutor_Libras",
      problem: "Protótipo de visão computacional e deep learning que reconhece gestos da Língua Brasileira de Sinais e os converte em texto e áudio.",
      takeaway: "O protótipo reconhece 11 sinais em tempo real.",
    },
  },
  {
    slug: "fixsi",
    group: "other",
    title: "Fixsi, marketplace de serviços",
    category: "Desenvolvimento",
    stack: ["TypeScript", "React", "Next.js", "PostgreSQL"],
    published: {
      codeUrl: "https://github.com/PedroSCL/Fixsi",
      problem: "Plataforma web acadêmica que conecta clientes a prestadores de serviço e locadores de equipamentos.",
      solution: "A plataforma reúne API REST, modelagem de banco de dados, autenticação e comunicação em tempo real.",
    },
  },
];

export function publishedProjects(group?: ProjectGroup) {
  return projects.filter((project): project is Project & { published: ProjectDetails } =>
    Boolean((!group || project.group === group) && project.published?.codeUrl.trim() && project.published.problem.trim()),
  );
}
