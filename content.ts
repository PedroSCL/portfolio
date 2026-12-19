// Todo o texto do site fica aqui. Edite à vontade: a página só lê este arquivo.

export const links = {
  email: "pedrohenrique9353@gmail.com",
  linkedin: "https://www.linkedin.com/in/pedroscl/",
  github: "https://github.com/PedroSCL",
  resume: "/curriculo.pdf",
};

export type Locale = "pt" | "en";

type Job = { when: string; role: string; where: string; text: string };
type Project = { name: string; url: string; text: string; stack: string };

type Copy = {
  lang: string;
  title: string;
  description: string;
  name: string;
  intro: string[];
  linkLabels: { email: string; resume: string; other: string; otherHref: string };
  nowTitle: string;
  nowUpdated: string;
  now: string[];
  workTitle: string;
  jobs: Job[];
  projectsTitle: string;
  projectsNote: string;
  projects: Project[];
  toolsTitle: string;
  tools: { label: string; items: string }[];
  educationTitle: string;
  education: string;
  footer: string;
};

export const copy: Record<Locale, Copy> = {
  pt: {
    lang: "pt-BR",
    title: "Pedro Henrique — dados",
    description:
      "Pedro Henrique, de Brasília. Trabalho com dados: SQL, Python e Power BI. Passei um ano e meio no Banco do Brasil analisando crédito para pessoa física.",
    name: "Pedro Henrique",
    intro: [
      "Oi! Sou o Pedro, de Brasília. Me formei em Ciência da Computação na UCB e trabalho com dados.",
      "Passei os últimos vinte meses como estagiário no Banco do Brasil, na Diretoria Estratégica de Varejo, mexendo com dados de crédito para pessoa física: muita consulta SQL, tratamento em Python e SAS, e painéis em Power BI para o pessoal de negócio acompanhar captação, retenção e rentabilidade de clientes.",
      "A parte que eu mais gostei foi a que vinha antes do painel: descobrir de onde cada número vinha, por que duas bases não batiam e deixar isso documentado para o próximo. Por isso agora estou indo para o lado de engenharia de dados.",
    ],
    linkLabels: { email: "e-mail", resume: "currículo (PDF)", other: "English", otherHref: "/en/" },
    nowTitle: "Agora",
    nowUpdated: "dezembro de 2026",
    now: [
      "Procurando vaga de analista ou engenheiro de dados júnior, em Brasília ou remoto.",
      "Estudando PySpark e Databricks (Community Edition) e montando um lakehouse pequeno com dados públicos para praticar.",
    ],
    workTitle: "Onde trabalhei",
    jobs: [
      {
        when: "abr 2025 – dez 2026",
        role: "Estagiário de dados",
        where: "Banco do Brasil, Diretoria Estratégica de Varejo",
        text: "Pipelines ETL e consultas SQL sobre a base de crédito PF, tratamento com Python e SAS Guide, painéis em Power BI juntando fontes diferentes. Também fui atrás de inconsistências entre bases e documentei fontes e regras de negócio.",
      },
      {
        when: "jun 2024 – abr 2025",
        role: "Jovem aprendiz, suporte de TI",
        where: "Gravia Perfilados",
        text: "Help desk e suporte aos usuários do SAP.",
      },
    ],
    projectsTitle: "Projetos",
    projectsNote:
      "Os projetos de dados do banco não podem sair de lá, então os que estão aqui são da faculdade. Os de dados com código aberto estão a caminho.",
    projects: [
      {
        name: "Tradutor de Libras",
        url: "https://github.com/PedroSCL/IA_Tradutor_Libras",
        text: "Reconhece 11 sinais de Libras pela webcam, em tempo real, e transforma em texto e áudio. MediaPipe extrai os pontos da mão e uma LSTM classifica a sequência.",
        stack: "Python, OpenCV, MediaPipe, LSTM",
      },
      {
        name: "Fixsi",
        url: "https://github.com/PedroSCL/Fixsi",
        text: "Marketplace que liga clientes a prestadores de serviço e a quem aluga equipamento. Tem API REST, banco modelado do zero, autenticação e chat em tempo real.",
        stack: "TypeScript, React, Next.js, PostgreSQL",
      },
    ],
    toolsTitle: "Ferramentas",
    tools: [
      { label: "Uso no dia a dia", items: "SQL, Python (pandas), Power BI, SAS Guide" },
      { label: "Estudando", items: "PySpark, Databricks, Delta Lake, dbt, Airflow" },
      { label: "Já usei em projetos", items: "PostgreSQL, MySQL, TypeScript, React, Next.js, Node.js" },
    ],
    educationTitle: "Formação",
    education: "Bacharelado em Ciência da Computação, Universidade Católica de Brasília, concluído em 2026.",
    footer: "Atualizado em dezembro de 2026.",
  },
  en: {
    lang: "en",
    title: "Pedro Henrique — data",
    description:
      "Pedro Henrique, from Brasília, Brazil. I work with data: SQL, Python and Power BI. I spent a year and a half at Banco do Brasil analysing consumer credit.",
    name: "Pedro Henrique",
    intro: [
      "Hi! I'm Pedro, from Brasília, Brazil. I have a degree in Computer Science from UCB and I work with data.",
      "For the last twenty months I was a data intern at Banco do Brasil, in the retail strategy team, working with consumer credit data: lots of SQL, cleaning data in Python and SAS, and Power BI dashboards that the business side used to follow customer acquisition, retention and profitability.",
      "The part I liked most came before the dashboard: finding out where each number came from, why two tables didn't match, and writing it down for the next person. That's why I'm moving towards data engineering.",
    ],
    linkLabels: { email: "email", resume: "résumé (PDF, Portuguese)", other: "Português", otherHref: "/" },
    nowTitle: "Now",
    nowUpdated: "December 2026",
    now: [
      "Looking for a junior data analyst or data engineer role, in Brasília or remote.",
      "Learning PySpark and Databricks (Community Edition) by building a small lakehouse on Brazilian open data.",
    ],
    workTitle: "Work",
    jobs: [
      {
        when: "Apr 2025 – Dec 2026",
        role: "Data intern",
        where: "Banco do Brasil, Retail Strategy",
        text: "ETL pipelines and SQL over the consumer credit base, data prep in Python and SAS Guide, Power BI dashboards combining different sources. I also tracked down mismatches between tables and documented sources and business rules.",
      },
      {
        when: "Jun 2024 – Apr 2025",
        role: "IT support apprentice",
        where: "Gravia Perfilados",
        text: "Help desk and SAP user support.",
      },
    ],
    projectsTitle: "Projects",
    projectsNote:
      "The data work from the bank can't leave the bank, so the projects here are from university. Open-source data projects are on the way.",
    projects: [
      {
        name: "Libras translator",
        url: "https://github.com/PedroSCL/IA_Tradutor_Libras",
        text: "Recognises 11 signs of Brazilian Sign Language from a webcam in real time and turns them into text and speech. MediaPipe extracts hand landmarks and an LSTM classifies the sequence.",
        stack: "Python, OpenCV, MediaPipe, LSTM",
      },
      {
        name: "Fixsi",
        url: "https://github.com/PedroSCL/Fixsi",
        text: "A marketplace connecting customers with service providers and equipment rentals. It has a REST API, a database modelled from scratch, authentication and real-time chat.",
        stack: "TypeScript, React, Next.js, PostgreSQL",
      },
    ],
    toolsTitle: "Tools",
    tools: [
      { label: "Day to day", items: "SQL, Python (pandas), Power BI, SAS Guide" },
      { label: "Learning", items: "PySpark, Databricks, Delta Lake, dbt, Airflow" },
      { label: "Used in projects", items: "PostgreSQL, MySQL, TypeScript, React, Next.js, Node.js" },
    ],
    educationTitle: "Education",
    education: "BSc in Computer Science, Universidade Católica de Brasília, 2026.",
    footer: "Last updated December 2026.",
  },
};
