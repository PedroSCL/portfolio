export const profile = {
  name: "Pedro Henrique da Silva Correia Lima",
  shortName: "Pedro Henrique",
  surname: "da Silva Correia Lima",
  headline: "Bacharel em Ciência da Computação · Dados, BI e Automação",
  location: "Brasília, DF",
  email: "pedrohenrique9353@gmail.com",
  linkedin: "https://www.linkedin.com/in/pedroscl/",
  github: "https://github.com/PedroSCL",
  resumePath: "/curriculo.pdf",
  aboutOpening: "Gosto de entender qual pergunta a análise precisa responder e conferir se os dados sustentam a resposta.",
  homeAbout: [
    "Sou bacharel em Ciência da Computação e trabalhei com dados de crédito para pessoa física no Banco do Brasil, na Diretoria Estratégica de Varejo.",
    "Desenvolvi pipelines ETL e consultas em SQL, tratei dados com Python e SAS Guide, criei painéis em Power BI integrando diferentes fontes e documentei fontes e regras de negócio. Antes de analisar, procuro entender qual pergunta o negócio quer responder e conferir se os dados sustentam a resposta.",
  ],
  about: [
    "No Banco do Brasil, apoiei análises de crédito para pessoa física sobre atração e retenção de clientes, rentabilização e relacionamento com clientes.",
    "No estágio, desenvolvi pipelines ETL e consultas SQL, tratei dados com Python e SAS Guide e criei painéis em Power BI integrando diferentes fontes. Também investiguei inconsistências e documentei fontes e regras de negócio.",
  ],
};

export const skills = [
  { title: "Dados e engenharia", items: ["Python", "PySpark", "Pipelines ETL", "SAS Guide", "Documentação de dados"] },
  { title: "Bancos de dados", items: ["SQL (MySQL, PostgreSQL)"] },
  { title: "Business Intelligence", items: ["Power BI", "Integração de fontes"] },
  { title: "Análise e IA", items: ["NLP", "Machine learning"] },
  { title: "Desenvolvimento", complementary: true, items: ["TypeScript", "React", "Next.js", "Node.js"] },
] as const;

export const timeline = [
  {
    title: "Experiência",
    entries: [
      {
        title: "Estagiário de dados",
        detail: "Banco do Brasil · Diretoria Estratégica de Varejo",
        period: "Abril de 2025 a dezembro de 2026",
        description: "Análise e preparação de dados de crédito para pessoa física, desenvolvimento de pipelines e painéis, validação e documentação de dados.",
      },
      {
        title: "Jovem aprendiz de suporte de TI",
        detail: "Gravia Perfilados",
        period: "Junho de 2024 a abril de 2025",
        description: "Atendimento a usuários pelo Help Desk e suporte ao ERP SAP.",
      },
    ],
  },
  {
    title: "Formação",
    entries: [
      {
        title: "Bacharelado em Ciência da Computação",
        detail: "Universidade Católica de Brasília (UCB)",
        period: "Concluído em dezembro de 2026",
      },
    ],
  },
] as const;
