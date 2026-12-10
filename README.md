# Portfólio de Pedro Henrique

Site de uma página em português, feito com Next.js App Router, TypeScript e Tailwind CSS. O build gera arquivos estáticos em `out/`.

## Rodar localmente

Com Node.js 22 ou superior, execute na raiz do repositório:

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Use `npm run typecheck` para verificar TypeScript e `npm run build` para gerar a versão estática. Para testar essa versão localmente, execute `npx serve out` e abra o endereço exibido no terminal.

## Editar o conteúdo

- Em [data/portfolio.ts](data/portfolio.ts), edite a apresentação, os links, as competências e a trajetória. A lista de informações pendentes fica no [TODO.md](TODO.md).
- Em [data/projects.ts](data/projects.ts), preencha `published` somente para um projeto com repositório público. Informe `codeUrl`, `problem` e `takeaway`. Você pode também informar `year`, `status` e `demoUrl`. Os demais projetos aparecem em uma linha de desenvolvimento.
- Substitua o PDF provisório em `public/curriculo.pdf` pelo currículo revisado para publicação. Os botões já apontam para esse arquivo.
- O site carrega `public/pedro-retrato.webp`, um recorte otimizado com transparência sobre a cor definida em `app/globals.css`. A foto de origem fica em `public/pedro.webp` e sua máscara em `assets/recorte-pedro.svg`. Para trocar o retrato, atualize o WebP ou ajuste seu caminho e dimensões em `data/portfolio.ts` e `app/page.tsx`.
- Os rótulos em português ficam em [data/locale.ts](data/locale.ts). Os metadados ficam em `app/layout.tsx` e a imagem de compartilhamento, de 1200 × 630, em `public/og.png`. Para adicionar inglês, crie um dicionário e versões traduzidas dos dados, reutilize os componentes em uma rota estática `/en/` e ajuste o idioma e os metadados por rota.
- As cores de ambos os temas ficam em [app/globals.css](app/globals.css). Newsreader, DM Sans e IBM Plex Mono vêm do Fontsource e são servidas localmente por `next/font/local`.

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
