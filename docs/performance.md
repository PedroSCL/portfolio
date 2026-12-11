# Orçamento de performance

Valide a home e as páginas internas afetadas com Lighthouse em modo mobile, claro e escuro. Use sessões sem extensões sempre que possível e mantenha a mesma versão do Lighthouse e a mesma configuração de rede e CPU ao comparar resultados. Guarde os relatórios JSON fora do Git.

| Medição | Limite |
| --- | ---: |
| Largest Contentful Paint (LCP) | ≤ 2,5 s |
| Total Blocking Time (TBT) | ≤ 200 ms |
| Cumulative Layout Shift (CLS) | ≤ 0,10 |
| Interaction to Next Paint (INP), quando mensurável | ≤ 200 ms |
| JavaScript inicial próprio, incluindo Next.js e React, por rota | ≤ 145 KiB gzip |
| Aumento total de JavaScript dos efeitos por rota | ≤ 15 KiB gzip |
| Módulo carregado após interação de ponteiro | ≤ 6 KiB gzip |
| CSS inicial próprio por rota | ≤ 8 KiB gzip |
| Cada imagem carregada na página | ≤ 150 KB |

Conte uma vez cada arquivo JS ou CSS do site solicitado na navegação inicial, sem interação. Registre o tamanho em gzip, mesmo quando a hospedagem usar outra compressão. Meça separadamente os scripts de terceiros e os arquivos adiados. Para avaliar variação entre medições, compare a mediana de três execuções por tema quando o ambiente permitir.

Use `npm run build` para verificar a exportação estática. Para servir a versão de produção com o servidor local do Next.js, defina `PORTFOLIO_NEXT_START=1` no build e no start. No PowerShell:

```powershell
$env:PORTFOLIO_NEXT_START = "1"
npm run build
npm run start
```

Mantenha imagens fora da dobra com carga preguiçosa e dimensões reservadas. Dê prioridade a uma imagem apenas quando ela for o elemento de LCP. O build gera variantes WebP do retrato a partir do JPEG original. As fontes latinas são locais e o título tem preload.

Antes de acrescentar um efeito, registre seu custo em bytes e tempo de execução. Preserve os limites em ambos os temas, respeite `prefers-reduced-motion` e limite as animações a transformações e opacidade. A meta é Performance ≥ 95 e 100 em Acessibilidade, Boas práticas e SEO no mobile e no desktop.

A folha de movimento das páginas existentes só é aplicada em dispositivos com ponteiro preciso, hover e movimento reduzido desativado. Neles, o primeiro movimento elegível carrega o módulo de ponteiro. A página bilíngue da Fase 1 não carrega esse módulo ou sua folha de estilos.

Cursor adicional, inclinação e transição curta de entrada têm controles independentes em [data/effects.ts](../data/effects.ts). Alterar uma opção requer um novo build. O cursor nativo continua disponível.

O preview autenticado da Vercel pode responder com `X-Robots-Tag: noindex`. Registre essa diretiva à parte e use o build local para verificar as auditorias de SEO que dependem da indexação.

## Fase 1 do portfólio interativo

A página e os textos PT/EN são renderizados no build. O JavaScript da aplicação controla o diálogo mobile, a escolha de tema e o indicador da seção ativa. Os links de idioma levam a documentos com `lang`, canonical e hreflang próprios. O retrato mantém dimensões reservadas e usa as variantes WebP do build anterior. DM Sans e Newsreader são fontes locais.

ESLint e a configuração oficial do Next.js foram adicionados apenas às dependências de desenvolvimento. A página bilíngue não adia módulos de interatividade próprios nesta fase. Os próximos incrementos devem medir separadamente o JavaScript inicial e o carregado após interação.

Medições no build estático local, com Chrome sem extensões e perfis Lighthouse mobile e desktop. As colunas de tema estão na ordem **claro / escuro**.

| Página | Dispositivo | Performance | LCP | TBT máximo |
| --- | --- | ---: | ---: | ---: |
| Português | Mobile | 98 / 98 | 2,30 / 2,28 s | 27 ms |
| Inglês | Mobile | 98 / 99 | 2,28 / 2,27 s | 23 ms |
| Português | Desktop | 100 / 100 | 0,50 / 0,49 s | 0 ms |
| Inglês | Desktop | 100 / 100 | 0,49 / 0,49 s | 0 ms |

Acessibilidade, Boas práticas e SEO ficaram em 100 nas oito medições. O maior CLS foi de 0,0003. INP não foi medido na auditoria de navegação. JavaScript inicial em cada idioma: **135,63 KiB gzip**, incluindo Next.js e React. JavaScript próprio adiado: **0 KiB**.

A primeira rodada encontrou um 404 na requisição de favicon após a separação dos layouts de idioma. A referência a `/favicon.svg` foi fixada nos dois layouts e todas as auditorias foram repetidas. A maior parte do JavaScript inicial é compartilhada pelo framework. A folga restante até 2,5 s de LCP é de cerca de 0,20 s no mobile, por isso elementos gráficos da fase seguinte devem ficar fora do caminho crítico.

## Fase 2 do portfólio interativo

O hero tem SVG inline renderizado no servidor, com proporção reservada e sem requisição de imagem ou fonte extra. O texto e os links aparecem no HTML com o primeiro rótulo. Os três rótulos ocupam a mesma célula de grid, mantendo a altura durante a alternância.

O componente de alternância usa IntersectionObserver, preferência de movimento, visibilidade da aba e economia de dados quando o navegador oferece essa informação. O controle permite pausar manualmente. O SVG mantém sua composição estática em telas de toque e quando o visitante pede movimento reduzido. Nenhuma dependência foi adicionada.

No build estático local, com Chrome sem extensões, as notas de Acessibilidade, Boas práticas e SEO foram 100 nas oito auditorias. Os pares abaixo estão na ordem **claro / escuro**.

| Página | Desempenho mobile | Desempenho desktop | LCP mobile |
| --- | ---: | ---: | ---: |
| Português | 98 / 100 | 100 / 100 | 2,32 / 1,81 s |
| Inglês | 98 / 98 | 100 / 100 | 2,28 / 2,29 s |

O LCP no desktop ficou em aproximadamente 0,50 s. O CLS máximo foi 0,0003 e o TBT máximo foi 35 ms. O JavaScript inicial ficou em **136,12 KiB gzip** por idioma, um acréscimo de **0,49 KiB** em relação à Fase 1. JavaScript próprio adiado: **0 KiB**. INP não foi medido na auditoria de navegação.

## Fase 3 do portfólio interativo

Os detalhes de atuação e carreira usam `details/summary` nativos. O carrossel é uma lista com rolagem horizontal e CSS Scroll Snap. O código do cliente sincroniza a posição, os botões e as setas de teclado. As duas capas e os ícones de tecnologias são SVG próprios, renderizados no servidor, sem requisições adicionais.

O conteúdo permanece disponível sem JavaScript. As entradas por rolagem dependem do suporte a `animation-timeline: view()`, de ponteiro preciso e das preferências de movimento do visitante. Sem essa combinação, as seções aparecem com o mesmo conteúdo estático.

No build estático local, Acessibilidade, Boas práticas e SEO ficaram em 100 nas oito auditorias. As colunas apresentam **claro / escuro**.

| Página | Performance mobile | Performance desktop | LCP mobile |
| --- | ---: | ---: | ---: |
| Português | 98 / 98 | 100 / 100 | 2,32 / 2,29 s |
| Inglês | 98 / 98 | 100 / 100 | 2,29 / 2,28 s |

O LCP desktop ficou entre 0,49 e 0,50 s. O maior CLS foi 0,0003 e o maior TBT, 38 ms. O JavaScript inicial foi **136,78 KiB gzip** em cada idioma, **0,65 KiB** a mais que na Fase 2. JavaScript próprio adiado: **0 KiB**. Nenhuma dependência nova. A auditoria de navegação não mede INP.

O teste a 320 px detectou rolagem horizontal da página causada pelo texto acessível de um slide fora do visor. O próprio carrossel passou a ser o contêiner de posicionamento desse conteúdo, preservando a navegação horizontal apenas dentro da lista.
