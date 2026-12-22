# MYTHOS — Mitologias do Mundo

Site interativo com um repositório das principais mitologias do mundo: panteões, histórias marcantes, glossário e comparador entre tradições.

## Destaques

- **Identidade de atlas celeste** — azul-lápis, latão, pergaminho e verdete; Bodoni Moda (títulos) e Literata (leitura).
- **Esfera armilar interativa** na abertura (canvas 2D + d3): a Terra no centro com as regiões de cada tradição e os dez emblemas girando no anel da eclíptica — arraste para girar, clique num emblema para abrir a tradição.
- **Dez mitologias completas** — Greco-Romana, Suméria/Mesopotâmica, Nórdica, Egípcia, Hindu/Védica, Japonesa, Chinesa, Celta, Africana (Yorubá) e Mesoamericana — cada uma com panteão, 12–15 histórias e páginas de leitura individuais.
- **Linha do tempo comparativa** — de 3500 a.C. até hoje, com o período de cada tradição e os marcos e fontes escritas, ligados às histórias.
- **Mapa de arquétipos** — 14 temas (dilúvio, trapaceiro, descida ao submundo, corpo que vira mundo…) cruzados com as 10 tradições, com as histórias de cada versão.
- **Emblemas em traço (SVG)** — 59 ícones desenhados no código: o atributo de cada divindade principal (raio de Zeus, Mjölnir, wedjat, oxé de Xangô…) e um emblema por tradição.
- **Endereços reais e SEO** — cada página (`mitologia/…`, `historia/…`, `divindade/…`, `arquetipos/…` e as seções) tem HTML próprio, com título, descrição, imagem, links e dados estruturados, além de `sitemap.xml`, `robots.txt` e `404.html`. Depois de mudar textos ou o `index.html`, rode `node tools/gen_pages.js`; para mudar de domínio, troque antes o `<link rel="canonical">` do `index.html`. Nas páginas de história e divindade, as imagens (`assets/img/`) são refeitas com `node tools/gen_share.js`.
- **História do dia** — na página inicial, escolhida pela data; passa pelas 141 histórias alternando as tradições (`assets/js/daily.js`).
- **Páginas das divindades** — 51 páginas (`divindade/greek/zeus/`) com quem é, culto, família, histórias, fontes e figuras parecidas em outras tradições (`assets/js/data/deities.js`).
- **Obras de arte** — pinturas e peças em domínio público nas 141 histórias, com legenda e origem (`assets/js/data/artworks.js`, imagens em `assets/img/obras/`).
- **Busca global** (`Ctrl+K` ou `/`) — tradições, divindades, histórias, arquétipos e glossário, sem diferença de acentos, com navegação por teclado.
- **Links compartilháveis** — botão de compartilhar em cada história e título de aba por página.
- **Glossário** com quase 100 termos, com busca, e **comparador** lado a lado entre quaisquer duas tradições.

## Stack

HTML, CSS e JavaScript puros e só um passo de geração (`node tools/gen_pages.js`), que monta as páginas e junta os scripts em `assets/js/mythos.js` (a lista e a ordem ficam em `tools/site.js`). Letras (`assets/fonts/`), d3-geo e o mapa (`assets/terra/`) são servidos pelo próprio site, e uma Content-Security-Policy no `index.html` limita o que o navegador pode carregar. A navegação usa a History API sobre páginas estáticas geradas; os links antigos com `#/…` continuam funcionando (`assets/js/pages.js`).

## Rodando localmente

Basta servir a pasta como arquivos estáticos (abrir `index.html` diretamente via `file://` não funciona por causa dos `fetch`/módulos — use um servidor local simples), por exemplo:

```bash
npx serve .
```

## Estrutura

```
index.html
assets/
  css/style.css     — design system e layout
  js/data.js        — ordem das mitologias, glossário e mitologias originais
  js/data/<slug>.js — uma mitologia por arquivo (carregado após data.js)
  js/app.js         — roteador e renderização das páginas
  js/armillary.js   — esfera armilar da abertura (canvas 2D + d3)
  js/icons.js       — biblioteca de emblemas SVG
  js/search.js      — índice e ranking da busca global (sem DOM)
```

## Validando o conteúdo

```bash
node tests/validate-data.js   # esquema de todo o conteúdo
node --test tests/             # testes da busca
```

Carrega os scripts de dados na ordem do `index.html` e confere o esquema de cada mitologia (campos, histórias, slugs únicos) e do glossário.
