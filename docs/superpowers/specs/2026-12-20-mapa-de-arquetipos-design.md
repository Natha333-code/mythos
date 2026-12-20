# Mapa de arquétipos — Design

**Data:** 2026-12-20 · **Etapa 3 de 5** do roteiro do MYTHOS.

## Intenção

Mostrar que tradições sem contato entre si contam histórias com a mesma estrutura — dilúvios, gigantes cujo corpo vira mundo, descidas ao submundo, proibições quebradas — e levar o leitor de uma história a suas "primas" em outras culturas.

## O que o leitor vê

- Nova página `#/arquetipos` (link "Arquétipos" no menu); `#/arquetipos/<slug>` abre um tema selecionado.
- **Grade**: 12 temas (linhas) × 10 tradições (colunas, pelo código colorido). Um ponto na cor da tradição marca onde há histórias daquele tema; o número no ponto indica quantas.
- Clicar num tema (ou num ponto) abre o **painel**: nome, o que define o arquétipo, "o que muda entre as versões" e as histórias agrupadas por tradição — cada uma com uma nota de uma linha sobre como o tema aparece e link para a história. Clicar num ponto destaca a tradição no painel.
- Em cada página de história, etiquetas "Arquétipos" levam ao tema no mapa.
- Celular: a grade rola na horizontal com os nomes dos temas fixos à esquerda.

## Temas (decisão do Claude)

Dilúvio · O corpo que vira mundo · Humanos moldados do barro · Descida ao mundo dos mortos · O trapaceiro · O eixo do mundo · O dom roubado dos deuses · O preço da sabedoria · O combate contra a serpente do caos · A origem do sol e da lua · A divindade que se retira · A proibição quebrada · O tempo do Outro Mundo · Morte e renascimento.

(Lista final pode cortar temas com menos de 2 tradições.)

## Dados

`assets/js/data/archetypes.js` → `MYTHOS_DATA.archetypes = [{ slug, name, summary, contrast, refs: [{ myth, story, note }] }]`. Cada ligação deve se apoiar no texto da história já publicado no site.

## Anti-objetivos

- Forçar paralelos: só entra uma história se o tema estiver de fato no texto dela.
- Sugerir difusão ou origem comum onde não há evidência — o texto fala em semelhança de estrutura, não em "cópia".

## Abordagens

1. **Grade HTML (matriz)** — escolhida: legível, comparável de relance, acessível, mesmo padrão da linha do tempo.
2. Grafo de rede com D3 — visual chamativo, mas embaralha com ~100 nós e é ruim no celular.
3. Só lista de cartões — simples, mas perde a comparação entre tradições.

## Verificação

Validador: slug único; `name/summary/contrast` preenchidos; ≥ 2 tradições distintas por tema; toda `story` existe na mitologia; `note` preenchida; sem história repetida no mesmo tema. Render headless: nº de linhas e pontos da grade, painel da rota com slug, etiquetas na página de história.
