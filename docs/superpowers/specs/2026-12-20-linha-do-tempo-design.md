# Linha do tempo comparativa — Design

**Data:** 2026-12-20 · **Etapa 2 de 5** do roteiro do MYTHOS.

## Intenção

Mostrar, numa só tela, quando cada tradição viveu e quando seus mitos foram registrados — e deixar o leitor perceber simultaneidades (o Rig Veda e as tábuas micênicas; o Kojiki e a Era Viking) e saltar dali para as histórias.

## O que o leitor vê

- Nova página `#/linha-do-tempo` (link "Linha do tempo" no menu). `#/linha-do-tempo/<slug>` abre já com uma tradição selecionada.
- Eixo horizontal de **3500 a.C. a hoje**, escala linear, marcas a cada 500 anos.
- Uma faixa por mitologia (na ordem de `order`), na cor da tradição:
  - **barra** = período em que a tradição foi praticada; tradições vivas (Hindu, Japonesa, Chinesa, Yorubá) seguem até hoje com ponta aberta; origem incerta aparece com início esmaecido;
  - **marcos** (losangos) = fontes e eventos-chave (ex.: Textos das Pirâmides, Rig Veda, Homero, Kojiki, Edda, Popol Vuh).
- Clicar no nome, na barra ou num marco **seleciona** a tradição: abaixo aparece um painel com todos os marcos dela em ordem, cada um com data, descrição e, quando houver, link para a história relacionada; o marco clicado fica destacado.
- Na página de cada mitologia, botão "Ver na linha do tempo".
- Celular: a área do gráfico rola na horizontal, com os nomes fixos à esquerda; o painel de detalhes é a forma de leitura principal.

## Dados

Novo `assets/js/data/timeline.js` → `MYTHOS_DATA.timeline[slug] = { span: { from, to, fromLabel, toLabel, living, fuzzyStart }, events: [{ year, when, text, story? }] }`. `year` (negativo = a.C.) só posiciona; `when` é o texto exibido ("c. 1500 a.C."). 4–8 marcos por tradição, com datas aproximadas assumidas como tal.

## Anti-objetivos

- Precisão falsa: datas incertas sempre com "c." ou intervalo; nada de "data de criação do mito".
- Marcos sobrepostos ilegíveis: o painel lista tudo; marcos próximos se deslocam verticalmente.

## Abordagens

1. **HTML/CSS com posições em %** (escolhida — decisão do Claude): sem dependência nova, acessível (botões reais), combina com o resto do site.
2. SVG desenhado à mão — mais controle gráfico, pior para texto e acessibilidade.
3. D3 (já carregado para o globo) com zoom — mais poderoso, mas complexidade que esta etapa não pede.

## Verificação

- Validador: toda mitologia de `order` tem linha do tempo; `from < to`; anos entre −3500 e hoje; `when`/`text` preenchidos; `story` existe na mitologia.
- Render em Chrome headless: 10 faixas, nº de marcos = nº de eventos, rota com slug abre o painel certo.
