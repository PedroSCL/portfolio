# Estudo de referência para o portfólio

Referência: [Home](https://www.stefanobartoletti.it/), [About](https://www.stefanobartoletti.it/about/), [Work](https://www.stefanobartoletti.it/work/) e [Contact](https://www.stefanobartoletti.it/contact/). As quatro páginas responderam com HTTP 200. A observação foi feita no Chrome via Playwright a 1440 × 900 e 390 × 844 px, com rolagem até o fim da área interna em cada página. Também foram testados o menu mobile, uma troca de rota, o hover de um projeto e larguras próximas dos pontos de quebra. As medidas são aproximadas e descrevem o que foi observado no navegador.

## Estrutura por página

| Página | Ordem observada |
| --- | --- |
| **Home** | Hero com marcador de página, saudação e proposta de valor. Apresentação curta em painel principal, acompanhada por janelas menores de localização, retrato, interesses e redes. Em seguida, três projetos destacados, acesso à lista completa, depoimentos, chamada de colaboração com retrato e rodapé. |
| **/about/** | Hero de apresentação. Área em janelas com biografia, localização, retrato, redes e colaboração profissional. Depois, tecnologias, depoimentos, chamada com retrato e rodapé. |
| **/work/** | Hero com introdução ao portfólio. Lista vertical de projetos numerados, cada um abrindo uma página própria. Em seguida, depoimentos, chamada com retrato e rodapé. |
| **/contact/** | Hero com convite e texto curto. Formulário vertical centralizado em uma janela com rótulo técnico, campos numerados e ação de envio. O rodapé fecha a página. O convite persistente da moldura continua visível. |

## Moldura, navegação e rodapé

- No desktop, o site parece uma janela: contorno fino a cerca de 8 px das bordas da viewport, barra superior de aproximadamente 40 px, trilho esquerdo da mesma largura e barra inferior de cerca de 40 px. A barra superior centraliza a identidade e simula controles de janela à direita. O conteúdo rola dentro da moldura. A régua superior e o trilho permanecem no mesmo ponto durante a rolagem, mesmo com os elementos do header em posição normal dentro do grid externo.
- O trilho desktop usa ícones para início, sobre, projetos, conquistas e contato. No mobile, o trilho some: marca à esquerda, identidade ao centro e botão do menu à direita. O menu abre sobre o conteúdo, com uma coluna de destinos numerados e redes no fim. O item ativo aparece com destaque e uma barra final. Os endereços de navegação observados têm barra final, como `/about/`, `/work/` e `/contact/`; a barra não aparece como texto em todos os itens inativos.
- A barra inferior persistente tem uma ação de contato, com breadcrumb nas páginas internas e localização/horário no desktop. Em 390 px, restam um indicador e a ação de contato. Há ainda um rodapé no fim da área rolável, separado por linha fina, com navegação e créditos. O rodapé empilha os elementos no mobile.
- No menu mobile observado, pressionar Esc deixou a sobreposição aberta. No nosso menu, Esc deve fechá-la, devolver o foco ao botão e permitir sair sem passar pelos links atrás dela.

## Grid, tipografia e imagens

| Elemento | 1440 px | 390 px |
| --- | --- | --- |
| Área de leitura | Área central de rolagem com ~1372 px. Contêiner amplo de ~1280 px. H1 e lista de projetos em uma coluna de ~1040 px. | Área de rolagem com ~362 px. Coluna principal de ~330 px, com ~16 px de recuo dentro dessa área. |
| Hero | ~804 px de altura útil, alinhado ao centro. H1 de ~96 px, entrelinha próxima de 1 e texto de apoio de 16 px, separados por ~24 px. | ~748 px de altura útil. H1 de ~49 px e entrelinha próxima de 1, com quebras adicionais. Texto de apoio de 16 px. |
| Seções | Espaçamento vertical comum de ~128 px em cada extremidade. A listagem de Work usa ~64 px. Títulos principais de ~64 px; rótulos técnicos de 14 px. | Espaçamento de ~64 px. Títulos principais de ~36 px; rótulos de 14 px. |
| Apresentação | Janelas com tamanhos diferentes, distribuídas de forma assimétrica. Retrato principal aproximadamente quadrado, com caixa de ~337 px. | Janelas reorganizadas em fluxo vertical. Retrato quadrado de ~324 px. |
| Projetos | Uma sequência de linhas largas, sem mosaico. Card inicial de ~1040 × 257 px e título de ~48 px. Prévia em 16:9, medida em ~332 × 188 px antes do hover. | Card inicial de ~330 × 394 px. Imagem de ~281 × 158 px acima dos metadados. Título de ~30 px e tags quebrando em mais de uma linha. |
| Contato | Coluna central de formulário com ~656 px. A chamada de contato das outras páginas combina retrato menor à esquerda e texto em escala de título à direita. | Formulário e chamada ocupam a largura útil, com conteúdo empilhado e retrato menor. |

A tipografia combina uma sans de escala grande para títulos e uma família com aparência técnica para rótulos, corpo e controles. O fundo da referência muda de acento por rota e traz símbolos grandes em uma camada visual própria. A combinação de contornos finos, títulos fluidos e áreas com larguras diferentes cria uma leitura previsível mesmo quando os elementos se deslocam.

Na medição intermediária, o trilho desktop apareceu entre **767 e 768 px**, o rodapé mudou de coluna para linha entre **1023 e 1024 px** e os projetos passaram da mídia acima para uma composição predominantemente horizontal entre **1279 e 1280 px**. O H1 cresce de forma fluida: ~49 px em 390, ~66 px em 768, ~77 px em 1024 e ~96 px em 1440.

## Hero, projetos e microinterações

- O hero exibe um pequeno marcador da rota sobre a saudação. Uma parte da saudação recebe o acento e o texto de apoio explica a proposta em poucas linhas. Na home, `developer` aparece tanto na saudação quanto em duas cópias gigantes e de baixa opacidade no fundo. O deslocamento de fundo é **vinculado à rolagem** nesta amostra: ficou parado com a página em repouso e se deslocou em torno de −155 px a 350 px de rolagem, −633 px a 1400 px e −1314 px a 2800 px. É um efeito de faixa/parallax, sem evidência de um loop contínuo em repouso.
- Os projetos destacados são numerados `01`, `02`, `03`. A lista completa usa a mesma gramática: número, título, ano, tags e miniatura do projeto. O card inteiro é um link. No desktop, em hover, a prévia do primeiro card cresceu de cerca de **332 × 188** para **453 × 255 px**, com transições de largura, espaçamento e opacidade e rearranjo dos elementos. No mobile, a miniatura sobe para o primeiro plano e os dados ficam abaixo, sem depender de hover.
- Os rótulos da referência usam minúsculas, palavras ligadas por hífen e tipografia técnica. Exemplos observados: `about-me`, `where-i-work`, `me-online`, `all-projects` e `let’s-get-in-touch`. O retrato reaparece em escala menor antes do rodapé nas páginas Home, About e Work, com título grande e uma ação explícita de contato.

## Movimento: evidência e limites

| Efeito | O que foi possível verificar |
| --- | --- |
| Entradas ao rolar | A opacidade e a escala de janelas, projetos e tags variam ao entrar na área visível. Foi observada revelação escalonada em tags. Há transformações inline e os recursos públicos carregados contêm marcadores de GSAP, ScrollTrigger e SplitText, compatíveis com esse comportamento. Não foi atribuída uma biblioteca a cada entrada individual. |
| Faixa e profundidade | O texto gigante está numa camada aderente com deslocamento horizontal inline sincronizado à rolagem. O hero também contém um canvas para a cena de fundo. São camadas distintas. A observação confirma a rolagem diferencial, mas não identifica com segurança o motor de todos os símbolos. |
| Hover de projeto | O navegador registrou transições CSS de largura, espaçamentos, opacidade e escala durante o hover. Mudanças de opacidade e escala da entrada também estavam presentes naquele card. |
| Troca de rota | Ao abrir Work pelo menu, a URL mudou antes de o novo título aparecer. Foi observada uma camada visual intermediária. Há marcadores públicos de View Transition e também GSAP nos recursos carregados. A atribuição exata da transição a uma única API não foi confirmada. |
| Cursor e controles | O cursor observado foi o padrão no hero e de link sobre o card. Não foi confirmado um cursor customizado global. A interface usa realce de navegação, expansão do menu e mudanças de estado de controles e links. |

## Aplicação no portfólio do Pedro

1. **Home.** Usar o ritmo de hero dominante, introdução assimétrica e convite final. Abrir com “Oi, eu sou o Pedro” e a frase fornecida sobre a pergunta que a análise precisa responder. Usar os módulos `sobre-mim`, `onde-estou` (Brasília, DF) e `online` (LinkedIn, GitHub e e-mail). O retrato atual aparece na apresentação e na chamada `vamos-conversar`.
2. **Rotas.** Manter a estrutura compartilhada entre `/`, `/sobre/`, `/projetos/`, `/trajetoria/` e `/contato/`, com navegação textual com barras, estado ativo e ação de contato. `/sobre/` detalha o perfil e as competências. `/trajetoria/` separa experiência e formação, com cursos quando informados. `/contato/` usa os canais existentes e o currículo. O painel de contato da referência inspira a hierarquia visual, mantendo o site estático com os contatos diretos atuais.
3. **Projetos.** Manter uma única fonte de dados em `data/projects.ts`. Em `todos-os-projetos`, exibir linhas numeradas apenas para projetos com repositório publicado. Cada estudo em `/projetos/[slug]` terá problema, dados, solução, resultado, stack e link de código, com ano e imagem só quando confirmados. Enquanto não houver publicações cadastradas, mostrar uma frase direta e o link do GitHub. A exportação estática precisa ser testada também nesse estado vazio.
4. **Movimento.** Usar GSAP de forma localizada para entradas e faixa tipográfica ligada à rolagem. O hover e o foco podem usar CSS. A transição entre páginas deve ser breve, sem tela de abertura bloqueante. Com `prefers-reduced-motion`, conteúdo e navegação aparecem imediatamente. Se o movimento impedir a meta de Lighthouse mobile acima de 90 em todas as categorias, simplificar o efeito antes de entregar.
5. **Identidade e conteúdo.** Manter a paleta própria, o modo claro/escuro, Next.js, TypeScript, Tailwind, foto e currículo. Usar estrutura, ritmo e comportamentos da referência com a identidade do Pedro, sem reproduzir sua marca, comandos decorativos de janela, textos, imagens ou código. Escrever em primeira pessoa, sem expor dados do banco. Gerar título, descrição e Open Graph com imagem de 1200 × 630 por rota. O `TODO.md` da implementação só deve listar os dados que dependem do Pedro, como repositórios e informações de estudos de caso e cursos.
