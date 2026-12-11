type ProjectDetails = {
  codeUrl: string;
  problem: string;
  data?: string;
  solution?: string;
  takeaway: string;
  cover?: { src: string; alt: string };
  demoUrl?: string;
  year?: number;
  status?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  stack: readonly string[];
  published?: ProjectDetails;
};

export const projects: readonly Project[] = [
  {
    slug: "data-engineering-pipeline",
    title: "Pipeline de engenharia de dados",
    category: "Engenharia de dados",
    stack: ["Python", "Pandas", "PostgreSQL", "Airflow", "Docker"],
  },
  {
    slug: "business-intelligence-dashboard",
    title: "Dashboard de Business Intelligence",
    category: "Business Intelligence",
    stack: ["Power BI", "SQL", "DAX", "Power Query"],
  },
  {
    slug: "data-quality-framework",
    title: "Framework de qualidade de dados",
    category: "Qualidade de dados",
    stack: ["Python", "Great Expectations", "PostgreSQL"],
  },
  {
    slug: "business-process-automation",
    title: "Automação de processos",
    category: "Desenvolvimento",
    stack: ["n8n", "FastAPI", "Docker"],
  },
  {
    slug: "exploratory-data-analysis",
    title: "Análise exploratória de dados",
    category: "Análise de dados",
    stack: ["Python", "Pandas", "Seaborn", "Jupyter"],
  },
  {
    slug: "modern-data-warehouse",
    title: "Data warehouse moderno",
    category: "Engenharia de dados",
    stack: ["dbt", "Airflow", "PostgreSQL", "Power BI"],
  },
];

export function isPublished(project: Project): project is Project & { published: ProjectDetails } {
  return Boolean(project.published?.codeUrl.trim() && project.published.problem.trim() && project.published.takeaway.trim());
}
