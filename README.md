# Portfólio de Pedro Henrique

Portfólio feito com Next.js App Router, TypeScript e Tailwind CSS. A página principal tem versões em português (`/`) e inglês (`/en/`), com navegação por seções. Os endereços existentes, incluindo os estudos de caso, continuam disponíveis. O build gera arquivos estáticos em `out/`.

## Rodar localmente

Com Node.js 22 ou superior, execute na raiz do repositório:

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Use `npm run lint`, `npm run typecheck` e `npm run build` para validar o código e gerar a versão estática. Para testar essa versão localmente, execute `npx serve out` e abra o endereço exibido no terminal.

## Editar o conteúdo

- Em [data/portfolio.ts](data/portfolio.ts), edite a apresentação, os links, as competências e a trajetória. A lista de informações pendentes fica no [TODO.md](TODO.md).
- Em [data/projects.ts](data/projects.ts), use `group: "data"` para projetos de dados e `group: "other"` para trabalhos complementares. Preencha `published` somente para um projeto com repositório público, informando `codeUrl` e `problem`. Acrescente `data`, `solution` e `takeaway` quando estiverem documentados. Você pode incluir `year`, `status`, `demoUrl` e uma capa 16:9 com `cover: { src, alt }`. A home destaca apenas projetos de dados publicados.
- Para atualizar o currículo, substitua `public/curriculo.pdf`. Os dois botões já apontam para esse arquivo.
- Para trocar o retrato, substitua `public/img_portflolio.jpg`. O build gera as variantes WebP e o Next.js detecta as dimensões. Se mudar o nome, ajuste o caminho em `next.config.ts` e o import em `components/profile-parts.tsx`.
- As mensagens das páginas bilíngues, incluindo metadados e links de idioma, ficam em [data/interactive.ts](data/interactive.ts). Se adicionar um projeto publicado, inclua a tradução correspondente pelo mesmo identificador. Os rótulos das rotas existentes ficam em [data/locale.ts](data/locale.ts).
- As cores de ambos os temas ficam em [app/globals.css](app/globals.css), e o layout da página bilíngue em [app/interactive.css](app/interactive.css). Newsreader e DM Sans vêm do Fontsource e são servidas localmente por `next/font/local`. Os limites de carregamento estão em [docs/performance.md](docs/performance.md).

## Publicar na Vercel

Na conta pessoal, importe o repositório como um projeto Next.js no plano Hobby, ou faça a configuração inicial do projeto pelo terminal:

```sh
npx vercel
npx vercel --prod
```

Abra a URL `vercel.app` indicada pela Vercel. Para definir explicitamente a URL canônica e o link de compartilhamento, configure `SITE_URL` com a URL pública e execute um novo deploy. A URL de produção fornecida pela Vercel é usada como alternativa. Deixe `NEXT_PUBLIC_BASE_PATH` vazio. [Documentação da Vercel CLI](https://vercel.com/docs/cli/deploy)

## Publicar no GitHub Pages

Crie um repositório público no GitHub e envie os arquivos. Use o nome correto do repositório e da sua branch nos comandos:

```sh
git add .
git commit -m "Cria portfólio profissional"
git remote add origin https://github.com/PedroSCL/NOME-DO-REPOSITORIO.git
git push -u origin HEAD
```

Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions**. Em **Actions → Publicar no GitHub Pages**, selecione **Run workflow** e escolha a branch enviada. Repita o despacho após mudanças que quiser publicar. Se já houver um remoto, use o existente e pule o comando `git remote add`. O workflow usa a URL e o subcaminho fornecidos pelo Pages para configurar o build. [Documentação de workflows do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

Depois de publicar, confira os links e execute o Lighthouse no Chrome DevTools, em modo Mobile, usando a URL pública. Verifique Performance, Acessibilidade e SEO.
