/* Router e renderização das páginas do site MYTHOS. */
(function () {
  "use strict";
  const DATA = window.MYTHOS_DATA;
  const app = document.getElementById("app-main");

  // Endereço da pasta do site, seja qual for a página aberta (…/mythos/ ou …/mythos/historia/…/).
  const ROOT = new URL("../../", document.currentScript.src).href;
  // As páginas geradas por tools/gen_pages.js trazem a rota pronta; daqui em diante vale o endereço com "#".
  // Só pode acontecer aqui, no último script: os anteriores usam caminhos relativos à página gerada.
  const rotaPronta = document.documentElement.dataset.rota;
  if (rotaPronta) history.replaceState(history.state, "", ROOT + (location.hash || rotaPronta));

  // Endereço próprio da história ou divindade aberta (o que mostra cartão ao ser compartilhado), ou null.
  function ownUrl(parts) {
    const m = parts[0] === "mitologia" && DATA.mythologies[parts[1]];
    if (!m) return null;
    if (parts[2] === "divindade") return window.MythosDeities.find(DATA, parts[1], parts[3]) ? `${ROOT}divindade/${parts[1]}/${parts[3]}/` : null;
    return m.stories.some((s) => s.slug === parts[2]) ? `${ROOT}historia/${parts[1]}/${parts[2]}/` : null;
  }
  const routeParts = () => (location.hash || "#/").replace(/^#\//, "").split("/").filter(Boolean);

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function mythBySlug(slug) { return DATA.mythologies[slug]; }

  // ---------------------------------------------------------------- ATLAS
  function renderHome() {
    const porEra = [...DATA.order].sort((a, b) => DATA.timeline[a].span.from - DATA.timeline[b].span.from);
    const catalogo = porEra.map((slug) => {
      const m = DATA.mythologies[slug];
      return `<li><a href="#/mitologia/${slug}">
        ${mythosIcon(DATA.pantheon[slug].emblem)}
        <span><strong>${esc(m.name)}</strong><span class="regiao">${esc(m.region)} — ${esc(m.era)}</span></span>
        <span class="conta">${m.stories.length} histórias</span></a></li>`;
    }).join("");

    const hoje = new Date();
    const dia = window.MythosDaily.storyOfDay(DATA, hoje);
    const md = DATA.mythologies[dia.myth];
    const dataPorExtenso = hoje.toLocaleDateString("pt-BR", { day: "numeric", month: "long" });

    app.innerHTML = `
      <section class="prancha">
        <div class="legenda">
          <h1>Mitologias <span>do Mundo</span></h1>
          <p>Dez tradições, das margens do Nilo às montanhas do México. Gire a esfera e escolha um céu.</p>
          <div class="leitura vazia" id="leitura" aria-live="polite"><small>Escolha um emblema no anel para abrir a tradição.</small></div>
        </div>
        <div class="esfera-moldura">
          <canvas id="esfera" role="img" aria-label="Esfera armilar: a Terra no centro e os emblemas das dez tradições no anel da eclíptica. A lista das tradições está logo abaixo."></canvas>
        </div>
      </section>
      <section class="do-dia" aria-labelledby="do-dia-titulo" style="--myth-color:${md.color}">
        ${mythosIcon(DATA.pantheon[dia.myth].emblem, "do-dia-emblema")}
        <div>
          <p class="do-dia-data" id="do-dia-titulo">História do dia, ${esc(dataPorExtenso)}</p>
          <h2><a href="#/mitologia/${dia.myth}/${dia.story.slug}">${esc(dia.story.title)}</a></h2>
          <p class="do-dia-hook">${esc(dia.story.hook)}</p>
          <a class="story-link" href="#/mitologia/${dia.myth}/${dia.story.slug}">Ler a história &rarr;</a>
          <p class="do-dia-origem">Da tradição <a href="#/mitologia/${dia.myth}">${esc(md.name)}</a>. Amanhã, uma história de outro lugar.</p>
        </div>
      </section>
      <section class="indice" aria-labelledby="indice-titulo">
        <h2 id="indice-titulo">As dez tradições</h2>
        <p>Em ordem de antiguidade, das cidades da Suméria às tradições que florescem até hoje.</p>
        <ul class="catalogo">${catalogo}</ul>
      </section>
    `;

    const canvas = document.getElementById("esfera");
    if (!canvas || !window.MythosArmillary) return;
    const leitura = document.getElementById("leitura");
    const itens = DATA.order.map((slug) => {
      const m = DATA.mythologies[slug];
      return { slug, nome: m.name, regiao: m.region, era: m.era, emblema: DATA.pantheon[slug].emblem, lat: m.lat, lon: m.lon };
    });
    if (window.__mythosSphere) window.__mythosSphere.destroy();
    window.__mythosSphere = window.MythosArmillary.init(canvas, itens, {
      estatico: /[?&]estatico\b/.test(location.search),
      onHover(s) {
        if (!s) {
          leitura.className = "leitura vazia";
          leitura.innerHTML = "<small>Escolha um emblema no anel para abrir a tradição.</small>";
          return;
        }
        leitura.className = "leitura";
        leitura.innerHTML = `${mythosIcon(s.emblema)}<b>${esc(s.nome)}</b><small>${esc(s.regiao)} — ${esc(s.era)}</small>`;
      },
      onPick(s) { location.hash = `#/mitologia/${s.slug}`; },
    });
  }

  // ---------------------------------------------------------- MYTHOLOGY
  function renderMythology(slug) {
    const m = mythBySlug(slug);
    if (!m) return renderNotFound();

    let genealogyHtml, storiesHtml;

    const pt = DATA.pantheon[slug];
    const deitiesHtml = pt ? `
        <div class="detail-section" style="--myth-color:${m.color}">
          <h2>Divindades principais</h2>
          <p class="cs-caption">Escolha uma para ler sua história, seu culto e com quem se parece em outras tradições.</p>
          <div class="deity-cards">
            ${pt.deities.map((d) => `
              <a class="deity-card" href="${window.MythosDeities.url(slug, d)}">
                ${mythosIcon(d.icon, "deity-icon")}
                <div>
                  <h3>${esc(d.name)}</h3>
                  <p class="deity-role">${esc(d.role)}</p>
                  <p class="deity-symbol">Símbolo: ${esc(d.symbol)}</p>
                </div>
              </a>`).join("")}
          </div>
        </div>
        <div class="divider"><hr></div>` : "";

    if (m.complete) {
      const consteSvg = window.MythosConstellation
        ? window.MythosConstellation.svg(m.genealogy, { highlight: pt ? pt.deities.map((d) => d.name) : [], color: m.color, href: (n) => window.MythosDeities.link(DATA, slug, n).url })
        : "";
      genealogyHtml = `
        <section class="detail-section cs-section" style="--myth-color:${m.color}">
          <h2>Constelação da tradição</h2>
          <p class="cs-caption">Cada família é uma constelação própria; as gerações descem de cima para baixo.</p>
          ${window.MythosConstellation ? window.MythosConstellation.legend(m.genealogy) : ""}
          <p class="cs-hint" hidden>Arraste para os lados para ver a constelação inteira.</p>
          <div class="cs-scroll">${consteSvg}</div>
          <details class="cs-list">
            <summary>Ver a genealogia em lista</summary>
            ${m.genealogy.map((row) => `
              <div class="geneo-row">
                <span class="geneo-pill">${esc(row.parents)}</span>
                <span class="geneo-arrow">&rarr;</span>
                ${row.children.map((c) => `<span class="geneo-child">${esc(c)}</span>`).join("")}
              </div>`).join("")}
          </details>
        </section>
        <div class="divider"><hr></div>`;

      storiesHtml = `
        <div class="detail-section"><h2>Histórias marcantes</h2></div>
        <div class="story-list">
          ${m.stories.map((s) => `
            <div class="story-item" data-slug="${s.slug}" style="--myth-color:${m.color}">
              <div class="story-summary">
                <div>
                  <h3><button type="button" class="story-open" aria-expanded="false" aria-controls="historia-${s.slug}">${esc(s.title)}</button></h3>
                  <p>${esc(s.hook)}</p>
                </div>
                <span class="story-toggle" aria-hidden="true">+</span>
              </div>
              <div class="story-body" id="historia-${s.slug}">
                <div class="story-tags">${s.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
                ${(s.body.length > 3 ? s.body.slice(0, 2) : s.body).map((p) => `<p>${esc(p)}</p>`).join("")}
                <a class="story-link" href="#/mitologia/${slug}/${s.slug}">${s.body.length > 3 ? "Continuar a leitura" : "Ver as fontes e histórias parentes"} &rarr;</a>
              </div>
            </div>`).join("")}
        </div>`;
    } else {
      genealogyHtml = `
        <div class="detail-section">
          <h2>Panteão em destaque</h2>
          <p class="soon-note">Árvore genealógica completa em breve. Divindades principais:</p>
          <div class="deity-list">
            ${m.deities.map((d) => `<span class="deity-pill"><b>${esc(d.name)}</b> — <span>${esc(d.role)}</span></span>`).join("")}
          </div>
        </div>`;
      storiesHtml = `
        <div class="detail-section">
          <h2>Histórias marcantes</h2>
          <p class="soon-note">Histórias completas desta tradição chegam em breve.</p>
        </div>`;
    }

    app.innerHTML = `
      <div class="breadcrumb page-enter"><a href="#/">Atlas</a> / ${esc(m.name)}</div>
      <div class="detail-header" style="--myth-color:${m.color}">
        ${pt ? `<span class="detail-emblem" title="${esc(pt.emblemNote)}">${mythosIcon(pt.emblem)}</span>` : ""}
        <div class="detail-badge-row">
          <div class="detail-badge">${m.code}</div>
          <div class="detail-meta"><b>${esc(m.region)}</b> — ${esc(m.era)}</div>
        </div>
        <h1>${esc(m.name)}</h1>
        <p class="detail-tagline">${esc(m.tagline)}</p>
        <p class="detail-summary">${esc(m.summary)}</p>
      </div>
      <div class="divider"><hr></div>
      ${genealogyHtml}
      ${deitiesHtml}
      ${storiesHtml}
      <div class="detail-actions" style="--myth-color:${m.color}">
        <a class="btn btn-accent" href="#/comparar/${slug}">Comparar com outra mitologia</a>
        <a class="btn" href="#/linha-do-tempo/${slug}">Ver na linha do tempo</a>
        <a class="btn" href="#/">&larr; Voltar ao atlas</a>
      </div>
    `;
    fitConstellation(true);
  }

  // Em telas estreitas a constelação rola para os lados: avisa e começa pela divindade principal.
  function fitConstellation(center) {
    const box = document.querySelector(".cs-scroll");
    if (!box) return;
    const overflow = box.scrollWidth > box.clientWidth + 1;
    document.querySelector(".cs-hint").hidden = !overflow;
    if (!center || !overflow) return;
    const target = box.querySelector(".cs-star.is-main .cs-shape") || box.querySelector(".cs-star .cs-shape");
    if (!target) return;
    const t = target.getBoundingClientRect(), b = box.getBoundingClientRect();
    box.scrollLeft += t.left + t.width / 2 - (b.left + b.width / 2);
  }
  window.addEventListener("resize", () => fitConstellation(false));

  // -------------------------------------------------------------- STORY
  const rich = (t) => esc(t).replace(/\*([^*]+)\*/g, "<cite>$1</cite>"); // *título* → itálico

  function sourcesHtml(e, title) {
    if (!e) return "";
    return `
      <section class="lp-sources" aria-labelledby="fontes-titulo">
        <h2 id="fontes-titulo">${title}</h2>
        <ul>${(e.from || e).map((t) => `<li>${rich(t)}</li>`).join("")}</ul>
        ${e.note ? `<p>${rich(e.note)}</p>` : ""}
      </section>`;
  }

  // obra de arte ligada à história: as deitadas ocupam a coluna, as em pé levam a legenda ao lado
  function artworkHtml(mythSlug, storySlug) {
    const a = ((DATA.artworks || {})[mythSlug] || {})[storySlug];
    if (!a) return "";
    return `
      <figure class="obra${a.w > a.h ? "" : " is-tall"}${a.h > a.w * 2.2 ? " is-slim" : ""}${a.round ? " is-round" : ""}${a.print ? " is-print" : ""}">
        <img src="${ROOT}assets/img/obras/${mythSlug}/${storySlug}.jpg" width="${a.w}" height="${a.h}" alt="${esc(a.alt)}" loading="lazy" decoding="async">
        <figcaption>
          <cite>${esc(a.title)}</cite>
          <span>${esc(a.artist)}, ${esc(a.year)}<br>${esc(a.place)}</span>
          <p>${esc(a.note)}</p>
          <a href="${esc(a.source)}" target="_blank" rel="noopener">Ver a obra na origem</a>
        </figcaption>
      </figure>`;
  }

  function renderStory(mythSlug, storySlug) {
    const m = mythBySlug(mythSlug);
    if (!m || !m.complete) return renderNotFound();
    const idx = m.stories.findIndex((s) => s.slug === storySlug);
    if (idx === -1) return renderNotFound();
    const s = m.stories[idx];
    const next = m.stories[idx + 1];

    const prev = m.stories[idx - 1];
    const parentes = DATA.archetypes.filter((a) => a.refs.some((r) => r.myth === mythSlug && r.story === storySlug));
    const notaParentes = parentes.length ? `
      <aside class="mg-note" aria-label="Histórias parentes em outras tradições">
        <h2>Parentes em outras tradições</h2>
        ${parentes.map((a) => `
          <div class="mg-theme">
            <a class="mg-theme-name" href="#/arquetipos/${a.slug}">${esc(a.name)}</a>
            <ul>${a.refs.filter((r) => !(r.myth === mythSlug && r.story === storySlug)).map((r) => {
              const om = DATA.mythologies[r.myth];
              const st = om.stories.find((x) => x.slug === r.story);
              return `<li style="--myth-color:${om.color}"><a href="#/mitologia/${r.myth}/${r.story}">${esc(st.title)}</a><span>${esc(om.name)}</span></li>`;
            }).join("")}</ul>
          </div>`).join("")}
      </aside>` : `
      <aside class="mg-note"><h2>Parentes em outras tradições</h2><p class="mg-none">Esta história ainda não está ligada a nenhum tema do <a href="#/arquetipos">mapa de arquétipos</a>.</p></aside>`;

    const presentes = window.MythosDeities.inStory(DATA, mythSlug, storySlug);

    app.innerHTML = `
      <article class="leitura-pagina page-enter" style="--myth-color:${m.color}">
        <header class="lp-head">
          <nav class="lp-crumb" aria-label="Você está em"><a href="#/">Atlas</a> / <a href="#/mitologia/${mythSlug}">${esc(m.name)}</a></nav>
          <h1>${esc(s.title)}</h1>
          <p class="lp-hook">${esc(s.hook)}</p>
        </header>
        <aside class="lp-left" aria-label="Sobre esta história">
          <span class="lp-emblem">${mythosIcon(DATA.pantheon[mythSlug].emblem)}</span>
          <p class="lp-pos">História ${idx + 1} de ${m.stories.length}</p>
          <ul class="lp-tags">${s.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          ${presentes.length ? `<div class="lp-facts"><h2>Nesta história</h2><ul>${presentes.map((d) => `<li><a href="${window.MythosDeities.url(mythSlug, d)}">${esc(d.name)}</a></li>`).join("")}</ul></div>` : ""}
          <button class="share-btn" data-share data-share-title="${esc(s.title)} · ${esc(m.name)}" data-share-text="${esc(s.hook)}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8 L15.8 6.2 M8.2 13.2 L15.8 17.8"/></svg>
            Compartilhar
          </button>
        </aside>
        <div class="lp-text story-text">${s.body.map((p, i) => `<p>${esc(p)}</p>${i ? "" : artworkHtml(mythSlug, storySlug)}`).join("")}${sourcesHtml(((DATA.sources || {})[mythSlug] || {})[s.slug], "De onde vem esta história")}</div>
        <div class="lp-right">${notaParentes}</div>
        <nav class="lp-nav" aria-label="Outras histórias desta tradição">
          ${prev ? `<a class="prev" href="#/mitologia/${mythSlug}/${prev.slug}"><span>Anterior</span>${esc(prev.title)}</a>` : `<a class="prev" href="#/mitologia/${mythSlug}"><span>Início</span>${esc(m.name)}</a>`}
          ${next ? `<a class="next" href="#/mitologia/${mythSlug}/${next.slug}"><span>Próxima</span>${esc(next.title)}</a>` : `<a class="next" href="#/mitologia/${mythSlug}"><span>Fim</span>Todas as histórias</a>`}
        </nav>
      </article>
    `;
  }

  // ---------------------------------------------------------- DIVINDADE
  function renderDeity(mythSlug, deitySlug) {
    const m = mythBySlug(mythSlug);
    const MD = window.MythosDeities;
    const d = m && MD.find(DATA, mythSlug, deitySlug);
    const page = d && ((DATA.deities || {})[mythSlug] || {})[deitySlug];
    if (!page) return renderNotFound();
    const all = DATA.pantheon[mythSlug].deities;
    const idx = all.indexOf(d);
    const prev = all[idx - 1], next = all[idx + 1];

    const names = (links) => links.map((l) => `<a href="${l.url}">${esc(l.name)}</a>`).join(", ");
    const fam = MD.family(DATA, mythSlug, d.name);
    const familia = [
      fam.from.length && `<h2>Origem</h2>${fam.from.map((ps, i) => `<p>${i ? "Em outra versão: " : ""}${ps.map((p) => names([p])).join(" e ")}</p>`).join("")}`,
      fam.siblings.length && `<h2>Da mesma origem</h2><p>${names(fam.siblings)}</p>`,
      fam.gives.length && `<h2>Dá origem a</h2>${fam.gives.map((g) => `<p>${g.with.length ? `Com ${names(g.with)}: ` : ""}${names(g.kids)}</p>`).join("")}`,
    ].filter(Boolean).join("");

    const historias = page.stories.map((slug) => m.stories.find((s) => s.slug === slug));
    const parecidas = MD.kin(DATA, mythSlug, deitySlug);

    app.innerHTML = `
      <article class="leitura-pagina dv-pagina page-enter" style="--myth-color:${m.color}">
        <header class="lp-head">
          <nav class="lp-crumb" aria-label="Você está em"><a href="#/">Atlas</a> / <a href="#/mitologia/${mythSlug}">${esc(m.name)}</a></nav>
          <div class="dv-title">
            ${mythosIcon(d.icon, "dv-emblem")}
            <div>
              <h1>${esc(d.name)}</h1>
              <p class="lp-hook">${esc(d.role)}</p>
            </div>
          </div>
          <p class="dv-names">${esc(page.names)}</p>
        </header>
        <aside class="lp-left" aria-label="Símbolo e família">
          <div class="lp-facts">
            <h2>Símbolo</h2><p>${esc(d.symbol)}</p>
            ${familia}
          </div>
          <button class="share-btn" data-share data-share-title="${esc(d.name)} · ${esc(m.name)}" data-share-text="${esc(d.role)}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8 L15.8 6.2 M8.2 13.2 L15.8 17.8"/></svg>
            Compartilhar
          </button>
        </aside>
        <div class="lp-text story-text">
          ${page.body.map((p) => `<p>${rich(p)}</p>`).join("")}
          <section class="dv-section"><h2>Culto e memória</h2><p>${rich(page.cult)}</p></section>
          ${historias.length ? `
          <section class="dv-section"><h2>Histórias em que aparece</h2>
            <ul class="dv-stories">${historias.map((s) => `<li><a href="#/mitologia/${mythSlug}/${s.slug}">${esc(s.title)}</a><span>${esc(s.hook)}</span></li>`).join("")}</ul>
          </section>` : ""}
          ${sourcesHtml(page.from, "Para saber mais")}
        </div>
        <div class="lp-right">
          <aside class="mg-note" aria-label="Figuras parecidas em outras tradições">
            <h2>Parecidos em outras tradições</h2>
            ${parecidas.map((k) => `
              <div class="mg-theme dv-kin" style="--myth-color:${DATA.mythologies[k.myth].color}">
                <a class="mg-theme-name" href="${MD.url(k.myth, k.deity)}">${mythosIcon(k.deity.icon)}${esc(k.deity.name)}</a>
                <p><i>${esc(DATA.mythologies[k.myth].name)}</i> ${rich(k.note)}</p>
              </div>`).join("")}
          </aside>
        </div>
        <nav class="lp-nav" aria-label="Outras divindades desta tradição">
          ${prev ? `<a class="prev" href="${MD.url(mythSlug, prev)}"><span>Anterior</span>${esc(prev.name)}</a>` : `<a class="prev" href="#/mitologia/${mythSlug}"><span>Início</span>${esc(m.name)}</a>`}
          ${next ? `<a class="next" href="${MD.url(mythSlug, next)}"><span>Próxima</span>${esc(next.name)}</a>` : `<a class="next" href="#/mitologia/${mythSlug}"><span>Fim</span>${esc(m.name)}</a>`}
        </nav>
      </article>
    `;
  }

  // ----------------------------------------------------------- GLOSSARY
  function renderGlossary(initial) {
    let start = "";
    try { start = initial ? decodeURIComponent(initial) : ""; } catch (_) { start = initial; }
    const norm = window.MythosSearch.norm;
    let filtro = null; // tradição escolhida (ou null = todas)

    app.innerHTML = `
      <div class="page-head page-enter">
        <h1>Glossário</h1>
        <p>Os termos que aparecem nas histórias, em ordem alfabética. Filtre por tradição ou procure uma palavra.</p>
      </div>
      <div class="gl-tools">
        <input type="search" id="glossary-input" placeholder="Procurar um termo" autocomplete="off" aria-label="Procurar um termo no glossário">
        <div class="gl-filters" role="toolbar" aria-label="Filtrar por tradição">
          <button class="gl-filter is-on" data-gl-myth="" aria-pressed="true">Todas</button>
          ${DATA.order.map((slug) => `<button class="gl-filter" data-gl-myth="${slug}" style="--myth-color:${DATA.mythologies[slug].color}" aria-pressed="false">${mythosIcon(DATA.pantheon[slug].emblem)}<span>${esc(DATA.mythologies[slug].name)}</span></button>`).join("")}
        </div>
      </div>
      <nav class="gl-letters" id="gl-letters" aria-label="Letras"></nav>
      <div class="gl-index" id="glossary-list"></div>
    `;
    const list = document.getElementById("glossary-list");
    const letters = document.getElementById("gl-letters");
    if (window.ResizeObserver) {
      new ResizeObserver(() => document.documentElement.style.setProperty("--gl-bar-h", letters.offsetHeight + "px")).observe(letters);
    }
    const input = document.getElementById("glossary-input");
    const firstLetter = (t) => norm(t).replace(/[^a-z]/g, "").charAt(0).toUpperCase() || "#";

    function paint() {
      const q = norm(input.value.trim());
      const items = DATA.glossary
        .filter((g) => (!filtro || g.myth === filtro) && (!q || norm(g.term).includes(q) || norm(g.def).includes(q)))
        .sort((a, b) => norm(a.term).localeCompare(norm(b.term), "pt"));
      const groups = new Map();
      items.forEach((g) => { const L = firstLetter(g.term); if (!groups.has(L)) groups.set(L, []); groups.get(L).push(g); });
      const all = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
      letters.innerHTML = all.map((L) => groups.has(L)
        ? `<button data-gl-jump="${L}">${L}</button>` : `<span aria-hidden="true">${L}</span>`).join("");
      list.innerHTML = items.length ? [...groups].map(([L, gs]) => `
        <section class="gl-group" id="gl-${L}" aria-label="${L}">
          <div class="gl-letter" aria-hidden="true">${L}</div>
          <div class="gl-entries">
            ${gs.map((g) => {
              const m = g.myth && DATA.mythologies[g.myth];
              return `<div class="gl-entry" style="--term-color:${m ? m.color : "var(--latao)"}">
                <p class="glossary-term">${esc(g.term)}</p>
                <p class="glossary-def">${esc(g.def)}</p>
                ${m ? `<a class="gl-myth" href="#/mitologia/${g.myth}">${mythosIcon(DATA.pantheon[g.myth].emblem)}${esc(m.name)}</a>` : `<span class="gl-myth">Termo geral</span>`}
              </div>`;
            }).join("")}
          </div>
        </section>`).join("")
        : `<p class="glossary-empty">Nenhum termo encontrado para “${esc(input.value)}”${filtro ? " nesta tradição" : ""}. Tente outra palavra ou volte a “Todas”.</p>`;
    }

    input.value = start;
    input.addEventListener("input", paint);
    document.querySelector(".gl-filters").addEventListener("click", (e) => {
      const b = e.target.closest("[data-gl-myth]");
      if (!b) return;
      filtro = b.dataset.glMyth || null;
      document.querySelectorAll(".gl-filter").forEach((x) => {
        const on = x === b;
        x.classList.toggle("is-on", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
      revealInRow(b);
      paint();
    });
    letters.addEventListener("click", (e) => {
      const b = e.target.closest("[data-gl-jump]");
      const target = b && document.getElementById(`gl-${b.dataset.glJump}`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    paint();
  }

  // ------------------------------------------------------------ COMPARE
  function renderCompare(aSlug, bSlug) {
    const order = DATA.order;
    const a = aSlug && DATA.mythologies[aSlug] ? aSlug : order[0];
    let b = bSlug && DATA.mythologies[bSlug] ? bSlug : order.find((s) => s !== a);
    if (b === a) b = order.find((s) => s !== a);
    const ma = DATA.mythologies[a], mb = DATA.mythologies[b];
    const go = (x, y) => { location.hash = `#/comparar/${x}/${y}`; };

    const options = (selected) => order.map((slug) =>
      `<option value="${slug}" ${slug === selected ? "selected" : ""}>${esc(DATA.mythologies[slug].name)}</option>`).join("");
    const plate = (slug, side) => {
      const m = DATA.mythologies[slug];
      return `
        <div class="cp-plate cp-${side}" style="--myth-color:${m.color}">
          <span class="cp-emblem">${mythosIcon(DATA.pantheon[slug].emblem)}</span>
          <label class="cp-pick"><span class="sr-only">Tradição ${side === "a" ? "da esquerda" : "da direita"}</span>
            <span class="cp-name" aria-hidden="true">${esc(m.name)}</span>
            <select id="sel-${side}">${options(slug)}</select></label>
          <p class="cp-meta">${esc(m.region)} — ${esc(m.era)}</p>
          <a class="cp-open" href="#/mitologia/${slug}">Abrir mitologia</a>
        </div>`;
    };

    const shared = DATA.archetypes.filter((x) => { const s = arMyths(x); return s.has(a) && s.has(b); });
    const deities = (slug) => DATA.pantheon[slug].deities.map((d) => `<a class="story-link" href="${window.MythosDeities.url(slug, d)}">${esc(d.name)}</a>`).join(", ");
    const span = (slug) => `${esc(DATA.timeline[slug].span.fromLabel)} → ${esc(DATA.timeline[slug].span.toLabel)}`;
    const first = (slug) => { const m = DATA.mythologies[slug], st = m.stories[0]; return `<a class="story-link" href="#/mitologia/${slug}/${st.slug}">${esc(st.title)}</a>`; };
    const row = (label, va, vb) => `
      <div class="cp-row">
        <div class="cp-val cp-a" style="--myth-color:${ma.color}">${va}</div>
        <div class="cp-label">${esc(label)}</div>
        <div class="cp-val cp-b" style="--myth-color:${mb.color}">${vb}</div>
      </div>`;

    app.innerHTML = `
      <div class="page-head page-enter">
        <h1>Comparar</h1>
        <p>Duas tradições lado a lado, como as páginas de um livro aberto. Troque qualquer uma delas no título da página.</p>
      </div>
      <div class="cp-book">
        ${plate(a, "a")}
        <div class="cp-spine-head"><button type="button" class="cp-swap" id="cp-swap" aria-label="Trocar os lados">⇄</button></div>
        ${plate(b, "b")}
        <div class="cp-rows">
          ${row("Divindade suprema", `<b>${esc(ma.supreme.name)}</b><br>${esc(ma.supreme.note)}`, `<b>${esc(mb.supreme.name)}</b><br>${esc(mb.supreme.note)}`)}
          ${row("Divindades principais", deities(a), deities(b))}
          ${row("Criação do mundo", esc(ma.creationTheme), esc(mb.creationTheme))}
          ${row("Depois da morte", esc(ma.afterlife), esc(mb.afterlife))}
          ${row("No tempo", span(a), span(b))}
          ${row("Para começar a ler", first(a), first(b))}
        </div>
        <div class="cp-shared">
          <h2>${shared.length ? `Temas que as duas contam` : `Nenhum tema em comum no mapa de arquétipos`}</h2>
          ${shared.length ? `<div class="cp-shared-list">${shared.map((x) => {
            const ra = x.refs.find((r) => r.myth === a), rb = x.refs.find((r) => r.myth === b);
            const ta = ma.stories.find((st) => st.slug === ra.story).title, tb = mb.stories.find((st) => st.slug === rb.story).title;
            return `<a class="cp-theme" href="#/arquetipos/${x.slug}">
              <strong>${esc(x.name)}</strong>
              <span><i style="color:${ma.color}">${esc(ta)}</i> e <i style="color:${mb.color}">${esc(tb)}</i></span></a>`;
          }).join("")}</div>` : `<p class="cp-none">Experimente outra dupla, ou veja todos os temas em <a href="#/arquetipos">Arquétipos</a>.</p>`}
        </div>
      </div>
    `;

    const selA = document.getElementById("sel-a"), selB = document.getElementById("sel-b");
    selA.addEventListener("change", () => go(selA.value, selA.value === b ? a : b));
    selB.addEventListener("change", () => go(selB.value === a ? b : a, selB.value));
    document.getElementById("cp-swap").addEventListener("click", () => go(b, a));
  }

  // ------------------------------------------------------------ TIMELINE
  // "Correntes da história": régua vertical com uma faixa por tradição e os marcos
  // anotados à direita, ligados por linhas-guia. Escala por trechos: mais espaço onde há mais registros.
  const RT_END = Math.max(2026, new Date().getFullYear());
  const RT_SEGMENTS = [[-3500, 0.2], [-1500, 0.42], [0, 0.72]]; // [início do trecho, px por ano]
  function rtY(year) {
    let y = 0;
    for (let k = 0; k < RT_SEGMENTS.length; k++) {
      const [start, rate] = RT_SEGMENTS[k];
      const end = k + 1 < RT_SEGMENTS.length ? RT_SEGMENTS[k + 1][0] : RT_END;
      if (year <= start) break;
      y += (Math.min(year, end) - start) * rate;
    }
    return Math.round(y) + 24;
  }
  const rtYearLabel = (y) => (y < 0 ? `${-y} a.C.` : y === 0 ? "1 d.C." : `${y}`);
  let rtSelected = null;

  // no celular os botões de tradição ficam numa fila que rola: traz o escolhido para a vista, sem mexer na página
  function revealInRow(btn) {
    const row = btn.parentElement;
    if (row.scrollWidth <= row.clientWidth) return;
    const b = btn.getBoundingClientRect(), r = row.getBoundingClientRect();
    row.scrollLeft += b.left + b.width / 2 - (r.left + r.width / 2);
  }

  function renderTimeline(selected) {
    rtSelected = DATA.mythologies[selected] ? selected : null;
    app.innerHTML = `
      <div class="page-head page-enter">
        <h1>Linha do tempo</h1>
        <p>Cada faixa é uma tradição, do período em que foi praticada até o seu fim ou até hoje; cada losango, um marco ou uma fonte escrita. A escala se alarga nos séculos com mais registros.</p>
      </div>
      <div class="rt-names" id="rt-names" aria-hidden="true"></div>
      <div class="rt-heads" id="rt-heads" role="toolbar" aria-label="Escolher tradição"></div>
      <div class="rt-wrap"><div class="rt-chart" id="rt-chart"></div></div>`;
    rtLayout();
    // as alturas das anotações dependem das fontes: refaz o arranjo quando elas carregarem
    if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => rtLayout());
  }

  function rtLayout() {
    const chart = document.getElementById("rt-chart");
    const heads = document.getElementById("rt-heads");
    if (!chart) return;
    const W = chart.clientWidth;
    const narrow = W < 720;
    // no celular: uma tradição de cada vez
    if (narrow && !rtSelected) rtSelected = DATA.order[0];
    const lanes = narrow ? [rtSelected] : DATA.order;
    const compact = !rtSelected; // visão geral: uma linha por marco; ao escolher, texto completo
    const G = narrow ? 64 : 104;               // coluna dos anos
    const LANE = narrow ? 28 : 34;             // largura de cada faixa
    const lanesW = lanes.length * LANE;
    const X0 = G + lanesW + (narrow ? 22 : 44); // início das anotações
    const NOTE_W = Math.max(160, W - X0);
    // com uma tradição escolhida, a régua cobre só o período dela (sem séculos vazios antes ou depois)
    let from = -3500, to = RT_END;
    if (rtSelected) {
      const t = DATA.timeline[rtSelected];
      const years = [t.span.from, t.span.to, ...t.events.map((e) => e.year)];
      from = Math.max(-3500, Math.floor(Math.min(...years) / 500) * 500);
      to = Math.min(RT_END, Math.ceil(Math.max(...years) / 500) * 500);
    }
    const Y = (year) => rtY(year) - rtY(from) + 24;
    const H = Y(to) + 40;
    const laneX = (i) => G + i * LANE + LANE / 2;

    heads.innerHTML = DATA.order.map((slug) => {
      const m = DATA.mythologies[slug];
      const on = rtSelected === slug;
      return `<button class="rt-head${on ? " is-on" : ""}" data-rt-sel="${slug}" style="--myth-color:${m.color}" aria-pressed="${on}"${narrow ? "" : ` title="${esc(m.name)}"`}>
        ${mythosIcon(DATA.pantheon[slug].emblem)}<span>${esc(m.name)}</span></button>`;
    }).join("") + (rtSelected ? `
      <div class="rt-info" style="--myth-color:${DATA.mythologies[rtSelected].color}">
        <b>${esc(DATA.mythologies[rtSelected].name)}</b>
        <a href="#/mitologia/${rtSelected}">Abrir mitologia</a>
        ${narrow ? "" : `<button type="button" data-rt-all>Ver todas</button>`}
      </div>` : `<div class="rt-info"><span>Escolha uma tradição para ler os seus marcos.</span></div>`);
    heads.style.setProperty("--rt-g", `${G}px`);
    heads.style.setProperty("--rt-lane", `${LANE}px`);
    heads.classList.toggle("is-narrow", narrow);
    if (narrow) revealInRow(heads.querySelector(".is-on"));

    // nomes inclinados sobre as faixas; rolam com a página, só os emblemas ficam presos no topo
    const names = document.getElementById("rt-names");
    names.style.setProperty("--rt-g", `${G}px`);
    names.style.setProperty("--rt-lane", `${LANE}px`);
    names.innerHTML = narrow ? "" : DATA.order.map((slug) =>
      `<span class="rt-name${rtSelected === slug ? " is-on" : ""}"><span data-rt-sel="${slug}">${esc(DATA.mythologies[slug].name)}</span></span>`).join("");

    const ticks = [];
    for (let y = from; y <= Math.min(to, 2000); y += 500) ticks.push(y);
    const tickHtml = ticks.map((y) => `
      <div class="rt-tick" style="top:${Y(y)}px;width:${G + lanesW}px"><span>${rtYearLabel(y)}</span></div>`).join("")
      + (to === RT_END ? `<div class="rt-tick rt-today" style="top:${Y(RT_END)}px;width:${G + lanesW}px"><span>hoje</span></div>` : "");

    const bars = [], dots = [], notes = [];
    lanes.forEach((slug, i) => {
      const m = DATA.mythologies[slug];
      const t = DATA.timeline[slug];
      const x = laneX(i);
      const dim = rtSelected && rtSelected !== slug ? " is-dim" : "";
      const b0 = Math.max(t.span.from, from), b1 = Math.min(t.span.to, to); // trecho da faixa dentro da régua
      if (b1 > b0) bars.push(`<button class="rt-bar${t.span.living ? " is-living" : ""}${t.span.fuzzyStart ? " is-fuzzy" : ""}${dim}"
        data-rt-sel="${slug}" style="--myth-color:${m.color};left:${x - 4}px;top:${Y(b0)}px;height:${Y(b1) - Y(b0)}px"
        aria-label="${esc(m.name)}: ${esc(t.span.fromLabel)} até ${esc(t.span.toLabel)}"></button>`);
      t.events.forEach((e) => {
        if (e.year < from || e.year > to) return;
        const st = e.story && m.stories.find((x2) => x2.slug === e.story);
        dots.push(`<span class="rt-dot${dim}" style="--myth-color:${m.color};left:${x}px;top:${Y(e.year)}px"></span>`);
        if (dim) return; // com uma tradição escolhida, só as anotações dela
        notes.push({ slug, x, y: Y(e.year), dim, html: compact ? `
          <button class="rt-note is-compact" style="--myth-color:${m.color};width:${NOTE_W}px" data-rt-sel="${slug}"
            title="${esc(m.name)}, ${esc(e.when)}: ${esc(e.text)}">
            <span class="rt-when">${esc(e.when)}</span><span class="rt-short">${esc(e.text)}</span>
          </button>` : `
          <div class="rt-note" style="--myth-color:${m.color};width:${NOTE_W}px">
            <span class="rt-when">${esc(e.when)}</span><span class="rt-who">${esc(m.name)}</span>
            <p>${esc(e.text)}${st ? ` <a class="story-link" href="#/mitologia/${slug}/${e.story}">${esc(st.title)}</a>` : ""}</p>
          </div>` });
      });
    });
    notes.sort((a, b) => a.y - b.y);

    chart.classList.toggle("is-narrow", narrow);
    chart.style.height = `${H}px`;
    chart.innerHTML = `${tickHtml}${bars.join("")}<svg class="rt-leaders" width="${W}" height="${H}" aria-hidden="true"></svg>${dots.join("")}
      <div class="rt-notes" style="left:${X0}px">${notes.map((n) => n.html).join("")}</div>`;

    // posiciona as anotações sem sobreposição e desenha as linhas-guia
    const els = chart.querySelectorAll(".rt-note");
    let floor = 0;
    const paths = [];
    notes.forEach((n, k) => {
      const el = els[k];
      const top = Math.max(n.y - (compact ? 11 : 12), floor);
      el.style.top = `${top}px`;
      floor = top + el.offsetHeight + (compact ? 4 : 10);
      const ty = top + (compact ? 11 : 12);
      const xa = G + lanesW + 8;
      paths.push(`<path d="M${n.x + 6} ${n.y} H${xa} L${X0 - 10} ${ty} H${X0 - 2}" style="stroke:${DATA.mythologies[n.slug].color}" class="${n.dim.trim()}"/>`);
    });
    const needed = Math.max(H, floor + 20);
    chart.style.height = `${needed}px`;
    const svg = chart.querySelector(".rt-leaders");
    svg.setAttribute("height", needed);
    svg.innerHTML = paths.join("");
  }

  function rtSelect(slug) {
    const narrow = (document.getElementById("rt-chart") || {}).clientWidth < 720;
    rtSelected = rtSelected === slug && !narrow ? null : slug;
    history.replaceState(history.state, "", rtSelected ? `#/linha-do-tempo/${rtSelected}` : "#/linha-do-tempo");
    rtLayout();
  }

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-rt-sel]");
    if (el) rtSelect(el.dataset.rtSel);
    if (e.target.closest("[data-rt-all]")) {
      rtSelected = null;
      history.replaceState(history.state, "", "#/linha-do-tempo");
      rtLayout();
    }
  });
  let rtResize = 0;
  window.addEventListener("resize", () => {
    clearTimeout(rtResize);
    rtResize = setTimeout(() => { if (document.getElementById("rt-chart")) rtLayout(); }, 150);
  });

  // ---------------------------------------------------------- ARCHETYPES
  const arBySlug = (slug) => DATA.archetypes.find((a) => a.slug === slug);
  const arMyths = (a) => new Set(a.refs.map((r) => r.myth));

  // "Carta celeste": temas na borda, tradições no anel interno, arcos ligando os que se encontram.
  function arChartSvg() {
    const W = 1300, H = 1040, cx = 650, cy = 520, RA = 380, RT = 196;
    const pol = (r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
    const nA = DATA.archetypes.length, nT = DATA.order.length;
    const angA = (i) => -90 + (i * 360) / nA;
    const angT = (j) => -90 + 18 + (j * 360) / nT;
    const f = (v) => v.toFixed(1);

    let rings = `<circle cx="${cx}" cy="${cy}" r="${RA}" class="ar-ring"/><circle cx="${cx}" cy="${cy}" r="${RA - 14}" class="ar-ring ar-ring-thin"/>
      <circle cx="${cx}" cy="${cy}" r="${(RA + RT) / 2}" class="ar-ring ar-ring-dash"/><circle cx="${cx}" cy="${cy}" r="${RT - 44}" class="ar-ring ar-ring-thin"/>`;
    for (let k = 0; k < 120; k++) {
      const [x1, y1] = pol(RA, k * 3), [x2, y2] = pol(RA - (k % 5 ? 5 : 12), k * 3);
      rings += `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" class="ar-tick"/>`;
    }
    // rosa dos ventos no centro
    rings += `<path d="M${cx} ${cy - 70}L${cx + 9} ${cy}L${cx} ${cy + 70}L${cx - 9} ${cy}Z M${cx - 70} ${cy}L${cx} ${cy - 9}L${cx + 70} ${cy}L${cx} ${cy + 9}Z" class="ar-rose"/>`;

    const tPos = {};
    DATA.order.forEach((slug, j) => { tPos[slug] = pol(RT, angT(j)); });

    let links = "", stars = "", labels = "";
    DATA.archetypes.forEach((a, i) => {
      const ang = angA(i);
      const [ax, ay] = pol(RA - 14, ang);
      [...arMyths(a)].forEach((slug) => {
        const [tx, ty] = tPos[slug];
        const [qx, qy] = pol((RA + RT) / 2 - 40, ang);
        links += `<path d="M${f(ax)} ${f(ay)}Q${f(qx)} ${f(qy)} ${f(tx)} ${f(ty)}" class="ar-link" data-a="${a.slug}" data-t="${slug}" style="--myth-color:${DATA.mythologies[slug].color}"/>`;
      });
      const [sx, sy] = pol(RA, ang);
      stars += `<g class="ar-star" data-ar-select="${a.slug}" data-a="${a.slug}" tabindex="0" role="button" aria-label="${esc(a.name)}, ${arMyths(a).size} tradições">
        <circle cx="${f(sx)}" cy="${f(sy)}" r="22" class="ar-hit"/><path d="M${f(sx)} ${f(sy - 9)}L${f(sx + 2.6)} ${f(sy - 2.6)}L${f(sx + 9)} ${f(sy)}L${f(sx + 2.6)} ${f(sy + 2.6)}L${f(sx)} ${f(sy + 9)}L${f(sx - 2.6)} ${f(sy + 2.6)}L${f(sx - 9)} ${f(sy)}L${f(sx - 2.6)} ${f(sy - 2.6)}Z" class="ar-star-shape"/></g>`;
      // rótulo do lado de fora, quebrado em até duas linhas
      const [lx, ly] = pol(RA + 34, ang);
      const cos = Math.cos(ang * Math.PI / 180);
      const anchor = Math.abs(cos) < 0.2 ? "middle" : cos > 0 ? "start" : "end";
      const words = a.name.split(" ");
      let l1 = "", l2 = "";
      words.forEach((w) => { if ((l1 + " " + w).trim().length <= 15 && !l2) l1 = (l1 + " " + w).trim(); else l2 = (l2 + " " + w).trim(); });
      // bloco centrado no ponto nas laterais; embaixo ele desce e em cima sobe, para não cobrir o anel
      // (31px de corpo: ~24 acima da linha de base, 34 entre linhas)
      const sin = Math.sin(ang * Math.PI / 180);
      const lines = l2 ? 2 : 1, half = ((lines - 1) * 34 + 24) / 2;
      const dy = -((lines - 1) * 34) / 2 + 10 + sin * half;
      labels += `<text x="${f(lx)}" y="${f(ly + dy)}" text-anchor="${anchor}" class="ar-label" data-ar-select="${a.slug}" data-a="${a.slug}">
        <tspan x="${f(lx)}">${esc(l1)}</tspan>${l2 ? `<tspan x="${f(lx)}" dy="34">${esc(l2)}</tspan>` : ""}</text>`;
    });

    let trads = "";
    DATA.order.forEach((slug) => {
      const m = DATA.mythologies[slug];
      const [tx, ty] = tPos[slug];
      trads += `<g class="ar-trad" data-t="${slug}" style="--myth-color:${m.color}" tabindex="0" role="button" aria-label="${esc(m.name)}">
        <title>${esc(m.name)}</title>
        <circle cx="${f(tx)}" cy="${f(ty)}" r="38" class="ar-trad-disc"/>
        <svg x="${f(tx - 25)}" y="${f(ty - 25)}" width="50" height="50" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${window.MYTHOS_ICONS[DATA.pantheon[slug].emblem]}</svg></g>`;
    });

    return `<svg class="ar-chart" id="ar-chart" viewBox="0 0 ${W} ${H}" role="group" aria-label="Carta dos arquétipos: temas na borda, tradições no centro">
      ${rings}<g class="ar-links">${links}</g>${trads}${stars}${labels}</svg>`;
  }

  function renderArchetypes(selected) {
    app.innerHTML = `
      <div class="page-head page-enter">
        <h1>Arquétipos</h1>
        <p>Povos que nunca se encontraram contaram histórias com a mesma estrutura. Escolha um tema para ver quais tradições o contam e comparar as versões.</p>
      </div>
      <div class="ar-layout">
        <div class="ar-chart-wrap">${arChartSvg()}</div>
        <div class="ar-mobile-list" role="list">
          ${DATA.archetypes.map((a) => `<button class="ar-chip-btn" role="listitem" data-ar-select="${a.slug}">${esc(a.name)} <span>${arMyths(a).size}</span></button>`).join("")}
        </div>
        <div class="ar-side" id="ar-panel" aria-live="polite"></div>
      </div>
    `;
    const chart = document.getElementById("ar-chart");
    const hl = (attr, val) => {
      chart.classList.toggle("is-hover", !!val);
      chart.querySelectorAll(".ar-link").forEach((l) => l.classList.toggle("is-hover", !!val && l.dataset[attr] === val));
    };
    chart.addEventListener("mouseover", (e) => {
      const t = e.target.closest(".ar-trad"), a = e.target.closest("[data-a]");
      if (t) hl("t", t.dataset.t); else if (a) hl("a", a.dataset.a);
    });
    chart.addEventListener("mouseleave", () => hl("a", null));
    chart.addEventListener("keydown", (e) => {
      const g = e.target.closest(".ar-star");
      if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); arSelect(g.dataset.a, null, true); }
    });
    arSelect(arBySlug(selected) ? selected : null, null, false);
  }

  function arSelect(slug, mythSlug, scroll) {
    const panel = document.getElementById("ar-panel");
    if (!panel) return;
    const chart = document.getElementById("ar-chart");
    if (chart) {
      chart.classList.toggle("has-selection", !!slug);
      chart.querySelectorAll(".ar-link").forEach((l) => l.classList.toggle("is-on", l.dataset.a === slug));
      chart.querySelectorAll(".ar-star, .ar-label").forEach((g) => g.classList.toggle("is-on", g.dataset.a === slug));
      const on = slug ? arMyths(arBySlug(slug)) : new Set();
      chart.querySelectorAll(".ar-trad").forEach((t) => t.classList.toggle("is-on", on.has(t.dataset.t)));
    }
    document.querySelectorAll(".ar-chip-btn").forEach((b) => b.classList.toggle("is-on", b.dataset.arSelect === slug));
    if (!slug) {
      panel.innerHTML = `<p class="ar-empty">Escolha um tema. Aqui aparecem as tradições que o contam e as histórias de cada uma.</p>`;
      return;
    }
    const a = arBySlug(slug);
    const groups = DATA.order.filter((s) => a.refs.some((r) => r.myth === s)).map((ms) => {
      const m = DATA.mythologies[ms];
      const items = a.refs.filter((r) => r.myth === ms).map((r) => {
        const st = m.stories.find((x) => x.slug === r.story);
        return `<li><a href="#/mitologia/${ms}/${r.story}">${esc(st.title)}</a><span>${esc(r.note)}</span></li>`;
      }).join("");
      return `
        <div class="ar-group${ms === mythSlug ? " is-active" : ""}" style="--myth-color:${m.color}" id="ar-group-${ms}">
          <div class="ar-group-head">${mythosIcon(DATA.pantheon[ms].emblem, "ar-group-icon")}${esc(m.name)}</div>
          <ul>${items}</ul>
        </div>`;
    }).join("");
    panel.innerHTML = `
      <div class="ar-panel-head">
        <h2>${esc(a.name)}</h2>
        <p class="ar-summary">${esc(a.summary)}</p>
        <p class="ar-contrast"><b>O que muda entre as versões.</b> ${esc(a.contrast)}</p>
      </div>
      <div class="ar-groups">${groups}</div>`;
    history.replaceState(history.state, "", `#/arquetipos/${slug}`);
    if (scroll && window.innerWidth < 900) {
      const target = (mythSlug && document.getElementById(`ar-group-${mythSlug}`)) || panel;
      target.scrollIntoView({ behavior: "smooth", block: mythSlug ? "center" : "start" });
    }
  }

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-ar-select]");
    if (!el) return;
    arSelect(el.dataset.arSelect, el.dataset.arMyth || null, true);
  });

  // -------------------------------------------------------------- SOBRE
  function renderAbout() {
    const historias = DATA.order.reduce((n, s) => n + DATA.mythologies[s].stories.length, 0);
    const divindades = DATA.order.reduce((n, s) => n + DATA.pantheon[s].deities.length, 0);
    app.innerHTML = `
      <article class="leitura-pagina sb-pagina page-enter">
        <header class="lp-head">
          <h1>Sobre o atlas</h1>
          <p class="lp-hook">O que você encontra aqui, de onde vem e até onde dá para confiar.</p>
        </header>
        <div class="lp-text story-text">
          <p>O MYTHOS reúne histórias de dez tradições num só lugar, em português, para quem quer conhecer um mito ou comparar vários. São ${historias} histórias, ${divindades} divindades com página própria, ${DATA.glossary.length} termos no glossário e ${DATA.archetypes.length} temas que se repetem de um povo a outro.</p>

          <section class="dv-section"><h2>Como ler</h2>
            <p>Cada texto é um resumo. Quase todo mito tem mais de uma versão, e aqui costuma aparecer uma das mais conhecidas, com as diferenças importantes anotadas. O recorte também é uma escolha: dez tradições não são o mundo inteiro, e nomes como “africana” ou “mesoamericana” cobrem povos muito diferentes. A parte africana, por exemplo, trata dos yorubás e de sua herança no Brasil.</p></section>

          <section class="dv-section"><h2>De onde vêm os textos</h2>
            <p>No fim de cada história e de cada divindade há uma lista de fontes: obras antigas, registros da tradição oral e estudos modernos. Os textos são resumos escritos para este site, não traduções dessas obras.</p>
            <p>A lista indica onde ler mais, mas a conferência ainda não terminou. Uma parte das referências já foi comparada com textos abertos na internet, sobretudo gregas, nórdicas, japonesas, chinesas, celtas, egípcias, hindus e astecas, e os erros encontrados foram corrigidos. As páginas das divindades passaram por uma leitura mais rápida, só nos pontos que dava para verificar, e a dos orixás foi comparada só em parte, com artigos de Reginaldo Prandi e com estudos universitários que citam os livros dele e de Pierre Verger. Pode haver erro de detalhe, de versão ou de capítulo. Para um trabalho escolar ou acadêmico, consulte a obra citada.</p></section>

          <section class="dv-section"><h2>Tradições vivas</h2>
            <p>Várias destas tradições são praticadas hoje. Hinduísmo, xintoísmo, religiões chinesas, candomblé e a religião yorubá têm fiéis, templos e festas. Chamar suas histórias de mitos não quer dizer que sejam falsas: aqui a palavra significa uma narrativa sagrada, que explica o mundo para um povo.</p></section>

          <section class="dv-section"><h2>Sobre as semelhanças</h2>
            <p>Quando o atlas aproxima dois deuses ou duas histórias, aponta uma semelhança de papel ou de enredo. Isso não prova que um povo aprendeu com o outro. Às vezes houve contato; muitas vezes, perguntas parecidas levaram a respostas parecidas.</p></section>

          <section class="dv-section"><h2>Encontrou um erro?</h2>
            <p>Correções são bem-vindas, sobretudo de quem estuda ou vive uma destas tradições. <a class="story-link" href="https://github.com/Natha333-code/mythos/issues/new" target="_blank" rel="noopener">Avise no GitHub</a>, dizendo qual é a página e, se puder, a fonte. É preciso ter uma conta gratuita, e a mensagem fica pública.</p></section>

          <section class="lp-sources"><h2>Créditos</h2>
            <ul>
              <li>Letras: Bodoni Moda e Literata, pelo Google Fonts</li>
              <li>Obras de arte: todas em domínio público, com imagens do Museu Metropolitano de Arte, do Museu de Arte de Cleveland, do Wikimedia Commons, do Projeto Gutenberg e do Internet Archive. A origem de cada uma está na legenda. Cada uma das 141 histórias tem a sua</li>
              <li>Globo: D3 e world-atlas, com mapas do Natural Earth</li>
            </ul>
          </section>
        </div>
      </article>`;
  }

  function renderNotFound() {
    app.innerHTML = `
      <div class="page-head page-enter">
        <h1>Página não encontrada</h1>
        <p><a href="#/">Voltar ao atlas</a></p>
      </div>`;
  }

  // Leva o leitor à estrela de quem só aparece na constelação.
  function focusStar(starSlug) {
    const star = [...document.querySelectorAll(".cs-star[data-nome]")].find((g) => window.MythosSearch.slugify(g.dataset.nome) === starSlug);
    if (!star) return;
    star.scrollIntoView({ block: "center", inline: "center", behavior: "instant" });
    star.classList.add("is-found");
  }

  // ------------------------------------------------------------ TÍTULOS
  function pageTitle(parts) {
    const SITE = "MYTHOS";
    const m = parts[1] && DATA.mythologies[parts[1]];
    if (!parts.length) return `${SITE} — Mitologias do Mundo`;
    if (parts[0] === "mitologia" && m) {
      if (parts[2] === "divindade") {
        const pd = window.MythosDeities.find(DATA, parts[1], parts[3]);
        return pd ? `${pd.name} · ${m.name} — ${SITE}` : SITE;
      }
      const st = parts[2] && m.stories.find((x) => x.slug === parts[2]);
      return st ? `${st.title} · ${m.name} — ${SITE}` : `Mitologia ${m.name} — ${SITE}`;
    }
    const a = parts[0] === "arquetipos" && parts[1] && DATA.archetypes.find((x) => x.slug === parts[1]);
    if (a) return `${a.name} · Arquétipos — ${SITE}`;
    const names = { glossario: "Glossário", comparar: "Comparar mitologias", "linha-do-tempo": "Linha do tempo", arquetipos: "Mapa de arquétipos", sobre: "Sobre o atlas" };
    return names[parts[0]] ? `${names[parts[0]]} — ${SITE}` : SITE;
  }

  // -------------------------------------------------------- COMPARTILHAR
  function toast(msg) {
    let el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-share]");
    if (!btn) return;
    const url = ownUrl(routeParts()) || location.href;
    if (navigator.share) {
      try { await navigator.share({ title: btn.dataset.shareTitle, text: btn.dataset.shareText, url }); } catch (_) { /* cancelado */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      toast("Link copiado");
    } catch (_) {
      toast(url);
    }
  });

  // --------------------------------------------------------------- BUSCA
  const SEARCH_LABELS = { myth: "Tradições", deity: "Divindades", kin: "Na constelação", story: "Histórias", archetype: "Arquétipos", glossary: "Glossário" };
  let searchIndex = null;
  let searchActive = 0;

  function searchEls() {
    let ov = document.getElementById("search-overlay");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "search-overlay"; ov.className = "search-overlay"; ov.hidden = true;
      ov.innerHTML = `
        <div class="search-box" role="dialog" aria-modal="true" aria-label="Buscar no MYTHOS">
          <div class="search-field">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 L21 21"/></svg>
            <input id="search-input" type="search" autocomplete="off" spellcheck="false"
              placeholder="Buscar deuses, histórias, temas, termos…" aria-controls="search-results">
            <button class="search-close" data-search-close aria-label="Fechar">Esc</button>
          </div>
          <div class="search-results" id="search-results" role="listbox"></div>
          <div class="search-foot"><span><kbd>↑</kbd><kbd>↓</kbd> navegar</span><span><kbd>Enter</kbd> abrir</span><span><kbd>Esc</kbd> fechar</span></div>
        </div>`;
      document.body.appendChild(ov);
      ov.addEventListener("click", (e) => { if (e.target === ov || e.target.closest("[data-search-close]")) closeSearch(); });
      ov.querySelector("#search-input").addEventListener("input", (e) => paintSearch(e.target.value));
    }
    return { ov, input: ov.querySelector("#search-input"), results: ov.querySelector("#search-results") };
  }

  let searchLeftFrom = "";
  function openSearch() {
    searchLeftFrom = location.hash || "#/";
    if (!searchIndex) searchIndex = window.MythosSearch.buildIndex(DATA);
    const { ov, input } = searchEls();
    ov.hidden = false;
    document.body.classList.add("search-open");
    input.select();
    input.focus();
    paintSearch(input.value);
  }

  function closeSearch() {
    const ov = document.getElementById("search-overlay");
    if (!ov || ov.hidden) return;
    ov.hidden = true;
    document.body.classList.remove("search-open");
    // Se fechou sem navegar (Esc, clique fora), devolve o foco ao botão que abriu a busca.
    const trigger = document.getElementById("search-trigger");
    if (trigger && (location.hash || "#/") === searchLeftFrom) trigger.focus();
  }

  function paintSearch(q) {
    const { results } = searchEls();
    searchActive = 0;
    if (!q.trim()) {
      const ideas = ["dilúvio", "Thor", "serpente", "Oxum", "submundo", "lua", "Quetzalcóatl"];
      results.innerHTML = `<p class="search-hint">Experimente: ${ideas.map((i) => `<button class="search-idea" data-search-idea="${i}">${i}</button>`).join(" ")}</p>`;
      return;
    }
    const groups = window.MythosSearch.search(searchIndex, q, 6);
    if (!groups.length) {
      const s = window.MythosSearch.suggest(searchIndex, q);
      results.innerHTML = `<p class="search-hint">Nada encontrado para “${esc(q)}”.${s ? ` Você quis dizer <button class="search-idea" data-search-idea="${esc(s)}">${esc(s)}</button>?` : ""}</p>`;
      return;
    }
    let optId = 0;
    results.innerHTML = groups.map((g) => `
      <div class="search-group">
        <div class="search-group-title">${SEARCH_LABELS[g.type]}${g.total > g.items.length ? ` <span>${g.items.length} de ${g.total}</span>` : ""}</div>
        ${g.items.map((it) => `
          <a class="search-item" id="search-opt-${optId++}" role="option" href="${it.url}" style="--c:${it.color || "var(--accent)"}">
            <span class="search-item-title">${esc(it.title)} <small>${esc(it.sub)}</small></span>
            <span class="search-item-snippet">${it.snippet}</span>
          </a>`).join("")}
      </div>`).join("");
    markActive();
  }

  function markActive() {
    const items = document.querySelectorAll("#search-results .search-item");
    items.forEach((el, i) => {
      el.classList.toggle("is-active", i === searchActive);
      el.setAttribute("aria-selected", i === searchActive ? "true" : "false");
    });
    const cur = items[searchActive];
    const input = document.getElementById("search-input");
    if (input) input.setAttribute("aria-activedescendant", cur ? cur.id : "");
    if (cur) cur.scrollIntoView({ block: "nearest" });
  }

  document.addEventListener("keydown", (e) => {
    const ov = document.getElementById("search-overlay");
    const open = ov && !ov.hidden;
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || "")) || e.target.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open ? closeSearch() : openSearch(); return; }
    if (!open && e.key === "/" && !typing) { e.preventDefault(); openSearch(); return; }
    if (!open) return;
    const items = document.querySelectorAll("#search-results .search-item");
    if (e.key === "Tab") {
      // Mantém o foco dentro da janela de busca (o conteúdo atrás dela está inativo).
      const f = Array.from(ov.querySelectorAll(".search-box input, .search-box button, .search-box a[href]"));
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!ov.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      return;
    }
    if (e.key === "Escape") { e.preventDefault(); closeSearch(); }
    else if (e.key === "ArrowDown" && items.length) { e.preventDefault(); searchActive = (searchActive + 1) % items.length; markActive(); }
    else if (e.key === "ArrowUp" && items.length) { e.preventDefault(); searchActive = (searchActive - 1 + items.length) % items.length; markActive(); }
    else if (e.key === "Enter" && items[searchActive] && document.activeElement && document.activeElement.id === "search-input") { e.preventDefault(); location.hash = items[searchActive].getAttribute("href"); closeSearch(); }
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("#search-trigger")) { openSearch(); return; }
    const idea = e.target.closest("[data-search-idea]");
    if (idea) { const { input } = searchEls(); input.value = idea.dataset.searchIdea; paintSearch(input.value); input.focus(); return; }
    if (e.target.closest(".search-item")) closeSearch();
  });

  // -------------------------------------------------------------- ROUTER
  function updateNav() {
    const hash = location.hash || "#/";
    document.querySelectorAll(".site-nav a").forEach((a) => {
      a.classList.toggle("active", a.dataset.route === "home" && (hash === "#/" || hash === "") ||
        (a.dataset.route && hash.indexOf(a.dataset.route) === 0));
    });
  }

  // Guarda, para cada entrada do histórico, onde o leitor estava, e devolve ao voltar ou recarregar.
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const VIEW_PREFIX = "mythos-view-";
  let viewKey = null;

  function saveView() {
    if (!viewKey) return;
    const input = document.getElementById("glossary-input");
    const filter = document.querySelector(".gl-filter.is-on");
    const view = {
      y: window.scrollY,
      open: Array.from(document.querySelectorAll(".story-item.open"), (el) => el.dataset.slug),
      term: input ? input.value : null,
      filter: filter ? filter.dataset.glMyth : "",
    };
    try { sessionStorage.setItem(VIEW_PREFIX + viewKey, JSON.stringify(view)); } catch (_) { /* sem armazenamento */ }
  }

  // Devolve a posição salva se esta entrada já foi visitada; senão, marca a entrada como nova.
  function enterView() {
    const known = history.state && history.state.view;
    viewKey = known || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    if (!known) { history.replaceState({ view: viewKey }, ""); return null; }
    try { return JSON.parse(sessionStorage.getItem(VIEW_PREFIX + viewKey)); } catch (_) { return null; }
  }

  function restoreView(view) {
    view.open.forEach((slug) => {
      const item = document.querySelector(`.story-item[data-slug="${slug}"]`);
      if (item) setStoryOpen(item, true);
    });
    const input = document.getElementById("glossary-input");
    if (input && view.term !== null) {
      input.value = view.term;
      const filter = document.querySelector(`.gl-filter[data-gl-myth="${view.filter}"]`);
      if (filter) filter.click(); // repinta a lista com o termo e o filtro
    }
    const go = () => window.scrollTo({ top: view.y, behavior: "instant" });
    go();
    // ao recarregar, a altura da página só se acerta quando as fontes chegam
    if (document.fonts && document.fonts.status !== "loaded") {
      const key = viewKey, at = window.scrollY;
      document.fonts.ready.then(() => { if (viewKey === key && Math.abs(window.scrollY - at) < 4) go(); });
    }
  }
  window.addEventListener("pagehide", saveView);

  function setMenu(open) {
    document.getElementById("site-nav").classList.toggle("open", open);
    const btn = document.getElementById("nav-toggle");
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }

  function route() {
    saveView(); // a página anterior ainda está na tela
    const view = enterView();
    setMenu(false);
    const parts = routeParts();

    if (window.__mythosSphere && parts.length !== 0) {
      window.__mythosSphere.destroy();
      window.__mythosSphere = null;
    }

    if (parts.length === 0) {
      renderHome();
    } else if (parts[0] === "mitologia" && parts[1] && !parts[2]) {
      renderMythology(parts[1]);
    } else if (parts[0] === "mitologia" && parts[1] && parts[2] === "divindade") {
      renderDeity(parts[1], parts[3]);
    } else if (parts[0] === "mitologia" && parts[1] && parts[2] === "estrela") {
      renderMythology(parts[1]);
    } else if (parts[0] === "mitologia" && parts[1] && parts[2]) {
      renderStory(parts[1], parts[2]);
    } else if (parts[0] === "glossario") {
      renderGlossary(parts[1]);
    } else if (parts[0] === "comparar") {
      renderCompare(parts[1], parts[2]);
    } else if (parts[0] === "linha-do-tempo") {
      renderTimeline(parts[1]);
    } else if (parts[0] === "arquetipos") {
      renderArchetypes(parts[1]);
    } else if (parts[0] === "sobre") {
      renderAbout();
    } else {
      renderNotFound();
    }
    updateNav();
    document.title = pageTitle(parts);
    // o menu "compartilhar" do celular usa este endereço
    document.querySelector('link[rel="canonical"]').href = ownUrl(parts) || ROOT;
    if (view) { restoreView(view); return; }
    window.scrollTo({ top: 0, behavior: "instant" }); // instantâneo: não compete com a rolagem até a estrela
    if (parts[0] === "mitologia" && parts[2] === "estrela") focusStar(parts[3]);
  }

  // story accordion (event delegation)
  function setStoryOpen(item, open) {
    item.classList.toggle("open", open);
    item.querySelector(".story-toggle").textContent = open ? "−" : "+";
    item.querySelector(".story-open").setAttribute("aria-expanded", String(open));
  }
  document.addEventListener("click", (e) => {
    const summary = e.target.closest(".story-summary");
    if (summary) setStoryOpen(summary.parentElement, !summary.parentElement.classList.contains("open"));
  });

  // mobile nav toggle
  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("nav-toggle");
    const nav = document.getElementById("site-nav");
    btn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    document.addEventListener("click", (e) => {
      if (nav.classList.contains("open") && !btn.contains(e.target) && (!nav.contains(e.target) || e.target.closest("a"))) setMenu(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); btn.focus(); }
    });

    const header = document.getElementById("site-header");
    // altura real do cabeçalho fixo, para as barras fixas abaixo dele (ex.: letras do glossário)
    if (header && window.ResizeObserver) {
      new ResizeObserver(() => document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px")).observe(header);
    }
    window.addEventListener("scroll", () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 8);
    });
  });

  window.addEventListener("hashchange", route);
  document.addEventListener("DOMContentLoaded", route);
})();
