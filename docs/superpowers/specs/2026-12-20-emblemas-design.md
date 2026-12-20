# Emblemas das divindades — Design

**Data:** 2026-12-20 · **Etapa 4 de 5** do roteiro do MYTHOS.

## Intenção

Dar rosto visual às tradições sem quebrar a identidade sóbria do site: cada divindade principal ganha um emblema — o símbolo pelo qual ela é reconhecida na própria tradição — e cada mitologia ganha um emblema-assinatura.

## O que o leitor vê

- Na página de cada mitologia, nova seção **"Divindades principais"** (antes do panteão): 5–6 cartões com emblema, nome, papel e "Símbolo: …" explicando o emblema.
- No cabeçalho da mitologia e nos cartões da página inicial, o **emblema da tradição** (ex.: ankh, Yggdrasil, torii, yin-yang, búzio, Pedra do Sol).

## Estilo (decisão do Claude)

- Ícones vetoriais (SVG) desenhados à mão, `viewBox 0 0 48 48`, **traço** de 1,6 px, cantos arredondados, sem preenchimento (salvo pequenos detalhes), na cor da tradição (`currentColor`).
- Geométricos e simples, coerentes com o fundo generativo; nenhuma representação de rosto ou figura humana de divindade (evita estereótipo e questões religiosas — usa-se o atributo, não a imagem do deus).

## Dados

- `assets/js/icons.js` → `window.MYTHOS_ICONS = { chave: "<markup SVG interno>" }` + helper de renderização.
- `assets/js/data/pantheon.js` → `MYTHOS_DATA.pantheon[slug] = { emblem, emblemNote, deities: [{ name, role, symbol, icon }] }`.

## Abordagens

1. **SVG em traço, desenhado no código** — escolhida: leve, nítido, consistente, recolorível, sem licenças.
2. Imagens geradas por IA — estilo inconsistente entre 50+ peças, peso alto, destoa do visual atual.
3. Imagens de museus em domínio público — licenças variadas, estilos heterogêneos, peso.

## Verificação

Validador: toda mitologia de `order` tem `pantheon` com 4–6 divindades; `name/role/symbol` preenchidos; todo `icon` e `emblem` existe em `MYTHOS_ICONS`. Folha de contatos com todos os ícones renderizada e revisada visualmente; capturas da página de mitologia e da home.
