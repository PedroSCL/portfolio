// Todo o texto do site fica aqui. Edite à vontade: a página só lê este arquivo.
// Trechos entre [[ e ]] aparecem com marca-texto laranja.

export const links = {
  email: "pedrohenrique9353@gmail.com",
  linkedin: "https://www.linkedin.com/in/pedroscl/",
  github: "https://github.com/PedroSCL",
  resume: "/curriculo.pdf",
};

export type Locale = "pt" | "en";

// "art" escolhe a ilustração do cartão: gráfico da cota, mão, print do Fixsi, conversa ou automações.
type Project = {
  art: "ceap" | "hand" | "fixsi" | "chat" | "zaps";
  name: string;
  tagline: string;
  status?: string;
  text: string[];
  stack: string;
  code?: string;
  demo?: string;
};

// Cada rodada mostra duas tabelas. "wrong" é a linha errada da segunda, contando do zero.
type Round = { ask: string; left: [string, string][]; right: [string, string][]; wrong: number; answer: string };

export type Copy = {
  lang: string;
  title: string;
  description: string;
  greeting: string;
  name: string;
  role: string;
  photo: { caption: string; back: string; hint: string };
  pen: { on: string; off: string; clear: string };
  darkMode: string;
  other: { label: string; href: string };
  tabs: { about: string; work: string; projects: string; tools: string };
  aboutTitle: string;
  intro: string[];
  facts: { label: string; value: string }[];
  workTitle: string;
  bank: {
    role: string;
    place: string;
    dates: string;
    text: string;
    restTitle: string;
    rest: string[];
    // Projeto de destaque, mostrado depois das atividades.
    flowTitle: string;
    flowIntro: string;
    flow: string[];
    result: string;
  };
  job: { role: string; place: string; dates: string; text: string };
  educationTitle: string;
  education: { role: string; place: string; dates: string };
  projectsTitle: string;
  projectsNote: string;
  projects: Project[];
  openCard: string;
  closeCard: string;
  codeLink: string;
  demoLink: string;
  ceap: {
    question: string;
    options: string[];
    right: string;
    wrong: string;
    reveal: string;
    unit: string;
    // "option" liga a barra à alternativa escolhida, contando do zero.
    bars: { label: string; value: number; option?: number }[];
    source: string;
  };
  toolsTitle: string;
  toolsHint: string;
  tools: { label: string; items: { name: string; where: string }[] }[];
  game: {
    title: string;
    intro: string;
    leftName: string;
    rightName: string;
    colId: string;
    colValue: string;
    fake: string;
    miss: string;
    next: string;
    again: string;
    rounds: Round[];
  };
  contact: { label: string; email: string; copy: string; copied: string; resume: string };
};

export const copy: Record<Locale, Copy> = {
  pt: {
    lang: "pt-BR",
    title: "Pedro Henrique | Engenharia e análise de dados",
    description:
      "Pedro Henrique, bacharel em Ciência da Computação em Brasília, com experiência em dados no Banco do Brasil. Busca vaga júnior de engenharia ou análise de dados.",
    greeting: "Olá, meu nome é",
    name: "Pedro Henrique",
    role: "Engenharia e análise de dados",
    photo: { caption: "Brasília, 2026", back: "Obrigado pela visita. Fico à disposição para conversar.", hint: "Virar a foto" },
    pen: { on: "Anotar na folha", off: "Guardar a caneta", clear: "Apagar" },
    darkMode: "Modo escuro",
    other: { label: "English", href: "/en/" },
    tabs: { about: "Perfil", work: "Experiência", projects: "Projetos", tools: "Competências" },
    aboutTitle: "Perfil",
    intro: [
      "Sou bacharel em Ciência da Computação pela Universidade Católica de Brasília, com 1 ano e 8 meses de experiência em dados no Banco do Brasil, na Diretoria Estratégica de Varejo.",
      "Meu foco é engenharia de dados: [[reunir informações de fontes diferentes, verificar se estão corretas e entregá-las prontas para análise]]. Também tenho experiência na etapa seguinte, com consultas, indicadores e painéis.",
      "Comecei em tecnologia pelo suporte técnico, no atendimento direto a quem usava os sistemas. Hoje estudo processamento distribuído com PySpark e busco uma posição júnior em engenharia ou análise de dados.",
    ],
    facts: [
      { label: "Localização", value: "Brasília, DF" },
      { label: "Disponibilidade", value: "Vaga júnior, em Brasília ou remota" },
      { label: "Formação", value: "Ciência da Computação, UCB, 2026" },
      { label: "Idiomas", value: "Português e inglês (intermediário/avançado)" },
      { label: "Em estudo", value: "PySpark, Delta Lake e Databricks" },
    ],
    workTitle: "Experiência profissional",
    bank: {
      role: "Estagiário de dados",
      place: "Banco do Brasil, Diretoria Estratégica de Varejo",
      dates: "abr 2025 a dez 2026",
      text: "Trabalhei com dados de crédito para pessoa física: ETL, consultas SQL, painéis e automação de processos.",
      restTitle: "Principais atividades",
      rest: [
        "Painéis em Power BI para gestores, assessores e executivos, alguns disponíveis para toda a Diretoria de Varejo.",
        "ETL em SQL, Python e SAS Guide para integrar as fontes de crédito.",
        "Automação de tarefas manuais, que passaram de minutos para segundos.",
        "Documentação da origem e das regras de cada indicador.",
      ],
      flowTitle: "Projeto de destaque: mensageria automática de convênios",
      flowIntro: "Quando um convênio obtinha uma condição melhor, o gerente de cada cliente precisava saber. Desenvolvi o processo que faz esse aviso automaticamente.",
      flow: [
        "Um convênio obtém taxa ou prazo melhor",
        "O processo identifica os clientes vinculados",
        "Localiza a agência de cada cliente",
        "Envia o e-mail ao gerente responsável",
      ],
      result: "O projeto teve impacto direto nos resultados do banco: [[aumentaram os contatos com clientes e o volume de crédito liberado]].",
    },
    job: {
      role: "Jovem aprendiz, suporte de TI",
      place: "Gravia Perfilados",
      dates: "jun 2024 a abr 2025",
      text: "Prestei suporte por telefone e help desk, inclusive a usuários do SAP, e organizei bancos de dados e registros internos.",
    },
    educationTitle: "Formação",
    education: {
      role: "Bacharelado em Ciência da Computação",
      place: "Universidade Católica de Brasília",
      dates: "concluído em dez 2026",
    },
    projectsTitle: "Projetos",
    projectsNote: "Projetos pessoais e acadêmicos. O trabalho feito no banco é interno e não pode ser publicado.",
    projects: [
      {
        art: "ceap",
        name: "Lakehouse da cota parlamentar",
        status: "Em andamento",
        tagline: "Gastos da cota dos deputados federais, a partir dos dados abertos da Câmara",
        text: [
          "A Câmara publica um arquivo por ano com cada despesa paga pela cota. O de 2024 tem 232.926 linhas.",
          "A camada bronze guarda os arquivos originais, separados por data de coleta, porque a Câmara atualiza todos eles diariamente. As camadas prata e ouro, em PySpark e Delta Lake, são as próximas etapas.",
        ],
        stack: "Python, PySpark, Delta Lake, Databricks",
      },
      {
        art: "hand",
        name: "Tradutor de Libras",
        tagline: "Reconhecimento de sinais pela webcam, com resposta em áudio",
        text: [
          "Reconhece 11 sinais: abacaxi, ajuda, amarelo, cachorro, casa, cinco, desculpa, obrigado, precisar, sapo e vacina.",
          "O MediaPipe marca os pontos do corpo e das mãos, e um modelo Extra Trees, com 300 árvores de decisão, classifica o sinal. A demo roda no navegador, e o vídeo não sai do aparelho.",
          "A primeira versão marcava 99% de acurácia, mas parte do acerto vinha do cenário da gravação. Em sessões que ela nunca tinha visto, o resultado caiu para 80%. Com novos atributos e novo treino, a versão atual chega a 98% nesse mesmo teste.",
          "O treino usou 770 sequências: 699 gravações próprias e 71 vídeos da base MINDS-Libras, da UFMG. Com outras pessoas, foram medidos só 4 dos 11 sinais, com 85,9% de acerto.",
        ],
        stack: "Python, scikit-learn, pandas, MediaPipe, OpenCV, JavaScript",
        code: "https://github.com/PedroSCL/IA_Tradutor_Libras",
        demo: "https://pedroscl.github.io/IA_Tradutor_Libras/",
      },
      {
        art: "fixsi",
        name: "Fixsi",
        tagline: "Plataforma para contratar profissionais e alugar equipamentos",
        text: [
          "O cliente escolhe uma data livre na agenda do profissional e negocia o preço pelo chat, com proposta e contraproposta.",
          "O chat funciona em tempo real, com Socket.IO. Esta versão não inclui pagamento. Projeto acadêmico.",
        ],
        stack: "TypeScript, Next.js, Fastify, PostgreSQL, Prisma",
        code: "https://github.com/PedroSCL/Fixsi",
        demo: "https://fixsi-web-nbvh.vercel.app/",
      },
      {
        art: "chat",
        name: "Veltis",
        status: "Em desenvolvimento",
        tagline: "Atendimento de empresas pelo WhatsApp com IA",
        text: [
          "A IA responde ao cliente, registra pedidos de orçamento e transfere a conversa para uma pessoa quando solicitado.",
          "O sistema atende várias empresas, e o banco isola os dados de cada uma por linha (RLS).",
        ],
        stack: "TypeScript, PostgreSQL, Supabase, Docker",
      },
      {
        art: "zaps",
        name: "Doce Ponto",
        tagline: "Cinco automações para gestão de pedidos",
        text: [
          "Cada pedido entra por um formulário e aciona o registro, a produção, a entrega e as notificações. Projeto acadêmico, feito em dupla.",
        ],
        stack: "Zapier, Google Forms, Google Sheets",
      },
    ],
    openCard: "Ver detalhes",
    closeCard: "Fechar",
    codeLink: "Ver código",
    demoLink: "Acessar o site",
    ceap: {
      question: "Em 2024, os deputados usaram R$ 250 milhões da cota. Qual foi a maior despesa?",
      options: ["Passagem aérea", "Combustível", "Aluguel de veículo", "Divulgação do mandato"],
      right: "Correto.",
      wrong: "Não foi essa.",
      reveal: "A divulgação do mandato somou R$ 100 milhões, 40% do total.",
      unit: "Em milhões de reais",
      bars: [
        { label: "Divulgação do mandato", value: 100.1, option: 3 },
        { label: "Aluguel de veículo", value: 42.2, option: 2 },
        { label: "Passagem aérea", value: 42.0, option: 0 },
        { label: "Escritório de apoio", value: 32.5 },
        { label: "Combustível", value: 22.2, option: 1 },
        { label: "Demais despesas", value: 11.3 },
      ],
      source: "Valor líquido, já com estornos. Dados Abertos da Câmara, arquivo de 2024 obtido em 19/12/2026.",
    },
    toolsTitle: "Competências técnicas",
    toolsHint: "Selecione uma ferramenta para ver onde foi usada.",
    tools: [
      {
        label: "Experiência profissional",
        items: [
          { name: "SQL", where: "Construção de bases de crédito, validação de números e investigação de divergências entre relatórios." },
          { name: "Python", where: "Tratamento de dados com pandas no Banco do Brasil. Também usado no Tradutor de Libras." },
          { name: "Power BI", where: "Painéis e indicadores da Diretoria de Varejo." },
          { name: "SAS Guide", where: "ETL das fontes de crédito para pessoa física." },
          { name: "MySQL", where: "Banco de dados das consultas feitas no estágio." },
        ],
      },
      {
        label: "Projetos",
        items: [
          { name: "PostgreSQL", where: "Banco de dados do Fixsi e do Veltis." },
          { name: "TypeScript", where: "Fixsi, Veltis e este site." },
          { name: "Next.js", where: "Interface web do Fixsi e este site." },
          { name: "Node.js", where: "API do Fixsi, com Fastify." },
          { name: "scikit-learn", where: "Treino e avaliação do modelo do Tradutor de Libras." },
          { name: "Docker", where: "Ambiente do Veltis." },
          { name: "Zapier", where: "As cinco automações do Doce Ponto." },
        ],
      },
      {
        label: "Em estudo",
        items: [
          { name: "PySpark", where: "Limpeza e transformação dos dados da cota parlamentar." },
          { name: "Delta Lake", where: "Formato das tabelas do lakehouse." },
          { name: "Databricks", where: "Plataforma em que o lakehouse vai rodar." },
        ],
      },
    ],
    game: {
      title: "Validação de dados na prática",
      intro: "Três divergências comuns entre duas bases. Selecione, na segunda tabela, a linha que causa o problema.",
      leftName: "Sistema",
      rightName: "Planilha",
      colId: "Contrato",
      colValue: "Valor",
      fake: "Contratos fictícios.",
      miss: "Essa linha está correta nas duas bases.",
      next: "Próximo caso",
      again: "Recomeçar",
      rounds: [
        {
          ask: "O sistema soma 4.990, e a planilha, 7.290.",
          left: [["1041", "1.200"], ["1042", "850"], ["1043", "2.300"], ["1044", "640"]],
          right: [["1041", "1.200"], ["1042", "850"], ["1043", "2.300"], ["1043", "2.300"], ["1044", "640"]],
          wrong: 3,
          answer: "O contrato 1043 está duplicado. A causa mais comum é um JOIN com uma tabela que tem mais de uma linha por contrato.",
        },
        {
          ask: "A diferença entre os totais é de 90 reais.",
          left: [["2207", "3.180"], ["2208", "1.540"], ["2209", "975"], ["2210", "2.060"]],
          right: [["2207", "3.180"], ["2208", "1.450"], ["2209", "975"], ["2210", "2.060"]],
          wrong: 1,
          answer: "1.540 foi digitado como 1.450. Diferença múltipla de 9 costuma indicar dígitos invertidos.",
        },
        {
          ask: "Os totais são iguais, mas o JOIN por contrato retorna 3 das 4 linhas.",
          left: [["03115", "720"], ["13116", "1.310"], ["23117", "480"], ["33118", "2.900"]],
          right: [["3115", "720"], ["13116", "1.310"], ["23117", "480"], ["33118", "2.900"]],
          wrong: 0,
          answer: "O Excel removeu o zero à esquerda. Como texto, 03115 e 3115 são diferentes, e o JOIN não encontra o par.",
        },
      ],
    },
    contact: { label: "Contato", email: "E-mail", copy: "Copiar", copied: "Copiado", resume: "Currículo" },
  },

  en: {
    lang: "en",
    title: "Pedro Henrique | Data engineering and analytics",
    description:
      "Pedro Henrique, Computer Science graduate in Brasília, Brazil, with data experience at Banco do Brasil. Looking for a junior data engineering or analytics role.",
    greeting: "Hello, my name is",
    name: "Pedro Henrique",
    role: "Data engineering and analytics",
    photo: { caption: "Brasília, 2026", back: "Thank you for visiting. I'd be glad to talk.", hint: "Flip the photo" },
    pen: { on: "Write on the page", off: "Put the pen away", clear: "Erase" },
    darkMode: "Dark mode",
    other: { label: "Português", href: "/" },
    tabs: { about: "Profile", work: "Experience", projects: "Projects", tools: "Skills" },
    aboutTitle: "Profile",
    intro: [
      "I hold a bachelor's degree in Computer Science from the Catholic University of Brasília and have 1 year and 8 months of data experience at Banco do Brasil, one of the largest banks in Brazil, in its Retail Strategy division.",
      "My focus is data engineering: [[bringing together information from different sources, checking that it is correct and delivering it ready for analysis]]. I also have experience with the next step: queries, metrics and dashboards.",
      "I started out in technical support, working directly with the people who used the systems. I am now studying distributed processing with PySpark and looking for a junior role in data engineering or analytics.",
    ],
    facts: [
      { label: "Location", value: "Brasília, Brazil" },
      { label: "Availability", value: "Junior role, in Brasília or remote" },
      { label: "Education", value: "Computer Science, UCB, 2026" },
      { label: "Languages", value: "Portuguese and English (intermediate/advanced)" },
      { label: "Studying", value: "PySpark, Delta Lake and Databricks" },
    ],
    workTitle: "Professional experience",
    bank: {
      role: "Data intern",
      place: "Banco do Brasil, Retail Strategy division",
      dates: "Apr 2025 to Dec 2026",
      text: "I worked with consumer credit data: ETL, SQL queries, dashboards and process automation.",
      restTitle: "Main activities",
      rest: [
        "Power BI dashboards for managers, advisors and executives, some available to the whole Retail division.",
        "ETL in SQL, Python and SAS Guide to integrate the credit sources.",
        "Automation of manual tasks, cut from minutes to seconds.",
        "Documentation of the source and rules behind each metric.",
      ],
      flowTitle: "Featured project: automated partner messaging",
      flowIntro: "When a partner organisation got better terms, each customer's manager needed to know. I built the process that sends this notice automatically.",
      flow: [
        "A partner organisation gets a better rate or term",
        "The process identifies its customers",
        "It looks up each customer's branch",
        "It emails the manager in charge",
      ],
      result: "The project had a direct impact on the bank's results: [[customer contacts and the volume of credit granted both increased]].",
    },
    job: {
      role: "IT support apprentice",
      place: "Gravia Perfilados",
      dates: "Jun 2024 to Apr 2025",
      text: "I provided phone and help desk support, including to SAP users, and organised internal databases and records.",
    },
    educationTitle: "Education",
    education: {
      role: "Bachelor's degree in Computer Science",
      place: "Catholic University of Brasília",
      dates: "completed Dec 2026",
    },
    projectsTitle: "Projects",
    projectsNote: "Personal and academic projects. The work done at the bank is internal and cannot be published.",
    projects: [
      {
        art: "ceap",
        name: "Parliamentary allowance lakehouse",
        status: "In progress",
        tagline: "What Brazil's federal deputies spend, from the Chamber's open data",
        text: [
          "The Chamber of Deputies publishes one file per year with every expense paid from the allowance. The 2024 file has 232,926 rows.",
          "The bronze layer stores the original files, split by collection date, because the Chamber updates all of them daily. The silver and gold layers, in PySpark and Delta Lake, are the next steps.",
        ],
        stack: "Python, PySpark, Delta Lake, Databricks",
      },
      {
        art: "hand",
        name: "Libras translator",
        tagline: "Sign recognition through the webcam, with spoken output",
        text: [
          "It recognises 11 signs of Brazilian Sign Language: pineapple, help, yellow, dog, house, five, sorry, thank you, need, frog and vaccine.",
          "MediaPipe tracks body and hand points, and an Extra Trees model with 300 decision trees classifies the sign. The demo runs in the browser, and the video never leaves the device.",
          "The first version scored 99% accuracy, but part of that came from the recording setup. On sessions it had never seen, the result dropped to 80%. With new features and retraining, the current version reaches 98% on that same test.",
          "Training used 770 sequences: 699 of my own recordings and 71 videos from UFMG's MINDS-Libras dataset. With other people, only 4 of the 11 signs were measured, at 85.9% accuracy.",
        ],
        stack: "Python, scikit-learn, pandas, MediaPipe, OpenCV, JavaScript",
        code: "https://github.com/PedroSCL/IA_Tradutor_Libras",
        demo: "https://pedroscl.github.io/IA_Tradutor_Libras/",
      },
      {
        art: "fixsi",
        name: "Fixsi",
        tagline: "Platform for hiring professionals and renting equipment",
        text: [
          "Customers pick a free date on the professional's calendar and negotiate the price over chat, with offers and counter-offers.",
          "The chat runs in real time, with Socket.IO. This version does not include payments. Academic project.",
        ],
        stack: "TypeScript, Next.js, Fastify, PostgreSQL, Prisma",
        code: "https://github.com/PedroSCL/Fixsi",
        demo: "https://fixsi-web-nbvh.vercel.app/",
      },
      {
        art: "chat",
        name: "Veltis",
        status: "In development",
        tagline: "AI customer service for companies over WhatsApp",
        text: [
          "The AI answers customers, records quote requests and transfers the conversation to a person when asked.",
          "The system serves several companies, and the database isolates each one's data by row (RLS).",
        ],
        stack: "TypeScript, PostgreSQL, Supabase, Docker",
      },
      {
        art: "zaps",
        name: "Doce Ponto",
        tagline: "Five automations for order management",
        text: [
          "Each order comes in through a form and triggers logging, production, delivery and notifications. Academic project, built in a pair.",
        ],
        stack: "Zapier, Google Forms, Google Sheets",
      },
    ],
    openCard: "View details",
    closeCard: "Close",
    codeLink: "View code",
    demoLink: "Visit the site",
    ceap: {
      question: "In 2024, deputies used R$ 250 million of their allowance. What was the largest expense?",
      options: ["Flights", "Fuel", "Vehicle rental", "Publicising their work"],
      right: "Correct.",
      wrong: "Not that one.",
      reveal: "Publicising their work came to R$ 100 million, 40% of the total.",
      unit: "In millions of reais",
      bars: [
        { label: "Publicising their work", value: 100.1, option: 3 },
        { label: "Vehicle rental", value: 42.2, option: 2 },
        { label: "Flights", value: 42.0, option: 0 },
        { label: "Local office", value: 32.5 },
        { label: "Fuel", value: 22.2, option: 1 },
        { label: "Other expenses", value: 11.3 },
      ],
      source: "Net amounts, refunds included. Chamber of Deputies open data, 2024 file retrieved on 19 Dec 2026.",
    },
    toolsTitle: "Technical skills",
    toolsHint: "Select a tool to see where it was used.",
    tools: [
      {
        label: "Professional experience",
        items: [
          { name: "SQL", where: "Building credit datasets, validating figures and investigating mismatches between reports." },
          { name: "Python", where: "Data processing with pandas at Banco do Brasil. Also used in the Libras translator." },
          { name: "Power BI", where: "Dashboards and metrics for the Retail division." },
          { name: "SAS Guide", where: "ETL for the consumer credit sources." },
          { name: "MySQL", where: "The database queried during the internship." },
        ],
      },
      {
        label: "Projects",
        items: [
          { name: "PostgreSQL", where: "Database for Fixsi and Veltis." },
          { name: "TypeScript", where: "Fixsi, Veltis and this site." },
          { name: "Next.js", where: "Fixsi's web interface and this site." },
          { name: "Node.js", where: "Fixsi's API, with Fastify." },
          { name: "scikit-learn", where: "Training and evaluation of the Libras translator's model." },
          { name: "Docker", where: "The Veltis environment." },
          { name: "Zapier", where: "Doce Ponto's five automations." },
        ],
      },
      {
        label: "Studying",
        items: [
          { name: "PySpark", where: "Cleaning and transforming the parliamentary allowance data." },
          { name: "Delta Lake", where: "The table format of the lakehouse." },
          { name: "Databricks", where: "The platform the lakehouse will run on." },
        ],
      },
    ],
    game: {
      title: "Data validation in practice",
      intro: "Three common mismatches between two datasets. In the second table, select the row that causes the problem.",
      leftName: "System",
      rightName: "Spreadsheet",
      colId: "Contract",
      colValue: "Amount",
      fake: "Fictional contracts.",
      miss: "That row is correct in both datasets.",
      next: "Next case",
      again: "Start over",
      rounds: [
        {
          ask: "The system adds up to 4,990 and the spreadsheet to 7,290.",
          left: [["1041", "1,200"], ["1042", "850"], ["1043", "2,300"], ["1044", "640"]],
          right: [["1041", "1,200"], ["1042", "850"], ["1043", "2,300"], ["1043", "2,300"], ["1044", "640"]],
          wrong: 3,
          answer: "Contract 1043 is duplicated. The most common cause is a JOIN with a table that has more than one row per contract.",
        },
        {
          ask: "The totals differ by 90.",
          left: [["2207", "3,180"], ["2208", "1,540"], ["2209", "975"], ["2210", "2,060"]],
          right: [["2207", "3,180"], ["2208", "1,450"], ["2209", "975"], ["2210", "2,060"]],
          wrong: 1,
          answer: "1,540 was typed as 1,450. A difference that is a multiple of 9 often points to swapped digits.",
        },
        {
          ask: "The totals match, but joining on contract returns 3 of the 4 rows.",
          left: [["03115", "720"], ["13116", "1,310"], ["23117", "480"], ["33118", "2,900"]],
          right: [["3115", "720"], ["13116", "1,310"], ["23117", "480"], ["33118", "2,900"]],
          wrong: 0,
          answer: "Excel removed the leading zero. As text, 03115 and 3115 are different, so the JOIN finds no match.",
        },
      ],
    },
    contact: { label: "Contact", email: "Email", copy: "Copy", copied: "Copied", resume: "Résumé" },
  },
};
