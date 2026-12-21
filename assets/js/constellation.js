/* Genealogia como constelação: cada divindade é uma estrela, por geração, de cima para baixo;
   casais ligados por pontilhado, e uma linha do meio do casal até cada filho.
   Funções puras (sem DOM): MythosConstellation.layout(genealogia) e .svg(genealogia, opções). */
(function () {
  "use strict";

  const W = 1100, TOP = 56, ROW = 170, MARGIN = 70;

  // "Oraniã, fundador de Oyó" → "Oraniã"; "Vishnu — avatares" → "Vishnu"; "Olokun (em algumas…)" → "Olokun"
  const keyOf = (s) => String(s).split(/\s*(?:,|\(|—)\s*/)[0].trim();
  // linhas que descrevem emanação/variante (não parentesco estrito) ficam tracejadas
  const isLoose = (s) => /—|algumas|tradiç/i.test(s);

  function layout(genealogy) {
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

    // ordem dentro de cada geração: perto dos pais (baricentro); parceiros lado a lado
    const gens = [];
    nodes.forEach((n) => { (gens[n.gen] = gens[n.gen] || []).push(n); });
    const pos = new Map();
    gens.forEach((row, g) => {
      if (!row) return;
      row.forEach((n) => {
        const ref = [...n.parents].map((p) => pos.get(p)).filter((v) => v !== undefined);
        n.bary = ref.length ? ref.reduce((a, b) => a + b, 0) / ref.length : g === 0 ? n.first / 1000 : null;
      });
      // primeiro quem tem pais (ou a geração inicial); depois cada parceiro sem pais entra logo ao lado do seu par
      const anchored = row.filter((n) => n.bary !== null).sort((a, b) => a.bary - b.bary || a.first - b.first);
      // entre irmãos (mesmos pais), quem é casal fica junto: o mais "casado" puxa os parceiros para o lado
      for (let i = 0; i < anchored.length; i++) {
        const n = anchored[i];
        let at = i + 1;
        [...n.partners].forEach((pl) => {
          const j = anchored.findIndex((m, idx) => idx > i && m.label === pl && m.bary === n.bary);
          if (j > at) { const [m] = anchored.splice(j, 1); anchored.splice(at, 0, m); }
          if (j >= at) at++;
        });
      }
      row.filter((n) => n.bary === null).sort((a, b) => a.first - b.first).forEach((n) => {
        const mateIdx = anchored.findIndex((m) => n.partners.has(m.label));
        if (mateIdx === -1) anchored.push(n);
        else {
          // depois do par, dos parceiros que são irmãos dele e de outros parceiros já inseridos
          const mate = anchored[mateIdx];
          let at = mateIdx + 1;
          while (at < anchored.length && (anchored[at].bary === null || mate.partners.has(anchored[at].label))) at++;
          anchored.splice(at, 0, n);
        }
      });
      row.length = 0;
      anchored.forEach((n) => row.push(n));
      const levels = row.length > 10 ? 3 : row.length > 6 ? 2 : 1;
      const step = (W - 2 * MARGIN) / row.length;
      row.forEach((n, i) => {
        n.x = MARGIN + step * (i + 0.5);
        n.y = TOP + g * ROW + (i % levels) * 34;
        pos.set(n.label, i / Math.max(1, row.length - 1));
      });
    });

    const f = (v) => v.toFixed(1);
    const edges = [];
    const couples = new Set();
    rels.forEach((r) => {
      const ps = r.parents.map((p) => nodes.get(p));
      let ox, oy;
      if (ps.length === 2) {
        const key = r.parents.slice().sort().join("|");
        if (!couples.has(key)) {
          couples.add(key);
          edges.push({ kind: "couple", d: `M${f(ps[0].x)} ${f(ps[0].y)}L${f(ps[1].x)} ${f(ps[1].y)}` });
        }
        ox = (ps[0].x + ps[1].x) / 2; oy = (ps[0].y + ps[1].y) / 2;
      } else { ox = ps[0].x; oy = ps[0].y; }
      r.kids.forEach((k) => {
        const c = nodes.get(k);
        edges.push({ kind: r.loose ? "loose" : "line", d: `M${f(ox)} ${f(oy)}L${f(c.x)} ${f(c.y)}` });
      });
    });

    const list = [...nodes.values()];
    const height = TOP + Math.max(...list.map((n) => n.y)) + 70 - TOP + 20;
    return { width: W, height, nodes: list, edges };
  }

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function svg(genealogy, opts) {
    opts = opts || {};
    // "Quetzalcóatl / Kukulkán" destaca "Quetzalcóatl"; "Izanagi e Izanami" destaca as duas estrelas
    const main = new Set();
    (opts.highlight || []).forEach((name) => {
      const k = keyOf(name);
      main.add(k);
      k.split(" / ").forEach((p) => main.add(p.trim()));
      k.split(" e ").forEach((p) => main.add(p.trim()));
    });
    const g = layout(genealogy);
    const f = (v) => v.toFixed(1);
    const star = (x, y, r) => `M${f(x)} ${f(y - r)}L${f(x + r * 0.28)} ${f(y - r * 0.28)}L${f(x + r)} ${f(y)}L${f(x + r * 0.28)} ${f(y + r * 0.28)}L${f(x)} ${f(y + r)}L${f(x - r * 0.28)} ${f(y + r * 0.28)}L${f(x - r)} ${f(y)}L${f(x - r * 0.28)} ${f(y - r * 0.28)}Z`;
    const edges = g.edges.map((e) => `<path d="${e.d}" class="cs-${e.kind}"/>`).join("");
    const stars = g.nodes.map((n) => {
      const isMain = main.has(n.label);
      return `<g class="cs-star${isMain ? " is-main" : ""}"><title>${esc(n.title)}</title>
        ${isMain ? `<circle cx="${f(n.x)}" cy="${f(n.y)}" r="13" class="cs-halo"/>` : ""}
        <path d="${star(n.x, n.y, isMain ? 10 : 6)}" class="cs-shape"/>
        <text x="${f(n.x)}" y="${f(n.y + (isMain ? 32 : 24))}" text-anchor="middle">${esc(n.label)}</text></g>`;
    }).join("");
    return `<svg class="cs-chart" viewBox="0 0 ${g.width} ${Math.ceil(g.height)}" style="--myth-color:${opts.color || "#C9A86A"}" role="img" aria-label="Genealogia em forma de constelação">${edges}${stars}</svg>`;
  }

  window.MythosConstellation = { layout, svg, keyOf };
})();
