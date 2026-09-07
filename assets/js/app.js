/* Router e renderização das páginas do site MYTHOS. */
(function () {
  "use strict";
  const DATA = window.MYTHOS_DATA;
  const app = document.getElementById("app-main");

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function mythBySlug(slug) { return DATA.mythologies[slug]; }

  // ---------------------------------------------------------------- HOME
  function renderHome() {
    const cards = DATA.order.map((slug) => {
      const m = DATA.mythologies[slug];
      return `
        <a class="trad-card" href="#/mitologia/${slug}" style="--card-color:${m.color}">
          ${!m.complete ? '<span class="soon-badge">Em breve</span>' : ""}
          <div class="trad-badge">${m.code}</div>
          <h3>${esc(m.name)}</h3>
          <div class="trad-region">${esc(m.region)}</div>
          <p class="trad-desc">${esc(m.tagline)}</p>
        </a>`;
    }).join("");

    app.innerHTML = `
      <section class="hero page-enter">
        <span class="eyebrow">Um repositório de histórias antigas</span>
        <h1>Mitologias do Mundo</h1>
        <p>Deuses, monstros e heróis de dez tradições — da Grécia à Mesoamérica. Gire o globo ou escolha uma tradição abaixo.</p>
      </section>
      <div class="globe-panel">
        <div class="globe-frame" id="globe-frame">
          <div class="globe-tooltip" id="globe-tooltip"></div>
          <div class="globe-caption">globo interativo — arraste para girar, clique num pino</div>
          <div class="globe-hint" id="globe-zoom-hint">ctrl+scroll para aproximar</div>
        </div>
      </div>
      <h2 class="section-heading">Ou escolha uma tradição</h2>
      <div class="card-grid">${cards}</div>
    `;

    const frame = document.getElementById("globe-frame");
    if (frame && window.MythosGlobe) {
      const points = DATA.order.map((slug) => {
        const m = DATA.mythologies[slug];
        return { slug, name: m.name, region: m.region, lat: m.lat, lon: m.lon, color: getComputedColor(m.color) };
      });
      if (window.__mythosGlobeInstance) window.__mythosGlobeInstance.destroy();
      window.__mythosGlobeInstance = window.MythosGlobe.init(frame, points, (data) => {
        location.hash = `#/mitologia/${data.slug}`;
      });
    }
  }

  function getComputedColor(cssVar) {
    if (!cssVar.startsWith("var(")) return cssVar;
    const name = cssVar.slice(4, -1);
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#c9793f";
  }

  // ---------------------------------------------------------- MYTHOLOGY
  function renderMythology(slug) {
    const m = mythBySlug(slug);
    if (!m) return renderNotFound();

    let genealogyHtml, storiesHtml;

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
      <div class="breadcrumb page-enter"><a href="#/">Mapa</a> / ${esc(m.name)}</div>
      <div class="detail-header" style="--myth-color:${m.color}">
        <div class="detail-badge-row">
          <div class="detail-badge">${m.code}</div>
          <div class="detail-meta"><b>${esc(m.region)}</b> · ${esc(m.era)}</div>
        </div>
        <h1>${esc(m.name)}</h1>
        <p class="detail-tagline">${esc(m.tagline)}</p>
        <p class="detail-summary">${esc(m.summary)}</p>
      </div>
      <div class="divider"><hr></div>
      ${genealogyHtml}
      ${storiesHtml}
      <div class="detail-actions" style="--myth-color:${m.color}">
        <a class="btn btn-accent" href="#/comparar/${slug}">Comparar com outra mitologia</a>
        <a class="btn" href="#/">&larr; Voltar ao mapa</a>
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
      <div class="breadcrumb page-enter">
        <a href="#/">Mapa</a> / <a href="#/mitologia/${mythSlug}">${esc(m.name)}</a> / ${esc(s.title)}
      </div>
      <div class="story-page" style="--myth-color:${m.color}">
        <span class="eyebrow">${esc(m.name)}</span>
        <h1>${esc(s.title)}</h1>
        <div class="story-tags">${s.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="story-text">${s.body.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        <div class="story-nav">
          <a href="#/mitologia/${mythSlug}">&larr; Todas as histórias</a>
          ${next ? `<a class="next" href="#/mitologia/${mythSlug}/${next.slug}">${esc(next.title)} &rarr;</a>` : `<a class="next" href="#/mitologia/${mythSlug}">Fim das histórias &rarr;</a>`}
        </div>
      </div>
    `;
  }

  // ----------------------------------------------------------- GLOSSARY
  function renderGlossary() {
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
      const q = (filter || "").trim().toLowerCase();
      const items = DATA.glossary.filter((g) =>
        !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)
      );
      list.innerHTML = items.length ? items.map((g) => `
        <div class="glossary-item">
          <p class="glossary-term" style="--term-color:${colorFor(g.myth)}">${esc(g.term)}</p>
          <p class="glossary-def">${esc(g.def)}</p>
        </div>`).join("") : `<div class="glossary-empty">Nenhum termo encontrado para "${esc(filter)}".</div>`;
    }
    paint("");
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

  function renderNotFound() {
    app.innerHTML = `
      <div class="page-head page-enter">
        <h1>Página não encontrada</h1>
        <p><a href="#/">Voltar ao mapa</a></p>
      </div>`;
  }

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

    if (window.__mythosGlobeInstance && !(parts.length === 0)) {
      window.__mythosGlobeInstance.destroy();
      window.__mythosGlobeInstance = null;
    }

    if (parts.length === 0) {
      renderHome();
    } else if (parts[0] === "mitologia" && parts[1] && !parts[2]) {
      renderMythology(parts[1]);
    } else if (parts[0] === "mitologia" && parts[1] && parts[2]) {
      renderStory(parts[1], parts[2]);
    } else if (parts[0] === "glossario") {
      renderGlossary();
    } else if (parts[0] === "comparar") {
      renderCompare(parts[1], parts[2]);
    } else {
      renderNotFound();
    }
    updateNav();
    window.scrollTo(0, 0);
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
