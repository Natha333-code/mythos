/* Busca global do MYTHOS — funções puras, sem DOM (testadas em tests/search.test.js). */
(function () {
  "use strict";

  const GROUPS = ["myth", "deity", "kin", "story", "archetype", "glossary"];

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

  // Outros nomes pelos quais o leitor pode procurar → nome usado no site.
  const ALIASES = {
    hercules: "heracles", jupiter: "zeus", juno: "hera", netuno: "poseidon", minerva: "atena", venus: "afrodite",
    marte: "ares", mercurio: "hermes", diana: "artemis", vulcano: "hefesto", plutao: "hades", baco: "dioniso",
    ceres: "demeter", proserpina: "persefone", saturno: "cronos",
    ishtar: "inanna", shamash: "utu", ea: "enki", tamuz: "dumuzi", tor: "thor", wotan: "odin",
    iansa: "oia", omolu: "obaluae", oxala: "obatala", ogun: "ogum", eshu: "exu", elegbara: "exu", shango: "xango",
    oshun: "oxum", yemanja: "iemanja", yemoja: "iemanja", oshosi: "oxossi",
    // nomes em inglês, para quem lê o site pelo tradutor do navegador
    athena: "atena", apollo: "apolo", aphrodite: "afrodite", hephaestus: "hefesto", dionysus: "dioniso", persephone: "persefone",
    cronus: "cronos", kronos: "cronos", rhea: "reia", helios: "helio", hyperion: "hiperion", prometheus: "prometeu", epimetheus: "epimeteu",
    icarus: "icaro", perseus: "perseu", theseus: "teseu", orpheus: "orfeu", eurydice: "euridice", achilles: "aquiles", oedipus: "edipo",
    narcissus: "narciso", echo: "eco", sisyphus: "sisifo", pygmalion: "pigmaliao",
    nephthys: "neftis", seth: "set", maat: "ma'at", sargon: "sargao", baldr: "baldur", freya: "freyja",
    oya: "oia", obaluaye: "obaluae", oshumare: "oxumare", orisha: "orixa", buddha: "buda",
    // temas e tradições em inglês
    flood: "diluvio", underworld: "submundo", trickster: "trapaceiro", snake: "serpente", sun: "sol", moon: "lua", death: "morte",
    rebirth: "renascimento", creation: "criacao", clay: "barro", wisdom: "sabedoria", chaos: "caos",
    titan: "tita", valkyrie: "valquiria", oracle: "oraculo", nymph: "ninfa", ziggurat: "zigurate", shinto: "xintoismo",
    greek: "greco", norse: "nordica", egyptian: "egipcia", celtic: "celta", japanese: "japonesa", chinese: "chinesa", african: "africana",
    mesopotamian: "mesopotamica", sumerian: "sumeria", aztec: "asteca", mayan: "maia",
  };
  // O que vale como acerto para um termo: ele mesmo (início de palavra) ou o nome equivalente (palavra inteira).
  function variants(term) {
    const names = Object.keys(ALIASES).filter((k) => k === term || (term.length >= 4 && k.startsWith(term)));
    return [{ t: term }, ...[...new Set(names.map((k) => ALIASES[k]))].map((t) => ({ t, whole: true }))];
  }
  const hits = (text, v) => positions(text, v.t).filter((p) => !v.whole || !isWordChar(text[p + v.t.length]));

  // Filtro do glossário: o trecho digitado em qualquer lugar do texto, ou o nome equivalente.
  function matches(text, query) {
    const n = norm(text), q = norm(query).trim();
    return n.includes(q) || variants(q).slice(1).some((v) => hits(n, v).length > 0);
  }

  // "Atum (Rá-Atum)" → "Atum": o mesmo rótulo usado na constelação.
  const starName = (s) => String(s).split(/\s*(?:,|\(|—)\s*/)[0].trim();
  const names = (s) => starName(s).split(/ \/ | e /).map(norm);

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
        const page = ((D.deities || {})[slug] || {})[slugify(d.name)] || { names: "", body: [], cult: "" };
        add("deity", d.name, m.name, `#/mitologia/${slug}/divindade/${slugify(d.name)}`, m.color, [
          { text: d.name, w: 10, title: true }, { text: d.role, w: 4 }, { text: d.symbol, w: 3 }, { text: page.names, w: 4 },
          ...[...page.body, page.cult].map((p) => ({ text: p.replace(/\*/g, ""), w: 1 })),
        ]);
      });
      // quem só aparece na constelação da genealogia (Cronos, Reia…)
      const known = new Set((((D.pantheon || {})[slug] || {}).deities || []).flatMap((d) => names(d.name)));
      const kin = new Map();
      (m.genealogy || []).forEach((row) => {
        const parents = row.parents.split(/\s*&\s*/), children = row.children.flatMap((c) => c.split(/\s*&\s*/));
        const note = (full, text) => {
          const label = starName(full);
          if (names(label).some((n) => known.has(n))) return;
          if (!kin.has(label)) kin.set(label, { full, notes: [] });
          kin.get(label).notes.push(text);
        };
        parents.forEach((p) => note(p, `Origina ${children.map(starName).join(", ")}`));
        children.forEach((c) => note(c, `Descende de ${parents.map(starName).join(" e ")}`));
      });
      kin.forEach(({ full, notes }, label) => add("kin", label, m.name, `#/mitologia/${slug}/estrela/${slugify(label)}`, m.color, [
        { text: label, w: 10, title: true }, { text: full, w: 4, title: true },
        { text: notes.join(". ") + ".", w: 0 }, // só para o trecho exibido
      ]));
      (m.stories || []).forEach((s) => {
        const src = ((D.sources || {})[slug] || {})[s.slug];
        add("story", s.title, m.name, `#/mitologia/${slug}/${s.slug}`, m.color, [
          { text: s.title, w: 10, title: true }, { text: s.hook, w: 4 }, { text: s.tags.join(" · "), w: 3 },
          ...s.body.map((p) => ({ text: p, w: 1 })),
          { text: src ? `Fontes: ${(src.from || src).join("; ").replace(/\*/g, "")}` : "", w: 1 },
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
  function highlight(text, vars) {
    const { src, n, map } = fold(text);
    const ranges = [];
    vars.forEach((v) => hits(n, v).forEach((p) => ranges.push([map[p], map[p + v.t.length - 1] + 1])));
    ranges.sort((a, b) => a[0] - b[0]);
    let out = "", at = 0;
    ranges.forEach(([a, b]) => {
      if (a < at) return;
      out += esc(src.slice(at, a)) + "<mark>" + esc(src.slice(a, b)) + "</mark>";
      at = b;
    });
    return out + esc(src.slice(at));
  }

  function snippet(entry, vars) {
    const RADIUS = 70;
    const body = entry.fields.filter((f) => !f.title);
    const hit = body.find((f) => vars.some((v) => hits(f.n, v).length)) || body[0] || entry.fields[0];
    const { src, map } = fold(hit.text);
    let text = src;
    if (text.length > RADIUS * 2) {
      const first = Math.min(...vars.map((v) => hits(hit.n, v)[0]).filter((p) => p !== undefined), Infinity);
      const center = first === Infinity ? 0 : map[first];
      let start = Math.max(0, center - RADIUS);
      let end = Math.min(text.length, start + RADIUS * 2);
      start = Math.max(0, end - RADIUS * 2);
      if (start > 0) start = text.indexOf(" ", start) + 1 || start;
      if (end < text.length) end = text.lastIndexOf(" ", end) > start ? text.lastIndexOf(" ", end) : end;
      text = (start > 0 ? "… " : "") + text.slice(start, end).trim() + (end < src.length ? " …" : "");
    }
    return highlight(text, vars);
  }

  const words = (s) => norm(s).split(/[^a-z0-9]+/).filter(Boolean);

  function search(index, query, limitPerGroup) {
    const terms = words(query);
    if (!terms.length) return [];
    const byTerm = terms.map(variants);
    const scored = [];
    index.forEach((e) => {
      let score = 0;
      for (const vars of byTerm) {
        let best = 0;
        for (const f of e.fields) if (f.w > best && vars.some((v) => hits(f.n, v).length)) best = f.w;
        if (!best) return; // todas as palavras precisam aparecer
        score += best;
      }
      if (norm(e.title).startsWith(terms[0])) score += 5;
      scored.push({ e, score });
    });
    return GROUPS.map((type) => {
      const found = scored.filter((s) => s.e.type === type)
        .sort((a, b) => b.score - a.score || a.e.title.localeCompare(b.e.title, "pt"));
      return {
        type, total: found.length,
        items: found.slice(0, limitPerGroup).map(({ e }) => ({
          title: e.title, sub: e.sub, url: e.url, color: e.color, snippet: snippet(e, byTerm.flat()),
        })),
      };
    }).filter((g) => g.total > 0);
  }

  // Distância de edição, contando a troca de duas letras vizinhas como um só erro.
  function distance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }

  // Nomes conhecidos (títulos e palavras com maiúscula) → como são escritos no site.
  function vocabulary(index) {
    const vocab = new Map();
    const add = (text, title) => (text.match(/[\p{L}\p{M}]+/gu) || []).forEach((w) => {
      const n = norm(w);
      if (n.length < 4 || (!title && w[0] === w[0].toLowerCase())) return;
      if (!vocab.has(n) || (title && !vocab.get(n).title)) vocab.set(n, { word: w, title });
    });
    index.forEach((e) => e.fields.forEach((f) => add(f.text, !!f.title)));
    return vocab;
  }

  // Sem resultados: propõe a grafia conhecida mais próxima ("zeuz" → "Zeus"), ou null.
  function suggest(index, query) {
    const vocab = vocabulary(index);
    const fixed = words(query).map((t) => {
      if (search(index, t, 1).length) return t;
      if (t.length < 4) return null;
      const max = t.length < 8 ? 1 : 2;
      let best = null;
      vocab.forEach(({ word, title }, n) => {
        if (Math.abs(n.length - t.length) > max) return;
        const d = distance(t, n);
        if (d > max) return;
        const rank = d * 4 + (title ? 0 : 2) + (n[0] === t[0] ? 0 : 1);
        if (!best || rank < best.rank) best = { word, rank };
      });
      if (best) return best.word;
      const alias = Object.keys(ALIASES).find((k) => k.length >= 4 && distance(t, k) <= max);
      return alias || null;
    });
    if (!fixed.length || fixed.includes(null)) return null;
    const s = fixed.join(" ");
    return search(index, s, 1).length ? s : null;
  }

  window.MythosSearch = { matches, buildIndex, search, suggest, ALIASES, norm, slugify };
})();
