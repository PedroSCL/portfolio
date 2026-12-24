# Portfólio

Meu site pessoal. Uma página só, em português (`/`) e inglês (`/en/`).

Feito com Next.js exportado como site estático, sem framework de CSS.

- `app/notebook.tsx`: o caderno (abas, polaroid, perfil, experiência, projetos, competências e barra de contato).
- `app/games.tsx`: a validação de dados e a pergunta da cota parlamentar.
- `app/doodle.tsx`: a caneta que anota na folha.
- `app/art.tsx`: as ilustrações dos projetos.
- `app/theme.ts`: a troca entre modo claro e escuro. As cores dos dois ficam no começo de `app/style.css`.
- `app/style.css` e `app/fonts.ts`: estilo, animações e fontes (Fraunces e Kalam).

## Rodar

```sh
npm ci
npm run dev
```

`npm run build` gera o site em `out/`.

## Editar

- Texto: `content.ts`. A página só lê esse arquivo.
- Números da cota: `python scripts/cota_2024.py Ano-2024.csv.zip` refaz a conta com o arquivo da Câmara.
- Foto: troque `public/img_portflolio.jpg`. O recorte do rosto fica em `next.config.ts`.
- Currículo: troque `public/curriculo.pdf`.

## Publicar

Vercel: importe o repositório como projeto Next.js. GitHub Pages: rode o workflow "Publicar no GitHub Pages" em Actions.
