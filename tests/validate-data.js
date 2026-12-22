#!/usr/bin/env node
/* Valida o conteúdo do MYTHOS: carrega os scripts de dados na ordem do index.html
   e confere o esquema de cada mitologia e do glossário.
   Uso: node tests/validate-data.js */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const { scripts } = require("../tools/site.js");
const srcs = scripts.filter((s) => /js\/(data.*|icons)\.js$/.test(s));

const errors = [];
const err = (scope, msg) => errors.push(`[${scope}] ${msg}`);

if (srcs[0] !== "assets/js/data.js") err("tools/site.js", "assets/js/data.js deve ser o primeiro script de dados");

const shareImage = (html.match(/property="og:image" content="https:\/\/[^"]*?\/(assets\/[^"]+)"/) || [])[1];
if (!shareImage || !fs.existsSync(path.join(root, shareImage))) err("index.html", "og:image ausente ou aponta para arquivo inexistente");

const ctx = vm.createContext({ window: {} });
for (const src of srcs) {
  try {
    vm.runInContext(fs.readFileSync(path.join(root, src), "utf8"), ctx, { filename: src });
  } catch (e) {
    err(src, `falha ao executar: ${e.message}`);
  }
}

const D = ctx.window.MYTHOS_DATA;
if (!D) {
  err("data", "window.MYTHOS_DATA não definido");
} else {
  const LEGACY = new Set(["greek", "mesopotamian", "norse"]);
  const REQUIRED = ["code", "name", "region", "era", "color", "lat", "lon", "tagline", "creationTheme", "afterlife", "summary"];
  const nonEmpty = (v) => typeof v === "number" || (typeof v === "string" && v.trim() !== "");

  for (const slug of D.order) {
    const m = D.mythologies[slug];
    if (!m) { err(slug, "está em order mas não existe em mythologies"); continue; }
    for (const f of REQUIRED) if (!nonEmpty(m[f])) err(slug, `campo obrigatório ausente: ${f}`);
    if (!m.supreme || !nonEmpty(m.supreme.name) || !nonEmpty(m.supreme.note)) err(slug, "supreme.name/note ausente");
    if (!m.complete && (!Array.isArray(m.deities) || m.deities.length < 3)) err(slug, "deities precisa de ao menos 3 entradas");
    if (!m.complete) continue;

    const legacy = LEGACY.has(slug);
    const g = m.genealogy || [];
    if (legacy ? g.length < 1 : g.length < 6 || g.length > 10) err(slug, `genealogy com ${g.length} linhas (esperado 6–10)`);
    g.forEach((row, i) => {
      if (!nonEmpty(row.parents) || !Array.isArray(row.children) || !row.children.length) err(slug, `genealogy[${i}] inválida`);
    });

    const st = m.stories || [];
    if (legacy ? st.length < 1 : st.length < 12 || st.length > 15) err(slug, `${st.length} histórias (esperado 12–15)`);
    const seen = new Set();
    st.forEach((s, i) => {
      const id = s.slug || `#${i}`;
      if (!/^[a-z0-9-]+$/.test(s.slug || "")) err(slug, `slug inválido: ${id}`);
      if (seen.has(s.slug)) err(slug, `slug duplicado: ${s.slug}`);
      seen.add(s.slug);
      if (!nonEmpty(s.title) || !nonEmpty(s.hook)) err(slug, `${id}: title/hook ausente`);
      if (!Array.isArray(s.tags) || !s.tags.length) err(slug, `${id}: sem tags`);
      if (!Array.isArray(s.body) || s.body.length < 3 || s.body.length > 8 || !s.body.every(nonEmpty)) err(slug, `${id}: body deve ter de 3 a 8 parágrafos`);
    });
  }
  for (const key of Object.keys(D.mythologies)) if (!D.order.includes(key)) err(key, "existe em mythologies mas não está em order");

  const NOW = new Date().getFullYear();
  const TL = D.timeline || {};
  for (const slug of D.order) {
    const t = TL[slug];
    const scope = `timeline:${slug}`;
    if (!t) { err(scope, "linha do tempo ausente"); continue; }
    const s = t.span || {};
    if (typeof s.from !== "number" || typeof s.to !== "number" || s.from >= s.to) err(scope, "span.from/to inválidos");
    if (s.from < -3500 || s.to > NOW) err(scope, `span fora de -3500..${NOW}`);
    if (!nonEmpty(s.fromLabel) || !nonEmpty(s.toLabel)) err(scope, "span.fromLabel/toLabel ausente");
    const ev = t.events || [];
    if (ev.length < 4 || ev.length > 9) err(scope, `${ev.length} marcos (esperado 4–9)`);
    const stories = new Set(((D.mythologies[slug] || {}).stories || []).map((x) => x.slug));
    ev.forEach((e, i) => {
      if (typeof e.year !== "number" || e.year < -3500 || e.year > NOW) err(scope, `evento ${i}: year inválido`);
      if (!nonEmpty(e.when) || !nonEmpty(e.text)) err(scope, `evento ${i}: when/text ausente`);
      if (e.story && !stories.has(e.story)) err(scope, `evento ${i}: história inexistente "${e.story}"`);
      if (i > 0 && e.year < ev[i - 1].year) err(scope, `evento ${i}: fora de ordem cronológica`);
    });
  }
  for (const key of Object.keys(TL)) if (!D.order.includes(key)) err(`timeline:${key}`, "não está em order");

  const AR = D.archetypes;
  if (!Array.isArray(AR) || AR.length < 8) err("archetypes", "esperado ao menos 8 arquétipos");
  const arSlugs = new Set();
  (AR || []).forEach((a, i) => {
    const scope = `archetype:${a.slug || i}`;
    if (!/^[a-z0-9-]+$/.test(a.slug || "")) err(scope, "slug inválido");
    if (arSlugs.has(a.slug)) err(scope, "slug duplicado");
    arSlugs.add(a.slug);
    for (const f of ["name", "summary", "contrast"]) if (!nonEmpty(a[f])) err(scope, `campo ausente: ${f}`);
    const refs = a.refs || [];
    const myths = new Set(refs.map((r) => r.myth));
    if (myths.size < 2) err(scope, "precisa de ao menos 2 tradições");
    const seenRef = new Set();
    refs.forEach((r) => {
      const m = D.mythologies[r.myth];
      if (!m) { err(scope, `mitologia inexistente: ${r.myth}`); return; }
      if (!(m.stories || []).some((s) => s.slug === r.story)) err(scope, `história inexistente: ${r.myth}/${r.story}`);
      if (!nonEmpty(r.note)) err(scope, `nota ausente: ${r.myth}/${r.story}`);
      const k = `${r.myth}/${r.story}`;
      if (seenRef.has(k)) err(scope, `história repetida: ${k}`);
      seenRef.add(k);
    });
  });

  const ICONS = ctx.window.MYTHOS_ICONS || {};
  const PT = D.pantheon || {};
  for (const slug of D.order) {
    const p = PT[slug];
    const scope = `pantheon:${slug}`;
    if (!p) { err(scope, "panteão ilustrado ausente"); continue; }
    if (!ICONS[p.emblem]) err(scope, `emblema inexistente: ${p.emblem}`);
    if (!nonEmpty(p.emblemNote)) err(scope, "emblemNote ausente");
    const ds = p.deities || [];
    if (ds.length < 4 || ds.length > 6) err(scope, `${ds.length} divindades (esperado 4–6)`);
    ds.forEach((d) => {
      for (const f of ["name", "role", "symbol"]) if (!nonEmpty(d[f])) err(scope, `${d.name || "?"}: ${f} ausente`);
      if (!ICONS[d.icon]) err(scope, `${d.name}: ícone inexistente "${d.icon}"`);
    });
  }

  const SRC = D.sources || {};
  for (const slug of D.order) {
    const src = SRC[slug] || {};
    const stories = new Set(((D.mythologies[slug] || {}).stories || []).map((s) => s.slug));
    stories.forEach((id) => {
      const e = src[id];
      const from = e && (e.from || e);
      if (!Array.isArray(from) || !from.length || !from.every(nonEmpty)) { err(`sources:${slug}`, `${id}: sem fontes`); return; }
      [...from, e.note || ""].forEach((t) => { if ((t.match(/\*/g) || []).length % 2) err(`sources:${slug}`, `${id}: asterisco sem par em "${t}"`); });
    });
    Object.keys(src).forEach((id) => { if (!stories.has(id)) err(`sources:${slug}`, `história inexistente: ${id}`); });
  }

  const DP = D.deities || {};
  const slugOf = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const paired = (t) => (String(t).match(/\*/g) || []).length % 2 === 0;
  const allDeities = new Set();
  for (const slug of D.order) {
    const pages = DP[slug] || {};
    const stories = new Set(((D.mythologies[slug] || {}).stories || []).map((s) => s.slug));
    const ids = ((PT[slug] || {}).deities || []).map((d) => slugOf(d.name));
    ids.forEach((id) => {
      allDeities.add(`${slug}/${id}`);
      const p = pages[id], scope = `deities:${slug}/${id}`;
      if (!p) { err(scope, "sem página"); return; }
      if (!nonEmpty(p.names) || !nonEmpty(p.cult)) err(scope, "names/cult ausente");
      if (!Array.isArray(p.body) || p.body.length !== 2 || !p.body.every(nonEmpty)) err(scope, "body deve ter 2 parágrafos");
      if (!Array.isArray(p.from) || !p.from.length || !p.from.every(nonEmpty)) err(scope, "sem fontes");
      [p.names, p.cult, ...(p.body || []), ...(p.from || [])].forEach((t) => { if (!paired(t)) err(scope, `asterisco sem par em "${t}"`); });
      if (String(p.names).includes("*")) err(scope, "names não aceita itálico");
      (p.stories || [null]).forEach((s) => { if (!stories.has(s)) err(scope, `história inexistente: ${s}`); });
    });
    Object.keys(pages).forEach((id) => { if (!ids.includes(id)) err(`deities:${slug}`, `divindade fora do panteão: ${id}`); });
  }
  const withKin = new Set(), pairs = new Set();
  (D.deityKin || []).forEach(([a, b, note]) => {
    const scope = `deityKin:${a}–${b}`;
    [a, b].forEach((k) => { if (!allDeities.has(k)) err(scope, `divindade inexistente: ${k}`); withKin.add(k); });
    if (a.split("/")[0] === b.split("/")[0]) err(scope, "as duas são da mesma tradição");
    if (!nonEmpty(note) || !paired(note)) err(scope, "nota ausente ou com asterisco sem par");
    const k = [a, b].sort().join("|");
    if (pairs.has(k)) err(scope, "par repetido");
    pairs.add(k);
  });
  allDeities.forEach((k) => { if (!withKin.has(k)) err("deityKin", `${k}: nenhuma figura parecida`); });

  const terms = new Set();
  D.glossary.forEach((t) => {
    if (t.myth !== null && !D.mythologies[t.myth]) err("glossary", `${t.term}: myth inexistente "${t.myth}"`);
    if (!nonEmpty(t.term) || !nonEmpty(t.def)) err("glossary", `termo incompleto: ${t.term}`);
    const k = String(t.term).toLowerCase();
    if (terms.has(k)) err("glossary", `termo duplicado: ${t.term}`);
    terms.add(k);
  });
}

// Obras de arte: história existente, legenda completa, arquivo no lugar e com o tamanho declarado.
const jpegSize = (b) => {
  for (let i = 2; i < b.length;) {
    if (b[i] !== 0xff) return null;
    if (b[i + 1] >= 0xc0 && b[i + 1] <= 0xc2) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
};
const artFiles = new Set();
for (const [slug, works] of Object.entries((D && D.artworks) || {})) {
  for (const [story, a] of Object.entries(works)) {
    const scope = `obra:${slug}/${story}`;
    if (!((D.mythologies[slug] || {}).stories || []).some((s) => s.slug === story)) err(scope, "história inexistente");
    for (const f of ["artist", "title", "year", "place", "alt", "note"]) if (typeof a[f] !== "string" || !a[f].trim()) err(scope, `${f} ausente`);
    if (!/^https:\/\//.test(a.source || "")) err(scope, "source precisa ser um endereço https");
    const file = `${slug}/${story}.jpg`, full = path.join(root, "assets/img/obras", file);
    artFiles.add(file);
    if (!fs.existsSync(full)) { err(scope, "imagem ausente"); continue; }
    const size = jpegSize(fs.readFileSync(full));
    if (!size || size[0] !== a.w || size[1] !== a.h) err(scope, `tamanho declarado ${a.w}x${a.h}, arquivo ${size}`);
  }
}
const artDir = path.join(root, "assets/img/obras");
if (fs.existsSync(artDir)) for (const d of fs.readdirSync(artDir)) for (const f of fs.readdirSync(path.join(artDir, d))) {
  if (!artFiles.has(`${d}/${f}`)) err(`obra:${d}/${f}`, "imagem sem história");
}

// Páginas geradas: precisam estar em dia com os textos e ter imagem.
try {
  const { build, onDisk } = require("../tools/gen_pages.js");
  const files = build();
  let old = 0;
  files.forEach((content, f) => {
    const file = path.join(root, f);
    if (!fs.existsSync(file) || fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n") !== content) old++;
    const img = (content.match(/og:image" content="[^"]*?\/(assets\/[^"]+)"/) || [])[1];
    if (f.endsWith(".html") && !(img && fs.existsSync(path.join(root, img)))) err(f, `imagem do cartão ausente: ${img} (rode node tools/gen_share.js)`);
  });
  old += onDisk().filter((f) => !files.has(f)).length;
  if (old) err("páginas geradas", `${old} fora de dia: rode node tools/gen_pages.js`);
} catch (e) {
  err("páginas geradas", e.message);
}

if (errors.length) {
  errors.forEach((e) => console.error(e));
  console.error(`FALHOU: ${errors.length} erro(s)`);
  process.exit(1);
}
const complete = D.order.filter((s) => D.mythologies[s].complete).length;
console.log(`OK: ${D.order.length} mitologias, ${complete} completas, ${D.glossary.length} termos`);
