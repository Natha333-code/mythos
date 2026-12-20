# Completar as 7 mitologias "Em breve" — Design

**Data:** 2026-12-20
**Etapa 1 de 5** do plano "levar o MYTHOS a outro nível" (as próximas: linha do tempo, mapa de arquétipos, ilustrações, busca global + links compartilháveis).

## Intenção

Hoje 7 dos 10 pinos do globo levam a uma página quase vazia ("em breve"). Completar essas mitologias no mesmo padrão das 3 prontas é o maior ganho imediato e a base das etapas seguintes (linha do tempo e arquétipos dependem de ter conteúdo em todas as tradições).

## Objetivos

- Egípcia, Celta, Hindu/Védica, Japonesa, Chinesa, Africana (Yorubá) e Mesoamericana passam a `complete: true`, com:
  - `genealogy`: 6–10 linhas "pais → filhos" (ou "origem → emanações" onde genealogia não é o modelo da tradição, ex.: Yorubá, Hindu);
  - `stories`: 12–15 histórias cada, no formato existente (`slug`, `title`, `hook`, `tags`, `body` com 3 parágrafos);
  - revisão de `tagline`, `summary`, `supreme`, `creationTheme`, `afterlife` quando necessário;
  - `deities` mantido (usado por outras telas).
- Glossário: +6 a 10 termos por mitologia nova.
- Publicar no GitHub Pages **uma mitologia por vez** (commit + push a cada uma).

## Não-objetivos

- Nenhuma mudança visual ou de navegação nesta etapa.
- Nada de imagens (vêm na etapa 4).

## Anti-objetivos (seria falha mesmo funcionando)

- Conteúdo inventado ou fatos errados. Textos originais, baseados em fontes reconhecidas; quando houver versões divergentes, dizer "em algumas versões…".
- Tratar Yorubá como religião "morta": é tradição viva (Candomblé, Santería). Tom respeitoso, presente do indicativo onde couber.
- Misturar Maia e Asteca sem dizer de qual povo cada história vem.
- Copiar trechos de traduções/sites.

## Restrições

- Site estático, sem build, servido pelo GitHub Pages (branch `master`, raiz).
- Português do Brasil, mesmo tom e extensão das histórias existentes.

## Abordagens consideradas

1. **Tudo dentro de `assets/js/data.js`** — mais simples, mas o arquivo passaria de ~675 para ~2.500 linhas, difícil de manter e revisar.
2. **Um arquivo por mitologia** (`assets/js/data/<slug>.js`), cada um registrando sua entrada em `window.MYTHOS_DATA.mythologies` — `data.js` fica só com `order`, glossário e as mitologias já existentes. **Escolhida** (decisão do Claude; o usuário delegou o "como"): commits pequenos por mitologia, e facilita as etapas seguintes.
3. JSON carregado via `fetch` — exigiria tornar o roteador assíncrono; mudança sem benefício agora.

## Detalhes deixados ao executor

- Seleção exata das histórias (priorizar as mais conhecidas e as que conversam com outras tradições: dilúvios, criação, submundo, trapaceiros).
- Ordem de execução: Egípcia, Hindu, Japonesa, Chinesa, Celta, Yorubá, Mesoamericana.
- Glossário: termos novos podem ficar no arquivo de cada mitologia (`MYTHOS_DATA.glossary.push(...)`).
