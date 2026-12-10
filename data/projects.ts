export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  stack: readonly string[];
  codeUrl: string;
  demoUrl?: string;
};

export const projects: readonly Project[] = [
  {
    slug: "data-engineering-pipeline",
    title: "Pipeline de engenharia de dados",
    category: "Engenharia de dados",
    description: "[PREENCHER] Descreva a origem dos dados, as transformações e como o pipeline é orquestrado.",
    stack: ["Python", "Pandas", "PostgreSQL", "Airflow", "Docker"],
    codeUrl: "",
  },
  {
    slug: "business-intelligence-dashboard",
    title: "Dashboard de Business Intelligence",
    category: "Business Intelligence",
    description: "[PREENCHER] Conte qual pergunta de negócio o painel responde e quais indicadores ele apresenta.",
    stack: ["Power BI", "SQL", "DAX", "Power Query"],
    codeUrl: "",
  },
  {
    slug: "data-quality-framework",
    title: "Framework de qualidade de dados",
    category: "Qualidade de dados",
    description: "[PREENCHER] Explique quais regras de qualidade são verificadas e como as falhas são registradas.",
    stack: ["Python", "Great Expectations", "PostgreSQL"],
    codeUrl: "",
  },
  {
    slug: "business-process-automation",
    title: "Automação de processos",
    category: "Desenvolvimento",
    description: "[PREENCHER] Apresente o processo automatizado e o papel da API no fluxo.",
    stack: ["n8n", "FastAPI", "Docker"],
    codeUrl: "",
  },
  {
    slug: "exploratory-data-analysis",
    title: "Análise exploratória de dados",
    category: "Análise de dados",
    description: "[PREENCHER] Identifique o conjunto de dados, a pergunta da análise e o que você observou.",
    stack: ["Python", "Pandas", "Seaborn", "Jupyter"],
    codeUrl: "",
  },
  {
    slug: "modern-data-warehouse",
    title: "Data warehouse moderno",
    category: "Engenharia de dados",
    description: "[PREENCHER] Explique como os modelos são organizados e de que forma são usados no BI.",
    stack: ["dbt", "Airflow", "PostgreSQL", "Power BI"],
    codeUrl: "",
  },
];
