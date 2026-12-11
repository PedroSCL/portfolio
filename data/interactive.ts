import type { Metadata } from "next";
import { profile, timeline } from "./portfolio";
import { basePath, localPath } from "./site";

export const sectionIds = ["sobre", "atuacao", "carreira", "projetos", "tecnologias", "terminal", "contato"] as const;
export const navigationIds = ["sobre", "atuacao", "carreira", "projetos", "contato"] as const;
export type Locale = "pt" | "en";

type Messages = {
  lang: "pt-BR" | "en";
  description: string;
  positioning: string;
  intro: string;
  hero: {
    roles: [string, string, string];
    projects: string;
    scroll: string;
    pause: string;
    resume: string;
    chart: [string, string, string];
    caption: string;
  };
  quote: string;
  about: string[];
  work: { title: string; summary: string; description: string; stack: readonly string[] }[];
  career: readonly { title: string; detail: string; period: string; description?: string }[];
  carousel: { name: string; previous: string; next: string; browse: string; position: string };
  projectCopy: Record<string, { title: string; description: string; evidence: string }>;
  techLabels: string[];
  nav: [string, string, string, string, string, string, string];
  labels: {
    skip: string; menu: string; close: string; navigation: string; social: string; home: string;
    light: string; dark: string; language: string; resume: string; email: string; code: string;
    section: string; location: string; portrait: string; pending: string; github: string;
    terminal: string; contact: string; newTab: string;
  };
};

export const technologies = [
  ["Python", "PySpark", "ETL", "SAS Guide"],
  ["Power BI", "SQL"],
  ["NLP", "Machine learning"],
  ["TypeScript", "React", "Next.js", "Node.js"],
  ["MySQL", "PostgreSQL"],
] as const;

export const messages: Record<Locale, Messages> = {
  pt: {
    lang: "pt-BR",
    description: "Pedro Henrique da Silva Correia Lima, bacharel em Ciência da Computação com experiência em dados de crédito, SQL, Python, pipelines ETL e Power BI.",
    positioning: "Análise de dados, BI e engenharia de dados",
    intro: "Bacharel em Ciência da Computação, com experiência em dados de crédito para pessoa física no Banco do Brasil.",
    hero: {
      roles: ["Análise de dados", "Business Intelligence", "Engenharia de dados"],
      projects: "Ver projetos",
      scroll: "Sobre mim",
      pause: "Pausar alternância de áreas",
      resume: "Retomar alternância de áreas",
      chart: ["Origem", "Tratamento", "Análise"],
      caption: "Fluxo conceitual de dados",
    },
    quote: profile.aboutOpening,
    about: [
      "Sou bacharel em Ciência da Computação pela Universidade Católica de Brasília. No Banco do Brasil, trabalhei na Diretoria Estratégica de Varejo com dados de crédito para pessoa física.",
      ...profile.about,
    ],
    work: [
      { title: "Dados e engenharia", summary: "Preparo e validação de dados para análise.", description: "No Banco do Brasil, desenvolvi pipelines ETL e consultas SQL, tratei dados com Python e SAS Guide, investiguei inconsistências e documentei fontes e regras de negócio.", stack: ["Python", "PySpark", "SQL", "ETL", "SAS Guide"] },
      { title: "Business Intelligence", summary: "Painéis que reúnem dados de diferentes fontes.", description: "Criei painéis em Power BI para apoiar análises de atração e retenção de clientes, rentabilização e relacionamento no contexto de crédito para pessoa física.", stack: ["Power BI", "SQL"] },
      { title: "Desenvolvimento e IA", summary: "Aplicações web e protótipos de visão computacional.", description: "No Fixsi, trabalhei com API REST, modelagem de banco de dados, autenticação e comunicação em tempo real. Também desenvolvi um protótipo que reconhece gestos de Libras usando visão computacional e deep learning.", stack: ["TypeScript", "React", "Next.js", "Node.js", "Python", "OpenCV", "MediaPipe", "LSTM"] },
    ],
    career: [...timeline[0].entries, ...timeline[1].entries],
    carousel: { name: "Projetos publicados", previous: "Projeto anterior", next: "Próximo projeto", browse: "Use as setas do teclado ou deslize para navegar.", position: "Projeto {current} de {total}" },
    projectCopy: {},
    techLabels: ["Dados e engenharia", "Análise de dados e BI", "Inteligência artificial", "Desenvolvimento", "Bancos de dados"],
    nav: ["Sobre", "O que eu faço", "Carreira", "Projetos", "Tecnologias", "Terminal", "Contato"],
    labels: {
      skip: "Pular para o conteúdo", menu: "Menu", close: "Fechar", navigation: "Navegação principal", social: "Redes e e-mail", home: "Ir ao início",
      light: "Modo claro", dark: "Modo escuro", language: "Read this portfolio in English", resume: "Baixar currículo (PDF)", email: "Enviar e-mail",
      code: "Código no GitHub", section: "Seções do portfólio", location: "Brasília, DF", portrait: "Retrato de Pedro Henrique",
      pending: "Estou preparando os primeiros projetos de dados para publicar no GitHub.", github: "Ver meu perfil no GitHub",
      terminal: "Prefere a linha de comando?", contact: "Busco oportunidades em engenharia de dados, análise de dados, Business Intelligence e desenvolvimento.",
      newTab: "abre em nova aba",
    },
  },
  en: {
    lang: "en",
    description: "Pedro Henrique da Silva Correia Lima is a Computer Science graduate with experience in consumer credit data, SQL, Python, ETL pipelines, and Power BI.",
    positioning: "Data Analytics, BI, and Data Engineering",
    intro: "Computer Science graduate with experience working with consumer credit data at Banco do Brasil.",
    hero: {
      roles: ["Data Analytics", "Business Intelligence", "Data Engineering"],
      projects: "View projects",
      scroll: "About me",
      pause: "Pause rotating roles",
      resume: "Resume rotating roles",
      chart: ["Source", "Processing", "Analysis"],
      caption: "Conceptual data workflow",
    },
    quote: "I like to start with the question the analysis needs to answer and check whether the data supports the answer.",
    about: [
      "I earned a bachelor’s degree in Computer Science from the Catholic University of Brasília. At Banco do Brasil, I worked with consumer credit data in the Retail Strategy Division.",
      "I supported consumer credit analysis focused on customer acquisition, retention, profitability, and customer relationships.",
      "During my internship, I built ETL pipelines and SQL queries, processed data with Python and SAS Guide, and built Power BI dashboards that brought together several sources. I also investigated inconsistencies and documented data sources and business rules.",
    ],
    work: [
      { title: "Data engineering", summary: "Preparing and validating data for analysis.", description: "At Banco do Brasil, I built ETL pipelines and SQL queries, processed data with Python and SAS Guide, investigated inconsistencies, and documented data sources and business rules.", stack: ["Python", "PySpark", "SQL", "ETL", "SAS Guide"] },
      { title: "Business Intelligence", summary: "Dashboards that bring together data from multiple sources.", description: "I built Power BI dashboards to support analysis of customer acquisition, retention, profitability, and customer relationships in consumer credit.", stack: ["Power BI", "SQL"] },
      { title: "Software development and AI", summary: "Web applications and computer vision prototypes.", description: "On Fixsi, I worked with a REST API, database modeling, authentication, and real-time communication. I also built a prototype that uses computer vision and deep learning to recognize Brazilian Sign Language gestures.", stack: ["TypeScript", "React", "Next.js", "Node.js", "Python", "OpenCV", "MediaPipe", "LSTM"] },
    ],
    career: [
      { title: "Data Intern", detail: "Banco do Brasil · Retail Strategy Division", period: "April 2025 to December 2026", description: "Analyzed and prepared consumer credit data, built ETL pipelines and dashboards, investigated inconsistencies, and documented data sources and business rules." },
      { title: "IT Support Apprentice", detail: "Gravia Perfilados", period: "June 2024 to April 2025", description: "Help desk support for users and support for the SAP ERP." },
      { title: "Bachelor’s degree in Computer Science", detail: "Catholic University of Brasília (UCB)", period: "Completed in December 2026" },
    ],
    carousel: { name: "Published projects", previous: "Previous project", next: "Next project", browse: "Use the arrow keys or swipe to browse.", position: "Project {current} of {total}" },
    projectCopy: {
      "ia-tradutor-libras": { title: "Libras AI Translator", description: "A computer vision and deep learning prototype that converts Brazilian Sign Language gestures into text and audio.", evidence: "Recognizes 11 signs in real time." },
      fixsi: { title: "Fixsi, a services marketplace", description: "An academic web platform connecting customers with service providers and equipment rental companies.", evidence: "REST API, database modeling, authentication, and real-time communication." },
    },
    techLabels: ["Data engineering", "Data analytics and BI", "Artificial intelligence", "Software development", "Databases"],
    nav: ["About", "What I do", "Career", "Projects", "Technologies", "Terminal", "Contact"],
    labels: {
      skip: "Skip to content", menu: "Menu", close: "Close", navigation: "Main navigation", social: "Social links and email", home: "Go to the homepage",
      light: "Light mode", dark: "Dark mode", language: "Ler este portfólio em português", resume: "Download résumé (PDF)", email: "Send an email",
      code: "Source code on GitHub", section: "Portfolio sections", location: "Brasília, Brazil", portrait: "Portrait of Pedro Henrique",
      pending: "I’m preparing my first data projects for publication on GitHub.", github: "Visit my GitHub profile",
      terminal: "Prefer the command line?", contact: "I’m looking for opportunities in data engineering, data analytics, business intelligence, and software development.",
      newTab: "opens in a new tab",
    },
  },
};

export function languageLink(locale: Locale) {
  return locale === "pt" ? localPath("/en/") : localPath("/?lang=pt");
}

export function foundationMetadata(locale: Locale): Metadata {
  const site = (process.env.SITE_URL || "https://pedroscl-portfolio.vercel.app").replace(/\/$/, "");
  const canonical = locale === "pt" ? `${site}/` : `${site}/en/`;
  const copy = messages[locale];
  const title = `${profile.name} | ${copy.positioning}`;
  const image = { url: `${site}/og.png`, width: 1200, height: 630, alt: title };
  return {
    title, description: copy.description,
    alternates: { canonical, languages: { "pt-BR": `${site}/`, en: `${site}/en/`, "x-default": `${site}/` } },
    openGraph: { type: "website", locale: locale === "pt" ? "pt_BR" : "en_US", url: canonical, title, description: copy.description, images: [image] },
    twitter: { card: "summary_large_image", title, description: copy.description, images: [{ url: image.url, alt: title }] },
  };
}

export const restoreLanguage = `try {
  const root = ${JSON.stringify(basePath + "/")};
  const location = window.location;
  const storage = window.localStorage;
  if (location.pathname === root + "en/") storage.setItem("portfolio-language", "en");
  if (location.pathname === root) {
    if (new URLSearchParams(location.search).get("lang") === "pt") storage.setItem("portfolio-language", "pt");
    else if (storage.getItem("portfolio-language") === "en") location.replace(root + "en/" + location.hash);
  }
} catch {}`;
