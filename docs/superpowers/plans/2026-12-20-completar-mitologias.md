# Completar as 7 mitologias "Em breve" — Plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tornar completas (panteão + 12–15 histórias + glossário) as mitologias Egípcia, Hindu, Japonesa, Chinesa, Celta, Yorubá e Mesoamericana, publicando uma por vez.

**Architecture:** Cada mitologia nova vive em `assets/js/data/<slug>.js`, que sobrescreve `window.MYTHOS_DATA.mythologies.<slug>` e faz `MYTHOS_DATA.glossary.push(...)`. Os scripts carregam depois de `data.js` e antes de `app.js`. Um validador Node (`tests/validate-data.js`) carrega todos os arquivos de dados num sandbox `vm` e checa o esquema.

**Tech Stack:** HTML/CSS/JS puros, GitHub Pages; Node 26 apenas para o validador (sem dependências).

**Spec:** `docs/superpowers/specs/2026-12-20-completar-mitologias-design.md`

## Global Constraints

- Português do Brasil; tom e extensão iguais às histórias existentes (hook de 1 frase, `body` com exatamente 3 parágrafos).
- Textos originais e factuais; versões divergentes sinalizadas ("em algumas versões…"); nada copiado de traduções.
- Yorubá tratada como tradição viva; Mesoamericana sempre identifica o povo (Maia ou Asteca/Mexica) em cada história.
- Strings JS sempre com aspas duplas (nomes como Ma'at contêm apóstrofo).
- Cada mitologia: `complete: true`, `genealogy` 6–10 linhas, `stories` 12–15, `deities` mantido, `+6–10` termos de glossário.
- Commit e `git push` após cada mitologia (regra do usuário).

## Review Focus

1. Ordem dos `<script>`: arquivo em `data/` carregado antes de `data.js` quebra tudo silenciosamente → validador roda os arquivos na ordem lida do `index.html`.
2. Aspas/apóstrofos ou crase dentro de strings quebrando a sintaxe → validador falha com erro de sintaxe apontando o arquivo.
3. Slug de história duplicado dentro da mesma mitologia (a rota `#/mitologia/x/slug` abriria a errada) → teste de unicidade.
4. Termo de glossário com `myth` inexistente (cor errada) ou termo duplicado → teste.
5. Comparador e home dependem de `supreme`, `creationTheme`, `afterlife`, `code`, `color`, `lat`, `lon` → teste de campos obrigatórios para toda mitologia em `order`.

---

### Task 1: Validador de dados + estrutura `assets/js/data/`

**Files:**
- Create: `tests/validate-data.js`
- Create: `assets/js/data/.gitkeep`
- Modify: `README.md` (seção Estrutura: mencionar `js/data/<slug>.js` e `node tests/validate-data.js`)

**Interfaces:**
- Produces: comando `node tests/validate-data.js` — imprime `OK: N mitologias, M completas, G termos` e sai com 0; em falha imprime cada erro (`[slug] mensagem`) e sai com 1.

- [ ] **Step 1:** Escrever `tests/validate-data.js`: lê `index.html`, extrai os `src` de `<script>` locais que começam com `assets/js/data` (em ordem), executa cada um num `vm.createContext({ window: {} })`. Checagens:
  - todo slug em `order` existe em `mythologies`, com `code, name, region, era, color, lat, lon, tagline, supreme.name, supreme.note, creationTheme, afterlife, summary` e `deities.length >= 3`;
  - se `complete`: `genealogy.length` 6–10 (cada linha com `parents` string e `children` array não vazio) — exceto `greek`, `mesopotamian`, `norse` que são legados (só exigir ≥ 1); `stories.length` 12–15 (legados: ≥ 1); cada história com `slug` em kebab-case `/^[a-z0-9-]+$/`, `title`, `hook`, `tags.length >= 1`, `body.length === 3`; slugs únicos na mitologia;
  - glossário: `myth` é `null` ou chave de `mythologies`; `term` único (case-insensitive).
- [ ] **Step 2:** Rodar `node tests/validate-data.js` → esperado `OK: 10 mitologias, 3 completas, 30 termos`.
- [ ] **Step 3:** Prova de que falha: temporariamente duplicar um slug em `data.js`, rodar, ver erro `[greek] slug duplicado`, reverter.
- [ ] **Step 4:** Commit + push (`Add data validator and per-mythology data folder`).

### Task 2–8: Uma mitologia por tarefa

Ordem: **2 Egípcia (`egyptian`)**, **3 Hindu (`hindu`)**, **4 Japonesa (`japanese`)**, **5 Chinesa (`chinese`)**, **6 Celta (`celtic`)**, **7 Yorubá (`african`)**, **8 Mesoamericana (`mesoamerican`)**.

**Files (por tarefa):**
- Create: `assets/js/data/<slug>.js`
- Modify: `index.html` (novo `<script src="assets/js/data/<slug>.js">` logo após os scripts de dados anteriores, antes de `background.js`)
- Modify: `assets/js/data.js` (apagar o bloco placeholder da mitologia; manter a entrada em `order`)

**Interfaces:**
- Consumes: `node tests/validate-data.js` (Task 1).
- Produces: `window.MYTHOS_DATA.mythologies.<slug>` com `complete: true`.

- [ ] **Step 1:** Escrever o arquivo no formato:
  ```js
  /* <Nome> — textos originais escritos a partir de pesquisa factual. */
  window.MYTHOS_DATA.mythologies.<slug> = { code, name, region, era, color, lat, lon, complete: true, tagline, supreme, creationTheme, afterlife, summary, deities: [...], genealogy: [...], stories: [...] };
  window.MYTHOS_DATA.glossary.push( { term, myth: "<slug>", def }, ... );
  ```
  Reaproveitar `code`, `color`, `lat`, `lon`, `region`, `era` do placeholder. Histórias sugeridas (ajustáveis):
  - **Egípcia:** criação em Heliópolis; Osíris e Set; Ísis reúne Osíris; Hórus contra Set; viagem noturna de Rá e Apófis; Sekhmet e a cerveja vermelha; Ísis e o nome secreto de Rá; pesagem do coração; Thoth e os dias epagômenos; Ptah cria pela palavra; Anúbis e o embalsamamento; o náufrago; Bastet; Khnum molda os humanos no torno.
  - **Hindu:** Purusha/criação; Batimento do Oceano de Leite; Narasimha; Vamana e os três passos; Matsya e o dilúvio de Manu; Ganesha e a cabeça de elefante; Descida do Ganges; Shiva bebe o veneno (Nilakantha); Durga e Mahishasura; Rama e o resgate de Sita; Krishna ergue o Govardhana; Savitri e Yama; Nachiketa e a Morte; Indra e Vritra.
  - **Japonesa:** Izanagi e Izanami criam as ilhas; Izanami em Yomi; nascimento de Amaterasu, Tsukuyomi e Susanoo; Amaterasu na caverna; Susanoo e Yamata no Orochi; espada Kusanagi; Coelho de Inaba; Ōkuninushi e as provações; Ninigi desce à Terra; Umisachi e Yamasachi; Tsukuyomi e Uke Mochi; Urashima Tarō; Yamato Takeru.
  - **Chinesa:** Pangu; Nüwa cria os humanos; Nüwa repara o céu; Hou Yi e os dez sóis; Chang'e e a Lua; Gun e Yu e o dilúvio; Fuxi; Shennong prova as ervas; Huangdi contra Chiyou; Gonggong derruba o pilar; Kuafu persegue o sol; Jingwei enche o mar; o Vaqueiro e a Tecelã; Sun Wukong desafia o Céu.
  - **Celta:** Tuatha Dé Danann chegam; Primeira e Segunda Batalha de Mag Tuired; Nuada e a mão de prata; Lugh nos portões de Tara; Dagda e o caldeirão; Filhos de Lir; Cú Chulainn ganha o nome; Cú Chulainn e Morrígan; Táin Bó Cúailnge; Fionn e o Salmão da Sabedoria; Oisín em Tír na nÓg; Pwyll e Annwn (galês); Taliesin e o caldeirão de Ceridwen; Blodeuwedd.
  - **Yorubá:** Obatalá cria a terra; Obatalá e o vinho de palma; Oduduwa; Orunmilá e o Ifá; Exu e o chapéu de duas cores; Xangô, rei de Oyó; Oiá e os ventos; Oxum salva o mundo (orixás sem ela); Ogum abre o caminho; Iemanjá mãe das águas; Obaluaê e as chagas; Olokun e as águas; Oxóssi e a flecha única.
  - **Mesoamericana:** cinco sóis (Asteca); Nanahuatzin e Tecciztécatl em Teotihuacan; Quetzalcóatl busca os ossos em Mictlán; Huitzilopochtli nasce em Coatepec; fundação de Tenochtitlan; queda de Quetzalcóatl (Tollan); Tezcatlipoca e o espelho; viagem a Mictlán; criação no Popol Vuh (Maia); homens de barro e de madeira; gêmeos heróis em Xibalbá; jogo de bola contra os senhores de Xibalbá; Sete Arara (Vucub Caquix); Ixchel.
- [ ] **Step 2:** Adicionar o `<script>` no `index.html` e remover o placeholder de `data.js`.
- [ ] **Step 3:** `node tests/validate-data.js` → `OK: 10 mitologias, <n> completas, ...` com `n` aumentando 1.
- [ ] **Step 4:** Smoke test local: servir com `npx serve .` (ou `python -m http.server`), checar com `curl` que `index.html` e o novo `.js` respondem 200; conferir no navegador (pelo usuário) a página `#/mitologia/<slug>`, uma história completa e o comparador.
- [ ] **Step 5:** Commit + push (`Complete <Nome> mythology: pantheon, N stories, glossary`).

### Task 9: Fechamento

- [ ] Atualizar `README.md` (Destaques: "Dez mitologias completas"; remover a lista "Em breve").
- [ ] `node tests/validate-data.js` → `OK: 10 mitologias, 10 completas, ...`.
- [ ] Commit + push; conferir `gh api repos/Natha333-code/mythos/pages` com `status: built`.
