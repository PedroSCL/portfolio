export const profile = {
  name: "Pedro Henrique da Silva Correia Lima",
  shortName: "Pedro Henrique",
  surname: "da Silva Correia Lima",
  headline: "Dados, crédito e desenvolvimento",
  email: "pedrohenrique9353@gmail.com",
  linkedin: "https://www.linkedin.com/in/pedroscl/",
  github: "https://github.com/PedroSCL",
  resumePath: "",
  photoPath: "/pedro.webp",
  about: [
    "No Banco do Brasil, trabalho com dados de crédito para pessoa física na Diretoria Estratégica de Varejo. Uso consultas e análises para apoiar decisões sobre atração e retenção de clientes, rentabilização e aproximação com o cliente.",
    "No dia a dia, uso SQL e Python para consultar e preparar dados. Também trabalho com pipelines ETL e Power BI. Fora do estágio, estudo como aplicar NLP e machine learning e desenvolvo aplicações full stack.",
  ],
};

export const skills = [
  { title: "Processamento e análise", items: ["Python", "Pipelines ETL", "SAS", "NLP", "Machine learning"] },
  { title: "Bancos de dados", items: ["SQL", "MySQL", "DB2", "PostgreSQL"] },
  { title: "Business Intelligence", items: ["Power BI"] },
  { title: "Desenvolvimento full stack", items: ["TypeScript", "React", "Next.js", "Node.js"] },
] as const;

export const timeline = [
  {
    title: "Estagiário de dados",
    detail: "Banco do Brasil · Diretoria Estratégica de Varejo",
    period: "Abril de 2025 – atual",
    description: "Apoio a estratégias de crédito para pessoa física, com foco em atração, retenção, rentabilização e aproximação com o cliente.",
  },
  {
    title: "Ciência da Computação",
    detail: "8º semestre",
    period: "Conclusão prevista para dezembro de 2026",
  },
  {
    title: "Jovem aprendiz de suporte de TI",
    period: "Experiência anterior",
  },
] as const;
