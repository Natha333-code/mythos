# Busca global e links compartilháveis — Design

**Data:** 2026-12-20 · **Etapa 5 de 5** do roteiro do MYTHOS.

## Intenção

Com 10 tradições, ~140 histórias, 50+ divindades e ~100 termos, o leitor precisa achar qualquer coisa de qualquer página — e mandar o que achou para alguém.

## O que o leitor vê

- Botão **"Buscar"** no menu; atalhos `Ctrl+K` e `/`. Abre uma sobreposição com campo de busca e resultados instantâneos, agrupados: Tradições · Divindades · Histórias · Arquétipos · Glossário (no máximo 6 por grupo).
- Cada resultado mostra título, tradição e um trecho com o termo destacado. Setas ↑/↓ escolhem, Enter abre, Esc fecha.
- Busca **sem acento e sem caixa** ("osiris" → Osíris, "xango" → Xangô); várias palavras = todas precisam aparecer.
- **Compartilhar** em cada história: `navigator.share` quando existir (celular); senão copia o link e confirma "Link copiado".
- O **título da aba** acompanha a página ("Orfeu e Eurídice · Greco-Romana — MYTHOS").
- `#/glossario/<termo>` abre o glossário já filtrado (destino dos resultados de glossário).

## Arquitetura (decisão do Claude)

- `assets/js/search.js`: funções puras `MythosSearch.buildIndex(DATA)` e `MythosSearch.search(index, query, limitPerGroup)` — sem DOM, testáveis em Node.
- Ranking: correspondência no título/nome (peso 10, +5 se começa com o termo) > gancho/papel/definição (4) > tags/símbolo (3) > corpo do texto (1).
- `app.js`: sobreposição, atalhos, compartilhar, títulos de aba.

## Abordagens

1. **Índice em memória no navegador** — escolhida: o conteúdo inteiro já está carregado; resposta instantânea, sem dependências.
2. Biblioteca (Lunr/Fuse) via CDN — recursos que não precisamos, mais uma dependência externa.
3. Página de resultados separada — perde a fluidez de buscar sem sair da página.

## Verificação

`node --test tests/` com testes de busca (acentos, várias palavras, ranking, grupos, trecho destacado, consulta vazia) + validador. Render headless da sobreposição.
