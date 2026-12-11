# Orçamento de performance

Valide a home e as páginas internas afetadas com Lighthouse em modo mobile, claro e escuro. Use sessões sem extensões sempre que possível e mantenha a mesma versão do Lighthouse e a mesma configuração de rede e CPU ao comparar resultados. Guarde os relatórios JSON fora do Git.

| Medição | Limite |
| --- | ---: |
| Largest Contentful Paint (LCP) | ≤ 2,5 s |
| Total Blocking Time (TBT) | ≤ 200 ms |
| Cumulative Layout Shift (CLS) | ≤ 0,10 |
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

Antes de acrescentar um efeito, registre seu custo em bytes e tempo de execução. Preserve os limites em ambos os temas, respeite `prefers-reduced-motion` e limite as animações a transformações e opacidade. Interrompa a sequência de mudanças se Performance cair abaixo de 95 no teste mobile local. A palavra decorativa da home usa SVG e CSS.

A folha de movimento só é aplicada em dispositivos com ponteiro preciso, hover e movimento reduzido desativado. Neles, o primeiro movimento elegível carrega o único módulo de ponteiro. Quando o navegador não oferece `view()`, esse módulo usa IntersectionObserver. Sem JavaScript, as seções continuam visíveis. A faixa da home tem um controle de pausa acessível pelo teclado.

Cursor adicional, inclinação e transição curta de entrada têm controles independentes em [data/effects.ts](../data/effects.ts). Alterar uma opção requer um novo build. O cursor nativo continua disponível.

O preview autenticado da Vercel pode responder com `X-Robots-Tag: noindex`. Registre essa diretiva à parte e use o build local para verificar as auditorias de SEO que dependem da indexação.
