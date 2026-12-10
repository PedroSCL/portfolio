export const profile = {
  name: "Pedro Henrique da Silva Correia Lima",
  shortName: "Pedro Henrique",
  surname: "da Silva Correia Lima",
  headline: "Dados, BI e Desenvolvimento",
  intro: "Meu foco é organizar e validar dados para que possam ser analisados com confiança.",
  email: "pedrohenrique9353@gmail.com",
  linkedin: "https://www.linkedin.com/in/pedroscl/",
  github: "https://github.com/PedroSCL",
  resumePath: "",
  photoPath: "/pedro.webp",
  about: [
    "Busco oportunidades em engenharia de dados, BI, análise de dados e desenvolvimento. Gosto de olhar para o caminho inteiro: de onde os dados vêm, o que precisa ser conferido e como apresentar o que eles mostram.",
    "[PREENCHER] Conte como você começou na área e escolha um projeto ou aprendizado que ajude a entender seu jeito de trabalhar.",
  ],
};

export const skills = [
  { icon: "layers", title: "Dados", items: ["Python", "Pandas", "dbt", "Great Expectations"] },
  { icon: "database", title: "Banco de dados", items: ["SQL", "PostgreSQL"] },
  { icon: "chart", title: "BI", items: ["Power BI", "DAX", "Power Query", "Seaborn"] },
  { icon: "code", title: "Desenvolvimento", items: ["Python", "FastAPI", "n8n"] },
  { icon: "tools", title: "Ferramentas", items: ["Airflow", "Docker", "Jupyter"] },
] as const;

export const timeline = [
  { title: "Estágio", detail: "[PREENCHER] Cargo e empresa", period: "[PREENCHER] Período", description: "[PREENCHER] Descreva suas responsabilidades e as tecnologias que utilizou." },
  { title: "Ciência da Computação", detail: "[PREENCHER] Instituição", period: "[PREENCHER] Período", description: "[PREENCHER] Informe a situação da graduação e um tema ou projeto relevante." },
  { title: "Cursos", detail: "[PREENCHER] Curso e instituição", period: "[PREENCHER] Ano", description: "[PREENCHER] Liste cursos ou certificações relevantes para a vaga." },
];
