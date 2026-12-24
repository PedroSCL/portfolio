# Portfólio de Pedro Henrique

Site pessoal com minha experiência, meus projetos e minhas competências em engenharia e análise de dados. O visual é o de um caderno de anotações, em português e inglês.

**Acesse: [pedroscl-portfolio.vercel.app](https://pedroscl-portfolio.vercel.app)** · [English version](https://pedroscl-portfolio.vercel.app/en/)

| Modo claro | Modo escuro |
| --- | --- |
| ![Aba Perfil no modo claro, com foto, apresentação e barra de contato](docs/claro.webp) | ![Aba Projetos no modo escuro, com o gráfico de gastos da cota parlamentar](docs/escuro.webp) |

## O que há no site

- **Quatro abas:** Perfil, Experiência, Projetos e Competências. A folha vira ao trocar de aba.
- **Pergunta sobre a cota parlamentar:** o visitante tenta adivinhar a maior despesa dos deputados em 2024 e vê o gráfico com os valores reais.
- **Validação de dados:** duas tabelas lado a lado e uma linha errada para encontrar.
- **Anotar na folha:** uma caneta para desenhar por cima do caderno.
- **Modo escuro:** o site abre no claro e lembra a escolha do visitante.
- **Contato sempre visível:** e-mail, LinkedIn, GitHub e currículo no rodapé.

## Tecnologias

- [Next.js 16](https://nextjs.org) e React 19, exportados como site estático
- TypeScript
- CSS puro, sem framework nem biblioteca de animação
- Python, só com a biblioteca padrão, para calcular os números da cota
- Vercel, para a publicação

## Como rodar

É preciso ter o Node.js 22 ou mais recente.

```sh
npm ci
npm run dev
```

O site abre em http://localhost:3000.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Abre o site em modo de desenvolvimento |
| `npm run build` | Gera o site estático na pasta `out/` |
| `npm run lint` | Verifica o código com o ESLint |
| `npm run typecheck` | Verifica os tipos do TypeScript |

## Como editar

| Para mudar | Edite |
| --- | --- |
| Textos, em português e inglês | `content.ts` |
| Cores dos dois modos | O começo de `app/style.css` |
| Foto | `public/img_portflolio.jpg` (o recorte do rosto fica em `next.config.ts`) |
| Currículo | `public/curriculo.pdf` |
| Números da cota | Rode o script da seção abaixo e atualize `content.ts` |

## Organização do código

```text
content.ts            todos os textos do site
app/
  (pt)/ e en/         as páginas em português e em inglês
  notebook.tsx        o caderno: abas, foto, seções e barra de contato
  games.tsx           a pergunta da cota e a validação de dados
  doodle.tsx          a caneta
  art.tsx             as ilustrações dos projetos
  theme.ts            a troca entre modo claro e escuro
  style.css           estilo e animações
  fonts.ts            as fontes (Fraunces e Kalam)
  metadata.ts         título, descrição e imagem de compartilhamento
scripts/cota_2024.py  o cálculo dos números da cota
docs/                 as imagens deste README
```

## De onde vêm os números da cota

Os valores vêm dos [dados abertos da Câmara dos Deputados](https://dadosabertos.camara.leg.br). Para refazer a conta, baixe o [arquivo de 2024](https://www.camara.leg.br/cotas/Ano-2024.csv.zip) e rode:

```sh
python scripts/cota_2024.py Ano-2024.csv.zip
```

A Câmara atualiza os arquivos com frequência, então o resultado pode variar um pouco em relação ao que está no site.

## Publicação

Cada mudança na branch `main` é publicada automaticamente na Vercel. Também há um workflow manual para o GitHub Pages, em Actions: "Publicar no GitHub Pages".

## Contato

[LinkedIn](https://www.linkedin.com/in/pedroscl/) · [GitHub](https://github.com/PedroSCL) · [Currículo](https://pedroscl-portfolio.vercel.app/curriculo.pdf)
