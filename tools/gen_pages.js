#!/usr/bin/env node
/* Gera uma página com endereço próprio para cada história e divindade (historia/…, divindade/…) e o sitemap.xml.
   Aplicativos e buscadores ignoram o que vem depois de "#"; nestas páginas eles encontram título, frase, imagem
   e texto. Para o leitor, app.js assume e o site funciona como sempre.
   Uso: node tools/gen_pages.js   (rode depois de mudar textos ou o index.html; tests/validate-data.js confere) */
"use strict";
const fs = require("fs"), path = require("path");
const { root, load } = require("./site.js");

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rich = (s) => esc(s).replace(/\*([^*]+)\*/g, "<cite>$1</cite>");
const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function build() {
  const { html, D, slugify } = load();
  const BASE = html.match(/<link rel="canonical" href="([^"]+)">/)[1];
  const files = new Map();

  // Troca exatamente um trecho do index.html; se ele mudou de forma, melhor falhar do que gerar página errada.
  const swap = (s, re, to) => {
    if ((s.match(new RegExp(re.source, "g")) || []).length !== 1) throw new Error(`gen_pages: esperava um só ${re}`);
    return s.replace(re, () => to);
  };
  const meta = (s, attr, key, value) => swap(s, new RegExp(`<meta ${attr}="${key}" content="[^"]*">`), `<meta ${attr}="${key}" content="${esc(value)}">`);

  function page(p) {
    const url = `${BASE}${p.dir}/`;
    let s = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(p.title)} — MYTHOS</title>`);
    s = meta(s, "name", "description", p.description);
    s = swap(s, /<link rel="canonical" href="[^"]+">/, `<link rel="canonical" href="${url}">`);
    for (const [k, v] of [["type", "article"], ["url", url], ["title", p.title], ["description", p.description],
      ["image", `${BASE}${p.image}`], ["image:alt", p.imageAlt]]) s = meta(s, "property", `og:${k}`, v);
    s = swap(s, /<html lang="pt-BR">/, `<html lang="pt-BR" data-rota="${p.route}">`);
    s = swap(s, /<main id="app-main"><\/main>/, `<main id="app-main">${p.body}</main>`);
    s = s.replace(/(src|href)="assets\//g, '$1="../../../assets/').replace(/href="#\//g, 'href="../../../#/');
    files.set(`${p.dir}/index.html`, s);
  }

  const artwork = (myth, story) => {
    const a = (D.artworks[myth] || {})[story];
    return a ? `<figure class="obra"><img src="assets/img/obras/${myth}/${story}.jpg" width="${a.w}" height="${a.h}" alt="${esc(a.alt)}"><figcaption><cite>${esc(a.title)}</cite> <span>${esc(a.artist)}, ${esc(a.year)}. ${esc(a.place)}</span><p>${esc(a.note)}</p></figcaption></figure>` : "";
  };
  const article = (m, title, hook, paragraphs, extra) => `
    <article class="leitura-pagina" style="--myth-color:${m.color}">
      <header class="lp-head"><p class="lp-crumb">${esc(m.name)}</p><h1>${esc(title)}</h1><p class="lp-hook">${esc(hook)}</p></header>
      <div class="lp-text story-text">${paragraphs.map((p) => `<p>${rich(p)}</p>`).join("")}${extra}</div>
    </article>`;
  const sources = (list) => `<section class="lp-sources"><h2>Fontes</h2><ul>${list.map((t) => `<li>${rich(t)}</li>`).join("")}</ul></section>`;

  for (const slug of D.order) {
    const m = D.mythologies[slug];
    for (const s of m.stories) {
      const e = D.sources[slug][s.slug];
      page({
        dir: `historia/${slug}/${s.slug}`, route: `#/mitologia/${slug}/${s.slug}`,
        title: `${s.title} · Mitologia ${m.name}`, description: s.hook,
        image: `assets/img/cartoes/${slug}.jpg`, imageAlt: `Emblema da mitologia ${m.name}: ${D.pantheon[slug].emblemNote}`,
        body: article(m, s.title, s.hook, s.body, artwork(slug, s.slug) + sources(e.from || e)),
      });
    }
    for (const d of D.pantheon[slug].deities) {
      const id = slugify(d.name), p = D.deities[slug][id];
      page({
        dir: `divindade/${slug}/${id}`, route: `#/mitologia/${slug}/divindade/${id}`,
        title: `${d.name} · Mitologia ${m.name}`, description: `${capital(d.role)}. Quem é, como se cultua, família e histórias.`,
        image: `assets/img/cartoes/${slug}-${id}.jpg`, imageAlt: `Símbolo de ${d.name}: ${d.symbol}`,
        body: article(m, d.name, d.role, [...p.body, p.cult], sources(p.from)),
      });
    }
  }
  const urls = [BASE, ...[...files.keys()].map((f) => BASE + f.replace(/index\.html$/, ""))];
  files.set("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);
  return files;
}

// Arquivos gerados que já existem no disco (para achar os que sobraram de textos removidos).
const onDisk = () => ["historia", "divindade"].flatMap((d) => {
  const dir = path.join(root, d);
  return fs.existsSync(dir) ? fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile())
    .map((f) => path.relative(root, path.join(f.parentPath, f.name)).replace(/\\/g, "/")) : [];
});

if (require.main === module) {
  const files = build();
  onDisk().filter((f) => f.endsWith("/index.html") && !files.has(f)).forEach((f) => fs.rmSync(path.join(root, f)));
  files.forEach((content, f) => {
    fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true });
    fs.writeFileSync(path.join(root, f), content);
  });
  console.log(`${files.size - 1} páginas e sitemap.xml`);
}
module.exports = { build, onDisk };
