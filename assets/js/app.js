/* Router e renderização das páginas do site MYTHOS. */
(function () {
  "use strict";
  const DATA = window.MYTHOS_DATA;
  const app = document.getElementById("app-main");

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
          <div class="deity-cards">
            ${pt.deities.map((d) => `
              <div class="deity-card" id="divindade-${window.MythosSearch.slugify(d.name)}">
                ${mythosIcon(d.icon, "deity-icon")}
                <div>
                  <h3>${esc(d.name)}</h3>
                  <p class="deity-role">${esc(d.role)}</p>
                  <p class="deity-symbol">Símbolo: ${esc(d.symbol)}</p>
                </div>
              </div>`).join("")}
          </div>
        </div>
        <div class="divider"><hr></div>` : "";

    if (m.complete) {
      genealogyHtml = `
        <div class="detail-section">
          <h2>Panteão em destaque</h2>
          ${m.genealogy.map((row) => `
            <div class="geneo-row">
              <span class="geneo-pill">${esc(row.parents)}</span>
              <span class="geneo-arrow">&rarr;</span>
              ${row.children.map((c) => `<span class="geneo-child">${esc(c)}</span>`).join("")}
            </div>`).join("")}
        </div>`;

      storiesHtml = `
        <div class="detail-section"><h2>Histórias marcantes</h2></div>
        <div class="story-list">
          ${m.stories.map((s) => `
            <div class="story-item" data-slug="${s.slug}">
              <div class="story-summary">
                <div>
                  <h3>${esc(s.title)}</h3>
                  <p>${esc(s.hook)}</p>
                </div>
                <span class="story-toggle">+</span>
              </div>
              <div class="story-body">
                <div class="story-tags">${s.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
                ${s.body.map((p) => `<p>${esc(p)}</p>`).join("")}
                <a class="story-link" href="#/mitologia/${slug}/${s.slug}">Ler como página completa &rarr;</a>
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
      ${deitiesHtml}
      ${genealogyHtml}
      ${storiesHtml}
      <div class="detail-actions" style="--myth-color:${m.color}">
        <a class="btn btn-accent" href="#/comparar/${slug}">Comparar com outra mitologia</a>
        <a class="btn" href="#/linha-do-tempo/${slug}">Ver na linha do tempo</a>
        <a class="btn" href="#/">&larr; Voltar ao atlas</a>
      </div>
    `;
  }

  // -------------------------------------------------------------- STORY
  function renderStory(mythSlug, storySlug) {
    const m = mythBySlug(mythSlug);
    if (!m || !m.complete) return renderNotFound();
    const idx = m.stories.findIndex((s) => s.slug === storySlug);
    if (idx === -1) return renderNotFound();
    const s = m.stories[idx];
    const next = m.stories[idx + 1];

    app.innerHTML = `
      <div class="breadcrumb breadcrumb-story page-enter">
        <a href="#/">Atlas</a> / <a href="#/mitologia/${mythSlug}">${esc(m.name)}</a> / ${esc(s.title)}
      </div>
      <div class="story-page" style="--myth-color:${m.color}">
        <a class="eyebrow" href="#/mitologia/${mythSlug}">${esc(m.name)}</a>
        <h1>${esc(s.title)}</h1>
        <div class="story-tags">${s.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <button class="share-btn" data-share data-share-title="${esc(s.title)} · ${esc(m.name)}" data-share-text="${esc(s.hook)}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8 L15.8 6.2 M8.2 13.2 L15.8 17.8"/></svg>
          Compartilhar
        </button>
        <div class="story-text">${s.body.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        ${storyArchetypesHtml(mythSlug, storySlug)}
        <div class="story-nav">
          <a href="#/mitologia/${mythSlug}">&larr; Todas as histórias</a>
          ${next ? `<a class="next" href="#/mitologia/${mythSlug}/${next.slug}">${esc(next.title)} &rarr;</a>` : `<a class="next" href="#/mitologia/${mythSlug}">Fim das histórias &rarr;</a>`}
        </div>
      </div>
    `;
  }

  // ----------------------------------------------------------- GLOSSARY
  function renderGlossary(initial) {
    app.innerHTML = `
      <div class="page-head page-enter">
        <h1>Glossário</h1>
        <p>Termos essenciais das mitologias apresentadas aqui.</p>
      </div>
      <div class="glossary-search">
        <input type="text" id="glossary-input" placeholder="Buscar um termo...">
      </div>
      <div class="glossary-list" id="glossary-list"></div>
    `;
    const list = document.getElementById("glossary-list");
    const input = document.getElementById("glossary-input");

    function colorFor(mythKey) {
      if (!mythKey) return "var(--accent)";
      const m = DATA.mythologies[mythKey];
      return m ? m.color : "var(--accent)";
    }

    function paint(filter) {
      const norm = window.MythosSearch.norm;
      const q = norm((filter || "").trim());
      const items = DATA.glossary.filter((g) => !q || norm(g.term).includes(q) || norm(g.def).includes(q));
      list.innerHTML = items.length ? items.map((g) => `
        <div class="glossary-item">
          <p class="glossary-term" style="--term-color:${colorFor(g.myth)}">${esc(g.term)}</p>
          <p class="glossary-def">${esc(g.def)}</p>
        </div>`).join("") : `<div class="glossary-empty">Nenhum termo encontrado para "${esc(filter)}".</div>`;
    }
    let start = "";
    try { start = initial ? decodeURIComponent(initial) : ""; } catch (_) { start = initial; }
    input.value = start;
    paint(start);
    input.addEventListener("input", (e) => paint(e.target.value));
  }

  // ------------------------------------------------------------ COMPARE
  function renderCompare(aSlug, bSlug) {
    const order = DATA.order;
    const a = aSlug && DATA.mythologies[aSlug] ? aSlug : order[0];
    let b = bSlug && DATA.mythologies[bSlug] ? bSlug : order.find((s) => s !== a && DATA.mythologies[s].complete) || order.find((s) => s !== a);
    if (b === a) b = order.find((s) => s !== a);

    const options = (selected) => order.map((slug) => {
      const m = DATA.mythologies[slug];
      return `<option value="${slug}" ${slug === selected ? "selected" : ""}>${esc(m.name)}</option>`;
    }).join("");

    app.innerHTML = `
      <div class="page-head page-enter"><h1>Comparar mitologias</h1></div>
      <div class="compare-selects">
        <select id="sel-a">${options(a)}</select>
        <select id="sel-b">${options(b)}</select>
      </div>
      <div class="compare-table" id="compare-table"></div>
    `;

    function row(label, valA, valB, colorA, colorB) {
      return `
        <div class="compare-row">
          <div class="compare-label">${esc(label)}</div>
          <div class="compare-val left" style="--sel-a-color:${colorA}">${valA}</div>
          <div class="compare-val right" style="--sel-b-color:${colorB}">${valB}</div>
        </div>`;
    }

    function paint(slugA, slugB) {
      const ma = DATA.mythologies[slugA], mb = DATA.mythologies[slugB];
      const table = document.getElementById("compare-table");
      const storyA = ma.complete && ma.stories.length ? ma.stories[0].title : "Chega em breve";
      const storyB = mb.complete && mb.stories.length ? mb.stories[0].title : "Chega em breve";
      table.innerHTML =
        row("Região", esc(ma.region), esc(mb.region), ma.color, mb.color) +
        row("Era", esc(ma.era), esc(mb.era), ma.color, mb.color) +
        row("Divindade suprema", `<b>${esc(ma.supreme.name)}</b> — ${esc(ma.supreme.note)}`, `<b>${esc(mb.supreme.name)}</b> — ${esc(mb.supreme.note)}`, ma.color, mb.color) +
        row("Tema da criação", esc(ma.creationTheme), esc(mb.creationTheme), ma.color, mb.color) +
        row("Vida após a morte", esc(ma.afterlife), esc(mb.afterlife), ma.color, mb.color) +
        row("História marcante", esc(storyA), esc(storyB), ma.color, mb.color);

      document.getElementById("sel-a").style.setProperty("--sel-color", ma.color);
      document.getElementById("sel-b").style.setProperty("--sel-color", mb.color);
    }

    const selA = document.getElementById("sel-a");
    const selB = document.getElementById("sel-b");
    selA.style.setProperty("--sel-color", DATA.mythologies[a].color);
    selB.style.setProperty("--sel-color", DATA.mythologies[b].color);
    paint(a, b);
    selA.addEventListener("change", () => { location.hash = `#/comparar/${selA.value}/${selB.value}`; });
    selB.addEventListener("change", () => { location.hash = `#/comparar/${selA.value}/${selB.value}`; });
  }

  // ------------------------------------------------------------ TIMELINE
  const TL_START = -3500;
  const TL_END = Math.max(2026, new Date().getFullYear());
  const tlPct = (y) => (((y - TL_START) / (TL_END - TL_START)) * 100).toFixed(3);
  const tlYear = (y) => (y < 0 ? `${-y} a.C.` : y === 0 ? "1 d.C." : `${y} d.C.`);

  // Marcos muito próximos na mesma faixa sobem/descem um nível para não se sobreporem.
  function tlLevels(events) {
    const OFFSETS = [0, -1, 1];
    const last = OFFSETS.map(() => -Infinity);
    return events.map((e) => {
      const p = Number(tlPct(e.year));
      let lvl = OFFSETS.findIndex((_, i) => p - last[i] >= 1.6);
      if (lvl < 0) lvl = 0;
      last[lvl] = p;
      return OFFSETS[lvl];
    });
  }

  function renderTimeline(selected) {
    const ticks = [];
    for (let y = TL_START; y <= 2000; y += 500) ticks.push(y);

    const rows = DATA.order.map((slug) => {
      const m = DATA.mythologies[slug];
      const t = DATA.timeline[slug];
      const s = t.span;
      const levels = tlLevels(t.events);
      const markers = t.events.map((e, i) => `
        <button class="tl-event" style="left:${tlPct(e.year)}%;--lvl:${levels[i]}" data-tl-select="${slug}" data-tl-event="${i}"
          title="${esc(e.when)} — ${esc(e.text)}" aria-label="${esc(m.name)}, ${esc(e.when)}: ${esc(e.text)}"></button>`).join("");
      return `
        <div class="tl-row" data-tl-row="${slug}" style="--myth-color:${m.color}">
          <button class="tl-label" data-tl-select="${slug}"><span class="tl-code">${m.code}</span>${esc(m.name)}</button>
          <div class="tl-track">
            <button class="tl-bar${s.living ? " is-living" : ""}${s.fuzzyStart ? " is-fuzzy" : ""}" data-tl-select="${slug}"
              style="left:${tlPct(s.from)}%;width:${(tlPct(s.to) - tlPct(s.from)).toFixed(3)}%"
              aria-label="${esc(m.name)}: ${esc(s.fromLabel)} até ${esc(s.toLabel)}"></button>
            ${markers}
          </div>
        </div>`;
    }).join("");

    app.innerHTML = `
      <div class="page-head page-enter">
        <h1>Linha do tempo</h1>
        <p>Quando cada tradição foi praticada e quando seus mitos foram registrados. Clique numa faixa ou num marco para ver os detalhes.</p>
      </div>
      <div class="tl-legend">
        <span><i class="tl-key-bar"></i>período em que a tradição foi praticada</span>
        <span><i class="tl-key-event"></i>marco ou fonte escrita</span>
        <span><i class="tl-key-living"></i>tradição viva até hoje</span>
        <span><i class="tl-key-fuzzy"></i>origem incerta</span>
      </div>
      <div class="tl-scroll">
        <div class="tl-chart">
          <div class="tl-grid" aria-hidden="true">${ticks.map((y) => `<i style="left:${tlPct(y)}%"></i>`).join("")}</div>
          <div class="tl-row tl-axis">
            <div class="tl-label tl-label-spacer"></div>
            <div class="tl-track">
              ${ticks.map((y) => `<span class="tl-tick" style="left:${tlPct(y)}%"><span>${tlYear(y)}</span></span>`).join("")}
            </div>
          </div>
          ${rows}
        </div>
      </div>
      <div class="tl-panel" id="tl-panel" aria-live="polite"></div>
    `;
    tlSelect(DATA.mythologies[selected] ? selected : null, null, false);
  }

  function tlSelect(slug, eventIdx, scroll) {
    const panel = document.getElementById("tl-panel");
    if (!panel) return;
    document.querySelectorAll(".tl-chart").forEach((c) => c.classList.toggle("has-selection", !!slug));
    document.querySelectorAll("[data-tl-row]").forEach((r) => r.classList.toggle("is-selected", r.dataset.tlRow === slug));
    document.querySelectorAll(".tl-event").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.tlSelect === slug && Number(b.dataset.tlEvent) === eventIdx));

    if (!slug) {
      panel.innerHTML = `<p class="tl-panel-empty">Selecione uma tradição para ver seus marcos.</p>`;
      return;
    }
    const m = DATA.mythologies[slug];
    const t = DATA.timeline[slug];
    const titleOf = (s) => (m.stories.find((x) => x.slug === s) || {}).title;
    panel.style.setProperty("--myth-color", m.color);
    panel.innerHTML = `
      <div class="tl-panel-head">
        <div class="detail-badge">${m.code}</div>
        <div>
          <h2>${esc(m.name)}</h2>
          <p class="tl-span">${esc(t.span.fromLabel)} → ${esc(t.span.toLabel)}</p>
        </div>
        <a class="btn btn-accent" href="#/mitologia/${slug}">Abrir mitologia</a>
      </div>
      <ol class="tl-list">
        ${t.events.map((e, i) => `
          <li class="tl-item${i === eventIdx ? " is-active" : ""}">
            <span class="tl-when">${esc(e.when)}</span>
            <span class="tl-text">${esc(e.text)}${e.story && titleOf(e.story)
              ? ` <a class="story-link" href="#/mitologia/${slug}/${e.story}">Ler: ${esc(titleOf(e.story))} &rarr;</a>` : ""}</span>
          </li>`).join("")}
      </ol>`;
    history.replaceState(null, "", `#/linha-do-tempo/${slug}`);
    tlRevealBar(slug);
    if (scroll) panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // Em telas estreitas o gráfico rola na horizontal: leva a faixa selecionada para a vista.
  function tlRevealBar(slug) {
    const scroller = document.querySelector(".tl-scroll");
    const bar = document.querySelector(`[data-tl-row="${slug}"] .tl-bar`);
    const label = document.querySelector(`[data-tl-row="${slug}"] .tl-label`);
    if (!scroller || !bar || !label || scroller.scrollWidth <= scroller.clientWidth) return;
    const barLeft = bar.getBoundingClientRect().left - scroller.getBoundingClientRect().left + scroller.scrollLeft;
    scroller.scrollLeft = Math.max(0, barLeft - label.offsetWidth - 24);
  }

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-tl-select]");
    if (!el) return;
    const idx = el.dataset.tlEvent !== undefined ? Number(el.dataset.tlEvent) : null;
    tlSelect(el.dataset.tlSelect, idx, true);
  });

  // ---------------------------------------------------------- ARCHETYPES
  const arBySlug = (slug) => DATA.archetypes.find((a) => a.slug === slug);
  const arMyths = (a) => new Set(a.refs.map((r) => r.myth));

  function storyArchetypesHtml(mythSlug, storySlug) {
    const list = DATA.archetypes.filter((a) => a.refs.some((r) => r.myth === mythSlug && r.story === storySlug));
    if (!list.length) return "";
    return `
      <div class="story-archetypes">
        <span class="story-archetypes-label">Arquétipos — esta história tem parentes em outras tradições:</span>
        ${list.map((a) => `<a class="ar-chip" href="#/arquetipos/${a.slug}">${esc(a.name)} <span>${arMyths(a).size} tradições</span></a>`).join("")}
      </div>`;
  }

  function renderArchetypes(selected) {
    const head = DATA.order.map((slug) => {
      const m = DATA.mythologies[slug];
      return `<div class="ar-col" style="--myth-color:${m.color}" title="${esc(m.name)}"><span class="tl-code">${m.code}</span></div>`;
    }).join("");

    const rows = DATA.archetypes.map((a) => {
      const cells = DATA.order.map((slug) => {
        const m = DATA.mythologies[slug];
        const n = a.refs.filter((r) => r.myth === slug).length;
        return n
          ? `<button class="ar-cell has-dot" style="--myth-color:${m.color}" data-ar-select="${a.slug}" data-ar-myth="${slug}"
               aria-label="${esc(a.name)} na mitologia ${esc(m.name)}: ${n} ${n > 1 ? "histórias" : "história"}"><i>${n}</i></button>`
          : `<span class="ar-cell" aria-hidden="true"><i></i></span>`;
      }).join("");
      return `
        <div class="ar-row" data-ar-row="${a.slug}">
          <button class="ar-name" data-ar-select="${a.slug}">${esc(a.name)}<span>${arMyths(a).size} tradições</span></button>
          ${cells}
        </div>`;
    }).join("");

    app.innerHTML = `
      <div class="page-head page-enter">
        <h1>Mapa de arquétipos</h1>
        <p>Histórias de povos que nunca se encontraram repetem as mesmas estruturas. Cada ponto mostra quantas histórias de uma tradição seguem aquele tema — clique para comparar as versões.</p>
      </div>
      <div class="tl-scroll">
        <div class="ar-grid" role="grid">
          <div class="ar-row ar-head"><div class="ar-name ar-name-spacer"></div>${head}</div>
          ${rows}
        </div>
      </div>
      <div class="tl-panel" id="ar-panel" aria-live="polite"></div>
    `;
    arSelect(arBySlug(selected) ? selected : null, null, false);
  }

  function arSelect(slug, mythSlug, scroll) {
    const panel = document.getElementById("ar-panel");
    if (!panel) return;
    document.querySelectorAll(".ar-grid").forEach((g) => g.classList.toggle("has-selection", !!slug));
    document.querySelectorAll("[data-ar-row]").forEach((r) => r.classList.toggle("is-selected", r.dataset.arRow === slug));
    if (!slug) {
      panel.innerHTML = `<p class="tl-panel-empty">Selecione um tema para ver as histórias de cada tradição.</p>`;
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
          <div class="ar-group-head"><span class="tl-code">${m.code}</span>${esc(m.name)}</div>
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
    history.replaceState(null, "", `#/arquetipos/${slug}`);
    if (scroll) {
      const target = (mythSlug && document.getElementById(`ar-group-${mythSlug}`)) || panel;
      target.scrollIntoView({ behavior: "smooth", block: mythSlug ? "center" : "start" });
    }
  }

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-ar-select]");
    if (!el) return;
    arSelect(el.dataset.arSelect, el.dataset.arMyth || null, true);
  });

  function renderNotFound() {
    app.innerHTML = `
      <div class="page-head page-enter">
        <h1>Página não encontrada</h1>
        <p><a href="#/">Voltar ao atlas</a></p>
      </div>`;
  }

  // Leva o leitor ao cartão da divindade (vindo da busca) e o destaca por um instante.
  function focusDeity(deitySlug) {
    const card = deitySlug && document.getElementById(`divindade-${deitySlug}`);
    if (!card) return;
    card.scrollIntoView({ block: "center", behavior: "instant" });
    card.classList.add("is-highlight");
    setTimeout(() => card.classList.remove("is-highlight"), 2400);
  }

  // ------------------------------------------------------------ TÍTULOS
  function pageTitle(parts) {
    const SITE = "MYTHOS";
    const m = parts[1] && DATA.mythologies[parts[1]];
    if (!parts.length) return `${SITE} — Mitologias do Mundo`;
    if (parts[0] === "mitologia" && m) {
      if (parts[2] === "divindade") {
        const pd = ((DATA.pantheon[parts[1]] || {}).deities || []).find((d) => window.MythosSearch.slugify(d.name) === parts[3]);
        if (pd) return `${pd.name} · ${m.name} — ${SITE}`;
      }
      const st = parts[2] && m.stories.find((x) => x.slug === parts[2]);
      return st ? `${st.title} · ${m.name} — ${SITE}` : `Mitologia ${m.name} — ${SITE}`;
    }
    const a = parts[0] === "arquetipos" && parts[1] && DATA.archetypes.find((x) => x.slug === parts[1]);
    if (a) return `${a.name} · Arquétipos — ${SITE}`;
    const names = { glossario: "Glossário", comparar: "Comparar mitologias", "linha-do-tempo": "Linha do tempo", arquetipos: "Mapa de arquétipos" };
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
    const url = location.href;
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
  const SEARCH_LABELS = { myth: "Tradições", deity: "Divindades", story: "Histórias", archetype: "Arquétipos", glossary: "Glossário" };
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
      results.innerHTML = `<p class="search-hint">Nada encontrado para “${esc(q)}”.</p>`;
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

  function route() {
    const hash = location.hash || "#/";
    const parts = hash.replace(/^#\//, "").split("/").filter(Boolean);

    if (window.__mythosSphere && parts.length !== 0) {
      window.__mythosSphere.destroy();
      window.__mythosSphere = null;
    }

    if (parts.length === 0) {
      renderHome();
    } else if (parts[0] === "mitologia" && parts[1] && !parts[2]) {
      renderMythology(parts[1]);
    } else if (parts[0] === "mitologia" && parts[1] && parts[2] === "divindade") {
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
    } else {
      renderNotFound();
    }
    updateNav();
    document.title = pageTitle(parts);
    window.scrollTo({ top: 0, behavior: "instant" }); // instantâneo: não compete com a rolagem até a divindade
    if (parts[0] === "mitologia" && parts[2] === "divindade") focusDeity(parts[3]);
  }

  // story accordion (event delegation)
  document.addEventListener("click", (e) => {
    const summary = e.target.closest(".story-summary");
    if (summary) {
      summary.parentElement.classList.toggle("open");
      const toggle = summary.querySelector(".story-toggle");
      if (toggle) toggle.textContent = summary.parentElement.classList.contains("open") ? "−" : "+";
    }
  });

  // mobile nav toggle
  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("nav-toggle");
    const nav = document.getElementById("site-nav");
    if (btn && nav) btn.addEventListener("click", () => nav.classList.toggle("open"));

    const header = document.getElementById("site-header");
    window.addEventListener("scroll", () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 8);
    });
  });

  window.addEventListener("hashchange", route);
  document.addEventListener("DOMContentLoaded", route);
})();
