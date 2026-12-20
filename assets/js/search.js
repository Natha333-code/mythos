/* Busca global do MYTHOS — funções puras, sem DOM (testadas em tests/search.test.js). */
(function () {
  "use strict";

  const GROUPS = ["myth", "deity", "story", "archetype", "glossary"];

  // Minúsculas, sem acentos, e letras nórdicas/latinas especiais desdobradas (æ→ae, þ→th, ð→d, ø→o…).
  // `fold` devolve também, para cada caractere normalizado, a posição dele no texto original,
  // para que o destaque caia no lugar certo mesmo quando o comprimento muda.
  const SPECIAL = { "æ": "ae", "œ": "oe", "ø": "o", "ð": "d", "þ": "th", "ß": "ss", "ł": "l", "đ": "d", "ı": "i" };
  function fold(s) {
    const src = String(s).normalize("NFC");
    let n = "";
    const map = [];
    for (let i = 0; i < src.length; i++) {
      const lower = src[i].toLowerCase();
      const f = SPECIAL[lower] || lower.normalize("NFD").replace(/[\u0300-\u036f]/g, "") || lower;
      for (const ch of f) { n += ch; map.push(i); }
    }
    map.push(src.length);
    return { src, n, map };
  }
  const norm = (s) => fold(s).n;
  // "Hunahpú e Xbalanqué" → "hunahpu-e-xbalanque" (usado nos links de divindades).
  const slugify = (s) => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const isWordChar = (c) => /[a-z0-9]/.test(c || "");

  // Posições em que `term` aparece como início de palavra em `text` (ambos normalizados).
  function positions(text, term) {
    const out = [];
    let i = text.indexOf(term);
    while (i !== -1) {
      if (!isWordChar(text[i - 1])) out.push(i);
      i = text.indexOf(term, i + 1);
    }
    return out;
  }

  function buildIndex(D) {
    const entries = [];
    const add = (type, title, sub, url, color, fields) =>
      entries.push({ type, title, sub, url, color, fields: fields.filter((f) => f.text).map((f) => ({ ...f, n: norm(f.text) })) });

    D.order.forEach((slug) => {
      const m = D.mythologies[slug];
      add("myth", m.name, m.region, `#/mitologia/${slug}`, m.color, [
        { text: m.name, w: 10, title: true }, { text: m.tagline, w: 4 }, { text: m.region, w: 3 }, { text: m.summary, w: 1 },
      ]);
      ((D.pantheon || {})[slug] || { deities: [] }).deities.forEach((d) => {
        add("deity", d.name, m.name, `#/mitologia/${slug}/divindade/${slugify(d.name)}`, m.color, [
          { text: d.name, w: 10, title: true }, { text: d.role, w: 4 }, { text: d.symbol, w: 3 },
        ]);
      });
      (m.stories || []).forEach((s) => {
        add("story", s.title, m.name, `#/mitologia/${slug}/${s.slug}`, m.color, [
          { text: s.title, w: 10, title: true }, { text: s.hook, w: 4 }, { text: s.tags.join(" · "), w: 3 },
          ...s.body.map((p) => ({ text: p, w: 1 })),
        ]);
      });
    });
    (D.archetypes || []).forEach((a) => {
      const n = new Set(a.refs.map((r) => r.myth)).size;
      add("archetype", a.name, `Arquétipo · ${n} tradições`, `#/arquetipos/${a.slug}`, null, [
        { text: a.name, w: 10, title: true }, { text: a.summary, w: 4 }, { text: a.contrast, w: 1 },
      ]);
    });
    (D.glossary || []).forEach((g) => {
      const m = g.myth && D.mythologies[g.myth];
      add("glossary", g.term, m ? m.name : "Geral", `#/glossario/${encodeURIComponent(g.term)}`, m ? m.color : null, [
        { text: g.term, w: 10, title: true }, { text: g.def, w: 4 },
      ]);
    });
    return entries;
  }

  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Escapa o texto e envolve em <mark> cada ocorrência (início de palavra) dos termos.
  function highlight(text, terms) {
    const { src, n, map } = fold(text);
    const ranges = [];
    terms.forEach((t) => positions(n, t).forEach((p) => ranges.push([map[p], map[p + t.length - 1] + 1])));
    ranges.sort((a, b) => a[0] - b[0]);
    let out = "", at = 0;
    ranges.forEach(([a, b]) => {
      if (a < at) return;
      out += esc(src.slice(at, a)) + "<mark>" + esc(src.slice(a, b)) + "</mark>";
      at = b;
    });
    return out + esc(src.slice(at));
  }

  function snippet(entry, terms) {
    const RADIUS = 70;
    const body = entry.fields.filter((f) => !f.title);
    const hit = body.find((f) => terms.some((t) => positions(f.n, t).length)) || body[0] || entry.fields[0];
    const { src, map } = fold(hit.text);
    let text = src;
    if (text.length > RADIUS * 2) {
      const first = Math.min(...terms.map((t) => positions(hit.n, t)[0]).filter((p) => p !== undefined), Infinity);
      const center = first === Infinity ? 0 : map[first];
      let start = Math.max(0, center - RADIUS);
      let end = Math.min(text.length, start + RADIUS * 2);
      start = Math.max(0, end - RADIUS * 2);
      if (start > 0) start = text.indexOf(" ", start) + 1 || start;
      if (end < text.length) end = text.lastIndexOf(" ", end) > start ? text.lastIndexOf(" ", end) : end;
      text = (start > 0 ? "… " : "") + text.slice(start, end).trim() + (end < src.length ? " …" : "");
    }
    return highlight(text, terms);
  }

  function search(index, query, limitPerGroup) {
    const terms = norm(query).split(/[^a-z0-9]+/).filter((t) => t.length > 0);
    if (!terms.length) return [];
    const scored = [];
    index.forEach((e) => {
      let score = 0;
      for (const t of terms) {
        let best = 0;
        for (const f of e.fields) if (f.w > best && positions(f.n, t).length) best = f.w;
        if (!best) return; // todas as palavras precisam aparecer
        score += best;
      }
      if (norm(e.title).startsWith(terms[0])) score += 5;
      scored.push({ e, score });
    });
    return GROUPS.map((type) => {
      const hits = scored.filter((s) => s.e.type === type)
        .sort((a, b) => b.score - a.score || a.e.title.localeCompare(b.e.title, "pt"));
      return {
        type, total: hits.length,
        items: hits.slice(0, limitPerGroup).map(({ e }) => ({
          title: e.title, sub: e.sub, url: e.url, color: e.color, snippet: snippet(e, terms),
        })),
      };
    }).filter((g) => g.total > 0);
  }

  window.MythosSearch = { buildIndex, search, norm, slugify };
})();
