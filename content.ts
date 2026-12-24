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
  lede: string;
  photoCaption: string;
  photoBack: string;
  photoHint: string;
  // Só aparece para quem desligou os efeitos de animação no sistema.
  motionOn: string;
  tabs: { about: string; work: string; projects: string; tools: string };
  pen: { on: string; off: string; clear: string };
  intro: string[];
  game: {
    title: string;
    leftName: string;
    rightName: string;
    colId: string;
    colValue: string;
    fake: string;
    miss: string;
    next: string;
    again: string;
    done: string;
    rounds: Round[];
  };
  now: { title: string; items: string[] };
  linkLabels: { resume: string; other: string; otherHref: string };
  workTitle: string;
  bank: { role: string; meta: string; intro: string; flow: string[]; restTitle: string; rest: string[] };
  job: { role: string; meta: string; text: string };
  education: { role: string; meta: string };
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
    // "option" liga a barra à alternativa do chute, contando do zero.
    bars: { label: string; value: number; option?: number }[];
    source: string;
  };
  toolsTitle: string;
  toolsHint: string;
  tools: { label: string; items: { name: string; where: string }[] }[];
  contact: { title: string; copy: string; copied: string };
  footer: string;
};

export const copy: Record<Locale, Copy> = {
  pt: {
    lang: "pt-BR",
    title: "Pedro Henrique, dados",
    description:
      "Pedro Henrique, de Brasília. Passei vinte meses no Banco do Brasil com dados de crédito e procuro vaga júnior de engenharia ou análise de dados.",
    greeting: "oi, eu sou o",
    name: "Pedro Henrique",
    lede: "Mexo com dados em Brasília e procuro vaga júnior de engenharia ou análise.",
    photoCaption: "Brasília, 2026",
    photoBack: "se você chegou até aqui, me manda um oi :)",
    photoHint: "vira a foto",
    motionOn: "ligar as animações",
    tabs: { about: "sobre", work: "trabalho", projects: "projetos", tools: "ferramentas" },
    pen: { on: "rabiscar a folha", off: "guardar a caneta", clear: "apagar" },
    intro: [
      "Fiz Ciência da Computação na Católica de Brasília e passei os últimos vinte meses estagiando no Banco do Brasil, com dados de crédito para pessoa física.",
      "Se der tempo de contar uma coisa só, é esta: quando um convênio conseguia taxa ou prazo melhor, os clientes dele precisavam ficar sabendo. Fiz um processo que [[achava esses clientes, via a agência de cada um e mandava um e-\u2060mail para o gerente certo]]. Os contatos aumentaram bastante, e o crédito liberado foi junto.",
      "No resto do tempo teve SQL, SAS, Python, painel no Power BI e muita base que não batia com a outra. Essa última parte dá para experimentar aqui embaixo.",
    ],
    game: {
      title: "Ache a linha errada",
      leftName: "sistema",
      rightName: "planilha",
      colId: "contrato",
      colValue: "valor",
      fake: "contratos inventados, erros bem reais",
      miss: "Essa linha está certa. Compare de novo.",
      next: "próxima",
      again: "jogar de novo",
      done: "Fechou as três. No banco eram bem mais que quatro linhas.",
      rounds: [
        {
          ask: "O sistema soma 4.990. A planilha soma 7.290. Clique na linha culpada da planilha.",
          left: [["1041", "1.200"], ["1042", "850"], ["1043", "2.300"], ["1044", "640"]],
          right: [["1041", "1.200"], ["1042", "850"], ["1043", "2.300"], ["1043", "2.300"], ["1044", "640"]],
          wrong: 3,
          answer: "O 1043 entrou duas vezes. Costuma ser um JOIN com uma tabela que tem mais de uma linha por contrato.",
        },
        {
          ask: "Agora a diferença é de 90 reais. Cadê?",
          left: [["2207", "3.180"], ["2208", "1.540"], ["2209", "975"], ["2210", "2.060"]],
          right: [["2207", "3.180"], ["2208", "1.450"], ["2209", "975"], ["2210", "2.060"]],
          wrong: 1,
          answer: "1.540 virou 1.450. Quando a diferença é múltipla de 9, desconfie primeiro de dígito trocado.",
        },
        {
          ask: "Os totais batem, mas o JOIN por contrato devolve só 3 das 4 linhas. Qual ficou de fora?",
          left: [["03115", "720"], ["13116", "1.310"], ["23117", "480"], ["33118", "2.900"]],
          right: [["3115", "720"], ["13116", "1.310"], ["23117", "480"], ["33118", "2.900"]],
          wrong: 0,
          answer: "O Excel comeu o zero da frente. 03115 e 3115 são textos diferentes, então o JOIN não acha o par.",
        },
      ],
    },
    now: {
      title: "agora",
      items: [
        "procurando vaga júnior em dados (Brasília ou remoto)",
        "montando um lakehouse com os gastos dos deputados",
        "estudando PySpark",
      ],
    },
    linkLabels: { resume: "currículo (PDF)", other: "English", otherHref: "/en/" },
    workTitle: "Onde trabalhei",
    bank: {
      role: "Estagiário de dados, Banco do Brasil",
      meta: "Diretoria Estratégica de Varejo, crédito para pessoa física · abr 2025 a dez 2026",
      intro: "O aviso dos convênios, passo a passo:",
      flow: [
        "um convênio ganha taxa ou prazo melhor",
        "quais clientes são desse convênio?",
        "em que agência está cada um?",
        "e-mail para o gerente de cada agência",
      ],
      restTitle: "Também fiz",
      rest: [
        "Painéis em Power BI que gestores, assessores e executivos usavam. Alguns ficaram abertos para a Diretoria de Varejo inteira.",
        "ETL em SQL, Python e SAS Guide para juntar as fontes de crédito PF.",
        "Automação de tarefa manual: coisa que levava minutos passou a rodar em segundos.",
        "Documentação de onde sai cada indicador e qual regra ele segue.",
      ],
    },
    job: {
      role: "Jovem aprendiz de TI, Gravia Perfilados",
      meta: "jun 2024 a abr 2025",
      text: "Atendia chamado por telefone e pelo help desk, inclusive de quem usava o SAP. Também arrumava os bancos de dados e registros internos.",
    },
    education: {
      role: "Ciência da Computação, Universidade Católica de Brasília",
      meta: "bacharelado, concluído em dezembro de 2026",
    },
    projectsTitle: "Coisas que eu fiz",
    projectsNote: "O código do banco fica no banco. Daqui para baixo é faculdade e projeto meu.",
    projects: [
      {
        art: "ceap",
        name: "Lakehouse da cota parlamentar",
        status: "fazendo agora",
        tagline: "Para onde vai a verba mensal dos deputados",
        text: [
          "A Câmara publica um arquivo por ano com cada despesa paga pela cota. O de 2024 tem 232.926 linhas.",
          "A camada bronze já guarda os arquivos do jeito que vieram, separados por data de coleta, porque a Câmara refaz todos eles todo dia. Prata e ouro, em PySpark e Delta Lake, são os próximos passos.",
        ],
        stack: "Python, PySpark, Delta Lake, Databricks",
      },
      {
        art: "hand",
        name: "Tradutor de Libras",
        tagline: "A webcam vê o sinal e o computador fala",
        text: [
          "Reconhece 11 sinais: abacaxi, ajuda, amarelo, cachorro, casa, cinco, desculpa, obrigado, precisar, sapo e vacina.",
          "O MediaPipe marca os pontos das mãos e do corpo em 60 quadros, e uma rede LSTM diz qual sinal é. Para não sair falando à toa, ele espera o mesmo sinal aparecer três vezes seguidas com 97% de confiança.",
          "Treinei com 770 sequências, 70 por sinal: vídeos da base MINDS-Libras, da UFMG, mais gravações na webcam.",
        ],
        stack: "Python, OpenCV, MediaPipe, TensorFlow",
        code: "https://github.com/PedroSCL/IA_Tradutor_Libras",
      },
      {
        art: "fixsi",
        name: "Fixsi",
        tagline: "Contratar um eletricista ou alugar uma betoneira",
        text: [
          "O cliente escolhe um dia livre na agenda do profissional, e o pedido já abre uma conversa. O preço é negociado ali mesmo, com proposta e contraproposta.",
          "O chat é em tempo real, com Socket.IO. Pagamento ficou fora desta versão.",
        ],
        stack: "TypeScript, Next.js, Fastify, PostgreSQL, Prisma",
        code: "https://github.com/PedroSCL/Fixsi",
        demo: "https://fixsi-web-nbvh.vercel.app/",
      },
      {
        art: "chat",
        name: "Veltis",
        status: "em desenvolvimento",
        tagline: "Atendimento de empresas pelo WhatsApp",
        text: [
          "Uma IA responde o cliente, anota o pedido de orçamento e passa a conversa para uma pessoa quando ele pede.",
          "Várias empresas cabem no mesmo sistema, e o banco separa os dados de cada uma linha por linha (RLS).",
        ],
        stack: "TypeScript, PostgreSQL, Supabase, Docker",
      },
      {
        art: "zaps",
        name: "Doce Ponto",
        tagline: "Cinco automações para cuidar dos pedidos",
        text: [
          "O pedido entra por um formulário e o resto anda sozinho: registro, produção, entrega e avisos. Fiz em dupla, na faculdade.",
        ],
        stack: "Zapier, Google Forms, Google Sheets",
      },
    ],
    openCard: "abrir",
    closeCard: "fechar",
    codeLink: "ver o código",
    demoLink: "abrir o site",
    ceap: {
      question: "Chuta: em 2024 os deputados gastaram R$ 250 milhões da cota. Em que foi a maior parte?",
      options: ["passagem aérea", "combustível", "aluguel de veículo", "divulgação do mandato"],
      right: "Acertou.",
      wrong: "Não foi dessa vez.",
      reveal: "Divulgação do mandato levou R$ 100 milhões, 40% do total.",
      unit: "em milhões de reais",
      bars: [
        { label: "divulgação do mandato", value: 100.1, option: 3 },
        { label: "aluguel de veículo", value: 42.2, option: 2 },
        { label: "passagem aérea", value: 42.0, option: 0 },
        { label: "escritório de apoio", value: 32.5 },
        { label: "combustível", value: 22.2, option: 1 },
        { label: "todo o resto", value: 11.3 },
      ],
      source: "Valor líquido, já com estornos. Dados Abertos da Câmara, arquivo de 2024 baixado em 19/12/2026.",
    },
    toolsTitle: "Ferramentas",
    toolsHint: "Clique numa etiqueta para ver onde ela entrou.",
    tools: [
      {
        label: "No banco",
        items: [
          { name: "SQL", where: "Montar base de crédito, conferir número e descobrir por que dois relatórios não batiam." },
          { name: "Python", where: "Tratar dados com pandas no banco. O tradutor de Libras também é todo em Python." },
          { name: "Power BI", where: "Os painéis da Diretoria de Varejo." },
          { name: "SAS Guide", where: "ETL das fontes de crédito PF." },
          { name: "MySQL", where: "Era o banco de dados das consultas do estágio." },
        ],
      },
      {
        label: "Em projeto",
        items: [
          { name: "PostgreSQL", where: "Fixsi e Veltis." },
          { name: "TypeScript", where: "Fixsi, Veltis e este site." },
          { name: "Next.js", where: "A parte web do Fixsi e este caderno." },
          { name: "Node.js", where: "A API do Fixsi, com Fastify." },
          { name: "TensorFlow", where: "A rede LSTM do tradutor de Libras." },
          { name: "Docker", where: "Veltis." },
          { name: "Zapier", where: "As cinco automações da Doce Ponto." },
        ],
      },
      {
        label: "Estudando",
        items: [
          { name: "PySpark", where: "Vai limpar os dados da cota parlamentar, da bronze para a prata." },
          { name: "Delta Lake", where: "O formato das tabelas do lakehouse." },
          { name: "Databricks", where: "Onde o lakehouse vai rodar." },
        ],
      },
    ],
    contact: { title: "Tem vaga de dados? Me escreve.", copy: "copiar e-mail", copied: "copiado!" },
    footer: "Atualizado em dezembro de 2026.",
  },

  en: {
    lang: "en",
    title: "Pedro Henrique, data",
    description:
      "Pedro Henrique, from Brasília, Brazil. I spent twenty months at Banco do Brasil working with credit data and I'm looking for a junior data engineering or analytics job.",
    greeting: "hi, I'm",
    name: "Pedro Henrique",
    lede: "I work with data in Brasília, Brazil, and I'm looking for a junior engineering or analytics job.",
    photoCaption: "Brasília, 2026",
    photoBack: "if you made it this far, say hi :)",
    photoHint: "flip the photo",
    motionOn: "turn animations on",
    tabs: { about: "about", work: "work", projects: "projects", tools: "tools" },
    pen: { on: "doodle on the page", off: "put the pen down", clear: "erase" },
    intro: [
      "I studied Computer Science at the Catholic University of Brasília and spent the last twenty months as an intern at Banco do Brasil, working with consumer credit data.",
      "If there's only time for one story, it's this one: when a partner organisation got a better rate or term, its customers needed to hear about it. I built a process that [[found those customers, looked up each one's branch and emailed the right manager]]. Contacts went up a lot, and so did the credit granted.",
      "The rest was SQL, SAS, Python, Power BI dashboards and plenty of tables that didn't match each other. You can try that last part below.",
    ],
    game: {
      title: "Find the bad row",
      leftName: "system",
      rightName: "spreadsheet",
      colId: "contract",
      colValue: "amount",
      fake: "made-up contracts, very real mistakes",
      miss: "That row is fine. Compare again.",
      next: "next",
      again: "play again",
      done: "All three solved. At the bank there were a lot more than four rows.",
      rounds: [
        {
          ask: "The system adds up to 4,990. The spreadsheet says 7,290. Click the guilty row in the spreadsheet.",
          left: [["1041", "1,200"], ["1042", "850"], ["1043", "2,300"], ["1044", "640"]],
          right: [["1041", "1,200"], ["1042", "850"], ["1043", "2,300"], ["1043", "2,300"], ["1044", "640"]],
          wrong: 3,
          answer: "1043 is in there twice. Usually it's a JOIN against a table with more than one row per contract.",
        },
        {
          ask: "Now they're 90 apart. Where is it?",
          left: [["2207", "3,180"], ["2208", "1,540"], ["2209", "975"], ["2210", "2,060"]],
          right: [["2207", "3,180"], ["2208", "1,450"], ["2209", "975"], ["2210", "2,060"]],
          wrong: 1,
          answer: "1,540 became 1,450. When the difference is a multiple of 9, suspect swapped digits first.",
        },
        {
          ask: "The totals match, but joining on contract returns only 3 of the 4 rows. Which one got lost?",
          left: [["03115", "720"], ["13116", "1,310"], ["23117", "480"], ["33118", "2,900"]],
          right: [["3115", "720"], ["13116", "1,310"], ["23117", "480"], ["33118", "2,900"]],
          wrong: 0,
          answer: "Excel ate the leading zero. 03115 and 3115 are different strings, so the JOIN finds no match.",
        },
      ],
    },
    now: {
      title: "now",
      items: [
        "looking for a junior data job (Brasília or remote)",
        "building a lakehouse on what Brazil's deputies spend",
        "learning PySpark",
      ],
    },
    linkLabels: { resume: "résumé (PDF, Portuguese)", other: "Português", otherHref: "/" },
    workTitle: "Where I've worked",
    bank: {
      role: "Data intern, Banco do Brasil",
      meta: "Retail Strategy, consumer credit · Apr 2025 to Dec 2026",
      intro: "The partner alert, step by step:",
      flow: [
        "a partner gets a better rate or term",
        "which customers belong to it?",
        "which branch looks after each one?",
        "email to each branch manager",
      ],
      restTitle: "I also did",
      rest: [
        "Power BI dashboards used by managers, advisors and executives. Some were open to the whole Retail division.",
        "ETL in SQL, Python and SAS Guide to bring the consumer credit sources together.",
        "Automation of manual tasks: things that took minutes now run in seconds.",
        "Documentation of where each metric comes from and which rule it follows.",
      ],
    },
    job: {
      role: "IT apprentice, Gravia Perfilados",
      meta: "Jun 2024 to Apr 2025",
      text: "I answered support tickets and phone calls, including from SAP users. I also tidied up internal databases and records.",
    },
    education: {
      role: "Computer Science, Catholic University of Brasília",
      meta: "bachelor's degree, finished in December 2026",
    },
    projectsTitle: "Things I made",
    projectsNote: "The bank's code stays at the bank. From here down it's university work and my own projects.",
    projects: [
      {
        art: "ceap",
        name: "Deputies' expenses lakehouse",
        status: "working on it",
        tagline: "Where their monthly allowance goes",
        text: [
          "Brazil's Chamber of Deputies publishes one file per year with every expense paid from the allowance. The 2024 file has 232,926 rows.",
          "The bronze layer already stores the files exactly as they came, split by collection date, because the source rebuilds all of them every day. Silver and gold, in PySpark and Delta Lake, come next.",
        ],
        stack: "Python, PySpark, Delta Lake, Databricks",
      },
      {
        art: "hand",
        name: "Libras translator",
        tagline: "The webcam sees the sign, the computer says it",
        text: [
          "It knows 11 signs of Brazilian Sign Language: pineapple, help, yellow, dog, house, five, sorry, thank you, need, frog and vaccine.",
          "MediaPipe tracks hand and body points over 60 frames, and an LSTM network picks the sign. To avoid blurting things out, it waits for the same sign three times in a row at 97% confidence.",
          "I trained it on 770 sequences, 70 per sign: videos from UFMG's MINDS-Libras dataset plus webcam recordings.",
        ],
        stack: "Python, OpenCV, MediaPipe, TensorFlow",
        code: "https://github.com/PedroSCL/IA_Tradutor_Libras",
      },
      {
        art: "fixsi",
        name: "Fixsi",
        tagline: "Hire an electrician or rent a cement mixer",
        text: [
          "The customer picks a free day on the professional's calendar, and the request opens a conversation. They settle the price right there, with offers and counter-offers.",
          "The chat is real time, with Socket.IO. Payments are out of this version.",
        ],
        stack: "TypeScript, Next.js, Fastify, PostgreSQL, Prisma",
        code: "https://github.com/PedroSCL/Fixsi",
        demo: "https://fixsi-web-nbvh.vercel.app/",
      },
      {
        art: "chat",
        name: "Veltis",
        status: "in development",
        tagline: "Customer service for companies over WhatsApp",
        text: [
          "An AI answers the customer, writes down the quote request and hands the conversation to a person when asked.",
          "Several companies fit in the same system, and the database keeps each one's data apart row by row (RLS).",
        ],
        stack: "TypeScript, PostgreSQL, Supabase, Docker",
      },
      {
        art: "zaps",
        name: "Doce Ponto",
        tagline: "Five automations that look after orders",
        text: [
          "The order comes in through a form and the rest runs by itself: logging, production, delivery and notifications. Built with a classmate at university.",
        ],
        stack: "Zapier, Google Forms, Google Sheets",
      },
    ],
    openCard: "open",
    closeCard: "close",
    codeLink: "see the code",
    demoLink: "open the site",
    ceap: {
      question: "Take a guess: in 2024, deputies spent R$ 250 million of their allowance. What took the biggest share?",
      options: ["flights", "fuel", "vehicle rental", "publicising their work"],
      right: "You got it.",
      wrong: "Not this time.",
      reveal: "Publicising their work took R$ 100 million, 40% of the total.",
      unit: "in millions of reais",
      bars: [
        { label: "publicising their work", value: 100.1, option: 3 },
        { label: "vehicle rental", value: 42.2, option: 2 },
        { label: "flights", value: 42.0, option: 0 },
        { label: "local office", value: 32.5 },
        { label: "fuel", value: 22.2, option: 1 },
        { label: "everything else", value: 11.3 },
      ],
      source: "Net amounts, refunds included. Chamber of Deputies open data, 2024 file downloaded on 19 Dec 2026.",
    },
    toolsTitle: "Tools",
    toolsHint: "Click a label to see where I used it.",
    tools: [
      {
        label: "At the bank",
        items: [
          { name: "SQL", where: "Building credit tables, checking numbers and finding out why two reports didn't match." },
          { name: "Python", where: "Cleaning data with pandas at the bank. The Libras translator is all Python too." },
          { name: "Power BI", where: "The Retail division's dashboards." },
          { name: "SAS Guide", where: "ETL for the consumer credit sources." },
          { name: "MySQL", where: "The database behind my internship queries." },
        ],
      },
      {
        label: "In projects",
        items: [
          { name: "PostgreSQL", where: "Fixsi and Veltis." },
          { name: "TypeScript", where: "Fixsi, Veltis and this site." },
          { name: "Next.js", where: "Fixsi's web app and this notebook." },
          { name: "Node.js", where: "Fixsi's API, with Fastify." },
          { name: "TensorFlow", where: "The Libras translator's LSTM network." },
          { name: "Docker", where: "Veltis." },
          { name: "Zapier", where: "Doce Ponto's five automations." },
        ],
      },
      {
        label: "Learning",
        items: [
          { name: "PySpark", where: "It will clean the deputies' expenses, from bronze to silver." },
          { name: "Delta Lake", where: "The table format of the lakehouse." },
          { name: "Databricks", where: "Where the lakehouse will run." },
        ],
      },
    ],
    contact: { title: "Hiring for data? Write to me.", copy: "copy email", copied: "copied!" },
    footer: "Last updated December 2026.",
  },
};
