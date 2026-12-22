/* Genealogia como constelação: cada divindade é uma estrela, por geração, de cima para baixo;
   casais ligados por pontilhado, e uma linha do meio do casal até cada filho.
   Funções puras (sem DOM): MythosConstellation.layout(genealogia) e .svg(genealogia, opções). */
(function () {
  "use strict";

  // prancha de 1100 de largura; cada família é uma constelação própria, arrumadas em faixas
  const W = 1100, MARGIN = 40, TOP = 40, ROW = 118, GAP = 26, FAM_GAP = 70, BAND_GAP = 64;
  // largura aproximada do rótulo (Literata 15px / Bodoni 20px)
  const labelW = (s, isMain) => Math.max(24, s.length * (isMain ? 10.4 : 7.8));

  // "Oraniã, fundador de Oyó" → "Oraniã"; "Vishnu — avatares" → "Vishnu"; "Olokun (em algumas…)" → "Olokun"
  const keyOf = (s) => String(s).split(/\s*(?:,|\(|—)\s*/)[0].trim();
  // linhas que descrevem emanação/variante (não parentesco estrito) ficam tracejadas
  const isLoose = (s) => /—|algumas|tradiç/i.test(s);

  // "Quetzalcóatl / Kukulkán" destaca "Quetzalcóatl"; "Izanagi e Izanami" destaca as duas estrelas
  function mainSet(highlight) {
    const main = new Set();
    (highlight || []).forEach((name) => {
      const k = keyOf(name);
      main.add(k);
      k.split(" / ").forEach((p) => main.add(p.trim()));
      k.split(" e ").forEach((p) => main.add(p.trim()));
    });
    return main;
  }

  function layout(genealogy, opts) {
    const main = mainSet(opts && opts.highlight);
    const nodes = new Map();
    let seen = 0;
    const node = (full) => {
      const k = keyOf(full);
      if (!nodes.has(k)) nodes.set(k, { label: k, title: full, parents: new Set(), partners: new Set(), first: seen++, gen: 0 });
      return nodes.get(k);
    };
    const rels = [];
    genealogy.forEach((row) => {
      const ps = row.parents.split(/\s*&\s*/).map(node);
      if (ps.length === 2) { ps[0].partners.add(ps[1].label); ps[1].partners.add(ps[0].label); }
      const kids = row.children.flatMap((c) => c.split(/\s*&\s*/)).map(node);
      kids.forEach((k) => ps.forEach((p) => k.parents.add(p.label)));
      rels.push({ parents: ps.map((p) => p.label), kids: kids.map((k) => k.label), loose: isLoose(row.parents) });
    });
    nodes.forEach((n) => { n.main = main.has(n.label); n.w = labelW(n.label, n.main); });

    // gerações: filho = geração do pai mais recente + 1; parceiro sem pais = geração do parceiro
    for (let it = 0; it < 30; it++) {
      let changed = false;
      nodes.forEach((n) => {
        let g = 0;
        if (n.parents.size) n.parents.forEach((p) => { g = Math.max(g, nodes.get(p).gen + 1); });
        else n.partners.forEach((p) => { g = Math.max(g, nodes.get(p).gen); });
        if (g !== n.gen) { n.gen = g; changed = true; }
      });
      if (!changed) break;
    }

    // famílias = componentes ligados por parentesco ou casamento
    const up = new Map();
    const find = (k) => { while (up.get(k) !== k) { up.set(k, up.get(up.get(k))); k = up.get(k); } return k; };
    nodes.forEach((n) => up.set(n.label, n.label));
    const join = (a, b) => { const ra = find(a), rb = find(b); if (ra !== rb) up.set(rb, ra); };
    nodes.forEach((n) => { n.parents.forEach((p) => join(n.label, p)); n.partners.forEach((p) => join(n.label, p)); });
    const famIndex = new Map();
    const families = [];
    [...nodes.values()].sort((a, b) => a.first - b.first).forEach((n) => {
      const r = find(n.label);
      if (!famIndex.has(r)) { famIndex.set(r, families.length); families.push([]); }
      n.family = famIndex.get(r);
      families[n.family].push(n);
    });

    // cada família: linhas por geração; filhos centrados sob os pais; rótulos sem colisão
    const boxes = families.map((fam) => {
      const g0 = Math.min(...fam.map((n) => n.gen));
      const gens = [];
      fam.forEach((n) => { (gens[n.gen - g0] = gens[n.gen - g0] || []).push(n); });
      gens.forEach((row) => {
        if (!row) return;
        row.forEach((n) => {
          const xs = [...n.parents].map((p) => nodes.get(p).x).filter((v) => v !== undefined);
          n.bary = xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;
        });
        // primeiro quem tem pais (ou a geração inicial); irmãos que são casal ficam juntos
        const anchored = row.filter((n) => n.bary !== null || !n.partners.size || ![...n.partners].some((p) => row.includes(nodes.get(p)) && nodes.get(p).parents.size))
          .sort((a, b) => (a.bary ?? -1) - (b.bary ?? -1) || a.first - b.first);
        for (let i = 0; i < anchored.length; i++) {
          const n = anchored[i];
          let at = i + 1;
          [...n.partners].forEach((pl) => {
            const j = anchored.findIndex((m, idx) => idx > i && m.label === pl && m.bary === n.bary);
            if (j > at) { const [m] = anchored.splice(j, 1); anchored.splice(at, 0, m); }
            if (j >= at) at++;
          });
        }
        // parceiros sem pais conhecidos ficam colados ao par; se o par abre o bloco de irmãos,
        // entram à esquerda dele (o primeiro citado mais perto), para o bloco continuar inteiro sob os pais
        const consorts = new Map();
        row.filter((n) => !anchored.includes(n)).sort((a, b) => a.first - b.first).forEach((n) => {
          const mate = anchored.find((m) => n.partners.has(m.label));
          if (!consorts.has(mate)) consorts.set(mate, []);
          consorts.get(mate).push(n);
        });
        consorts.forEach((list, mate) => {
          const key = [...mate.parents].sort().join("|");
          const same = (m) => key && [...m.parents].sort().join("|") === key;
          let i = anchored.indexOf(mate), st = i, en = i;
          while (st > 0 && same(anchored[st - 1])) st--;
          while (en < anchored.length - 1 && same(anchored[en + 1])) en++;
          if (!key) { st = en = i; }
          if (i === st && i !== en) anchored.splice(st, 0, ...list.slice().reverse());
          else {
            // colado ao par, depois dos parceiros que já estão ao lado dele
            let at = i + 1;
            while (at < anchored.length && mate.partners.has(anchored[at].label)) at++;
            anchored.splice(at, 0, ...list);
          }
        });
        // blocos de irmãos consecutivos com os mesmos pais, centrados sob o meio dos pais
        const blocks = [];
        anchored.forEach((n) => {
          const key = [...n.parents].sort().join("|");
          const last = blocks[blocks.length - 1];
          if (last && key && last.key === key) last.nodes.push(n); else blocks.push({ key, nodes: [n], want: n.bary });
        });
        let right = -Infinity;
        blocks.forEach((b) => {
          const width = b.nodes.reduce((s, n) => s + n.w, 0) + GAP * (b.nodes.length - 1);
          let left = b.want !== null ? b.want - width / 2 : right + GAP;
          if (left < right + GAP) left = right + GAP;
          if (!Number.isFinite(left)) left = 0;
          b.nodes.forEach((n) => { n.x = left + n.w / 2; left += n.w + GAP; });
          right = left - GAP;
        });
        // empurrar só para a direita desloca a fileira; recentra pelo desvio médio dos blocos
        const placed = blocks.filter((b) => b.want !== null);
        if (placed.length) {
          const shift = placed.reduce((acc, b) => acc + b.want - (b.nodes[0].x + b.nodes[b.nodes.length - 1].x) / 2, 0) / placed.length;
          anchored.forEach((n) => { n.x += shift; });
        }
        row.forEach((n) => { n.y = (n.gen - g0) * ROW; });
      });
      // a geração de cima é posta antes dos filhos; agora recentra cada casal/ancestral sobre os seus filhos
      const top = gens[0];
      const kidsOf = (n) => fam.filter((c) => c.parents.has(n.label));
      const units = [];
      top.forEach((n) => {
        const last = units[units.length - 1];
        if (last && last.some((m) => m.partners.has(n.label))) last.push(n); else units.push([n]);
      });
      let edge = -Infinity;
      units.forEach((u) => {
        const kids = [...new Set(u.flatMap(kidsOf))];
        const width = u.reduce((s2, n) => s2 + n.w, 0) + GAP * (u.length - 1);
        const cur = (u[0].x - u[0].w / 2 + u[u.length - 1].x + u[u.length - 1].w / 2) / 2;
        const want = kids.length ? kids.reduce((s2, c) => s2 + c.x, 0) / kids.length : cur;
        let left = Math.max(want - width / 2, edge + GAP);
        u.forEach((n) => { n.x = left + n.w / 2; left += n.w + GAP; });
        edge = left - GAP;
      });
      const l = Math.min(...fam.map((n) => n.x - n.w / 2)), r = Math.max(...fam.map((n) => n.x + n.w / 2));
      fam.forEach((n) => { n.x -= l; });
      return { fam, w: r - l, h: Math.max(...fam.map((n) => n.y)) };
    });

    // arruma as famílias em faixas da largura da prancha, cada faixa centrada
    const avail = W - 2 * MARGIN;
    const bands = [];
    boxes.forEach((b) => {
      const band = bands[bands.length - 1];
      if (band && band.w + FAM_GAP + b.w <= avail) { b.dx = band.w + FAM_GAP; band.w += FAM_GAP + b.w; band.items.push(b); band.h = Math.max(band.h, b.h); }
      else { b.dx = 0; bands.push({ w: b.w, h: b.h, items: [b] }); }
    });
    const width = Math.max(W, ...bands.map((b) => b.w + 2 * MARGIN));
    let y = TOP;
    bands.forEach((band) => {
      const x0 = (width - band.w) / 2;
      band.items.forEach((b) => b.fam.forEach((n) => { n.x += x0 + b.dx; n.y += y; }));
      y += band.h + ROW / 2 + BAND_GAP;
    });

    const f = (v) => v.toFixed(1);
    const edges = [];
    const couples = new Set();
    rels.forEach((r) => {
      const ps = r.parents.map((p) => nodes.get(p));
      let ox, oy;
      if (ps.length === 2) {
        const key = r.parents.slice().sort().join("|");
        // casal vizinho: reta; com estrelas entre os dois, um arco mais alto a cada estrela,
        // para que os vários casais de um mesmo deus não se sobreponham
        const lo = Math.min(ps[0].x, ps[1].x), hi = Math.max(ps[0].x, ps[1].x);
        const between = ps[0].y === ps[1].y ? [...nodes.values()].filter((n) => n.y === ps[0].y && n.x > lo && n.x < hi).length : 0;
        const lift = Math.min(ROW * 0.42, between * 12);
        ox = (ps[0].x + ps[1].x) / 2; oy = (ps[0].y + ps[1].y) / 2 - lift;
        if (!couples.has(key)) {
          couples.add(key);
          edges.push({ kind: "couple", d: `M${f(ps[0].x)} ${f(ps[0].y)}Q${f(ox)} ${f(oy - lift)} ${f(ps[1].x)} ${f(ps[1].y)}` });
        }
      } else { ox = ps[0].x; oy = ps[0].y; }
      r.kids.forEach((k) => {
        const c = nodes.get(k);
        edges.push({ kind: r.loose ? "loose" : "line", d: `M${f(ox)} ${f(oy)}L${f(c.x)} ${f(c.y)}` });
      });
    });

    const list = [...nodes.values()];
    const height = Math.max(...list.map((n) => n.y)) + 56;
    return { width, height, nodes: list, edges };
  }

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function svg(genealogy, opts) {
    opts = opts || {};
    const g = layout(genealogy, opts);
    const f = (v) => v.toFixed(1);
    const star = (x, y, r) => `M${f(x)} ${f(y - r)}L${f(x + r * 0.28)} ${f(y - r * 0.28)}L${f(x + r)} ${f(y)}L${f(x + r * 0.28)} ${f(y + r * 0.28)}L${f(x)} ${f(y + r)}L${f(x - r * 0.28)} ${f(y + r * 0.28)}L${f(x - r)} ${f(y)}L${f(x - r * 0.28)} ${f(y - r * 0.28)}Z`;
    const edges = g.edges.map((e) => `<path d="${e.d}" class="cs-${e.kind}"/>`).join("");
    const stars = g.nodes.map((n) => {
      const isMain = n.main;
      const href = opts.href && isMain ? opts.href(n.title) : null; // estrela principal abre a página da divindade
      return `${href ? `<a href="${esc(href)}">` : ""}<g class="cs-star${isMain ? " is-main" : ""}" data-nome="${esc(n.label)}"><title>${esc(n.title)}</title>
        ${isMain ? `<circle cx="${f(n.x)}" cy="${f(n.y)}" r="13" class="cs-halo"/>` : ""}
        <path d="${star(n.x, n.y, isMain ? 10 : 6)}" class="cs-shape"/>
        <text x="${f(n.x)}" y="${f(n.y + (isMain ? 32 : 24))}" text-anchor="middle">${esc(n.label)}</text></g>${href ? "</a>" : ""}`;
    }).join("");
    return `<svg class="cs-chart" viewBox="0 0 ${g.width} ${Math.ceil(g.height)}" style="--myth-color:${opts.color || "#C9A86A"}" role="img" aria-label="Genealogia em forma de constelação">${edges}${stars}</svg>`;
  }

  // legenda com amostras desenhadas com as mesmas classes do gráfico; o tracejado só aparece se existir
  function legend(genealogy) {
    const hasLoose = layout(genealogy).edges.some((e) => e.kind === "loose");
    const sample = (inner, w) => `<svg viewBox="0 0 ${w || 40} 24" width="${w || 40}" height="24" aria-hidden="true">${inner}</svg>`;
    const item = (svgHtml, text) => `<li>${svgHtml}<span>${text}</span></li>`;
    return `<ul class="cs-legend" aria-label="Legenda da constelação">
      ${item(sample(`<g class="cs-star is-main"><circle cx="20" cy="12" r="10" class="cs-halo"/><path d="M20 4L22.2 9.8L28 12L22.2 14.2L20 20L17.8 14.2L12 12L17.8 9.8Z" class="cs-shape"/></g>`), "divindade principal")}
      ${item(sample(`<g class="cs-star"><path d="M20 7L21.4 10.6L25 12L21.4 13.4L20 17L18.6 13.4L15 12L18.6 10.6Z" class="cs-shape"/></g>`), "outra divindade")}
      ${item(sample(`<path d="M2 12H38" class="cs-couple"/>`), "casal")}
      ${item(sample(`<path d="M8 3L32 21" class="cs-line"/>`), "pais &rarr; filhos")}
      ${hasLoose ? item(sample(`<path d="M8 3L32 21" class="cs-loose"/>`), "emanação ou variante") : ""}
    </ul>`;
  }

  window.MythosConstellation = { layout, svg, legend, keyOf };
})();
