# Portfólio

Meu site pessoal. Uma página só, em português (`/`) e inglês (`/en/`).

Feito com Next.js exportado como site estático. Sem framework de CSS: o estilo inteiro está em `app/style.css` , as fontes (Fraunces e Kalam) em `app/fonts.ts` e a parte interativa (abas, cartões, polaroid) em `app/notebook.tsx`.

## Rodar

```sh
npm ci
npm run dev
```

`npm run build` gera o site em `out/`.

## Editar

- Texto: `content.ts`. A página só lê esse arquivo.
- Foto: troque `public/img_portflolio.jpg`. O recorte do rosto fica em `next.config.ts`.
- Currículo: troque `public/curriculo.pdf`.

## Publicar

Vercel: importe o repositório como projeto Next.js. GitHub Pages: rode o workflow "Publicar no GitHub Pages" em Actions.
