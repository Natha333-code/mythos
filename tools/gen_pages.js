#!/usr/bin/env node
/* Gera uma página com endereço próprio para cada história, divindade, mitologia, arquétipo e seção,
   além do conteúdo inicial do index.html, do 404.html, do sitemap.xml e do robots.txt.
   Buscadores e aplicativos encontram nelas título, descrição, imagem, texto e links; para o leitor,
   app.js assume e o site funciona como sempre.
   O endereço do site vem do <link rel="canonical"> do index.html: para mudar de domínio, troque lá e rode de novo.
   Uso: node tools/gen_pages.js   (rode depois de mudar textos ou o index.html; tests/validate-data.js confere) */
"use strict";
const fs = require("fs"), path = require("path");
const crypto = require("crypto");
const { root, read, scripts, load } = require("./site.js");

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rich = (s) => esc(s).replace(/\*([^*]+)\*/g, "<cite>$1</cite>");
const COVER = { image: "assets/img/compartilhar.jpg", imageAlt: "Mitologias do Mundo: uma esfera armilar dourada com a Terra no centro e os emblemas das tradições no anel." };

// ?v= muda com o conteúdo: depois de uma publicação ninguém mistura página nova com código antigo guardado.
const versao = (s) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 10);

function build() {
  const { html: molde, D, slugify, Pages, Deities, Names, icon } = load();
  const BASE = molde.match(/<link rel="canonical" href="([^"]+)">/)[1];
  const files = new Map(), urls = [];
  const codigo = `/* Gerado por tools/gen_pages.js a partir dos arquivos desta pasta: edite lá, não aqui. */\n${scripts.map((f) => `/* ${f} */\n${read(f)}`).join("\n;\n")}`;
  files.set("assets/js/mythos.js", codigo);
  const html = molde.replace(/(assets\/js\/mythos\.js)\?v=\w*/, `$1?v=${versao(codigo)}`).replace(/(assets\/css\/style\.css)\?v=\w*/, `$1?v=${versao(read("assets/css/style.css"))}`);

  // Troca exatamente um trecho do index.html; se ele mudou de forma, melhor falhar do que gerar página errada.
  const swap = (s, re, to) => {
    if ((s.match(new RegExp(re.source, "g")) || []).length !== 1) throw new Error(`gen_pages: esperava um só ${re}`);
    return s.replace(re, () => to);
  };
  const setMeta = (s, attr, key, value) => swap(s, new RegExp(`<meta ${attr}="${key}" content="[^"]*">`), `<meta ${attr}="${key}" content="${esc(value)}">`);
  const MAIN = /<main id="app-main">[\s\S]*?<\/main>/;
  const JSONLD = /<script type="application\/ld\+json">[\s\S]*?<\/script>/;
  const abs = (route) => BASE + Pages.toPath(route);

  // Preenche o molde. base: caminho até a pasta do site ("" no index.html).
  function fill(p, base) {
    let s = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(p.tab)}</title>`);
    s = setMeta(s, "name", "description", p.description);
    s = swap(s, /<link rel="canonical" href="[^"]+">/, `<link rel="canonical" href="${p.url}">`);
    for (const [k, v] of [["type", p.type || "website"], ["url", p.url], ["title", p.title], ["description", p.card || p.description],
      ["image", `${BASE}${p.image}`], ["image:alt", p.imageAlt]]) s = setMeta(s, "property", `og:${k}`, v);
    s = swap(s, MAIN, `<main id="app-main"></main>`);
    if (base) s = s.replace(/(src|href)="assets\//g, `$1="${base}assets/`).replace(/href="\.\/"/g, `href="${base}"`).replace(/href="([a-z-]+\/)"/g, `href="${base}$1"`);
    const body = Names.keep(Pages.links(p.body, base)).replace(/src="assets\//g, `src="${base}assets/`);
    s = swap(s, MAIN, `<main id="app-main">${body}</main>`);
    const data = p.data ? JSON.stringify({ "@context": "https://schema.org", "@graph": p.data }).replace(/</g, "\\u003c") : "{}";
    return swap(s, JSONLD, `<script type="application/ld+json">${data}</script>`);
  }

  const site = { "@type": "WebSite", "@id": `${BASE}#site`, name: Pages.SITE, alternateName: "Atlas dos Mitos", url: BASE, inLanguage: "pt-BR" };
  const org = { "@type": "Organization", name: Pages.SITE, url: BASE };
  const crumbs = (trail) => ({ "@type": "BreadcrumbList", itemListElement: [["Atlas", "#/"], ...trail].map(([name, route], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(route) })) });

  // route: a rota; trail: caminho até ela, para as migalhas; schema: o que esta página é.
  function page(route, { trail, schema, ...p }) {
    const m = Pages.meta(D, route.slice(2).split("/"));
    const dir = Pages.toPath(route), url = BASE + dir;
    urls.push(url);
    files.set(`${dir}index.html`, fill({
      ...COVER, ...m, url, ...p,
      data: [{ "@type": "WebPage", name: m.title, description: m.description, url, inLanguage: "pt-BR", isPartOf: { "@id": `${BASE}#site` }, ...schema }, crumbs(trail)],
    }, "../".repeat(dir.split("/").length - 1)));
  }

  const a = (route, text) => `<a href="${route}">${esc(text)}</a>`;
  const storyRoute = (myth, s) => `#/mitologia/${myth}/${s.slug}`;
  const story = (myth, slug) => D.mythologies[myth].stories.find((s) => s.slug === slug);
  const section = (title, body) => `<section class="dv-section"><h2>${esc(title)}</h2>${body}</section>`;
  const list = (items) => `<ul class="dv-stories">${items.map(([link, note]) => `<li>${link}<span>${rich(note)}</span></li>`).join("")}</ul>`;
  const sources = (l) => `<section class="lp-sources"><h2>Fontes</h2><ul>${l.map((t) => `<li>${rich(t)}</li>`).join("")}</ul></section>`;
  const head = (title, text) => `<div class="page-head"><h1>${esc(title)}</h1><p>${esc(text)}</p></div>`;
  const artwork = (myth, slug) => {
    const o = (D.artworks[myth] || {})[slug];
    return o ? `<figure class="obra"><img src="assets/img/obras/${myth}/${slug}.jpg" width="${o.w}" height="${o.h}" alt="${esc(o.alt)}"><figcaption><cite>${esc(o.title)}</cite> <span>${esc(o.artist)}, ${esc(o.year)}. ${esc(o.place)}</span><p>${esc(o.note)}</p></figcaption></figure>` : "";
  };
  // myth: slug da tradição, ou null nas páginas que não são de uma só
  const article = (myth, title, hook, text) => {
    const m = myth && D.mythologies[myth];
    return `
    <article class="leitura-pagina"${m ? ` style="--myth-color:${m.color}"` : ""}>
      <header class="lp-head"><nav class="lp-crumb" aria-label="Você está em">${a("#/", "Atlas")} / ${m ? a(`#/mitologia/${myth}`, m.name) : a("#/arquetipos", "Arquétipos")}</nav><h1>${esc(title)}</h1><p class="lp-hook">${esc(hook)}</p></header>
      <div class="lp-text story-text">${text}</div>
    </article>`;
  };
  const paragraphs = (l) => l.map((p) => `<p>${rich(p)}</p>`).join("");
  const around = (items, i, link) => [items[i - 1] && `Anterior: ${link(items[i - 1])}`, items[i + 1] && `Próxima: ${link(items[i + 1])}`].filter(Boolean).map((t) => `<p>${t}</p>`).join("");

  for (const slug of D.order) {
    const m = D.mythologies[slug], pt = D.pantheon[slug];
    const here = [`Mitologia ${m.name}`, `#/mitologia/${slug}`];
    const emblem = { image: `assets/img/cartoes/${slug}.jpg`, imageAlt: `Emblema da mitologia ${m.name}: ${pt.emblemNote}` };
    const deityLink = (d) => a(Deities.url(slug, d), d.name);
    const storyLink = (s) => a(storyRoute(slug, s), s.title);

    page(`#/mitologia/${slug}`, {
      ...emblem, card: m.tagline, trail: [here], schema: { "@type": "CollectionPage", about: `Mitologia ${m.name}` },
      body: `
      <div class="breadcrumb">${a("#/", "Atlas")} / ${esc(m.name)}</div>
      <div class="detail-header" style="--myth-color:${m.color}">
        <h1>Mitologia ${esc(m.name).replace(/\S+-\S+/g, '<span class="junto">$&</span>')}</h1><p class="detail-tagline">${esc(m.tagline)}</p><p class="detail-summary">${esc(m.summary)}</p>
        ${section("Divindades principais", list(pt.deities.map((d) => [deityLink(d), d.role])))}
        ${section("Histórias marcantes", list(m.stories.map((s) => [storyLink(s), s.hook])))}
      </div>`,
    });

    m.stories.forEach((s, i) => {
      const e = D.sources[slug][s.slug];
      const present = Deities.inStory(D, slug, s.slug);
      const themes = D.archetypes.filter((x) => x.refs.some((r) => r.myth === slug && r.story === s.slug));
      page(storyRoute(slug, s), {
        ...emblem, type: "article", card: s.hook, trail: [here, [s.title, storyRoute(slug, s)]],
        schema: { "@type": "Article", headline: s.title, image: `${BASE}${D.artworks[slug] && D.artworks[slug][s.slug] ? `assets/img/obras/${slug}/${s.slug}.jpg` : emblem.image}`, author: org, publisher: org },
        body: article(slug, s.title, s.hook, paragraphs(s.body) + artwork(slug, s.slug)
          + (present.length ? section("Nesta história", `<p>${present.map(deityLink).join(", ")}</p>`) : "")
          + (themes.length ? section("Parentes em outras tradições", themes.map((x) => `<p>${a(`#/arquetipos/${x.slug}`, x.name)}: ${x.refs.filter((r) => !(r.myth === slug && r.story === s.slug)).map((r) => a(`#/mitologia/${r.myth}/${r.story}`, story(r.myth, r.story).title)).join(", ")}</p>`).join("")) : "")
          + sources(e.from || e) + around(m.stories, i, storyLink)),
      });
    });

    pt.deities.forEach((d, i) => {
      const id = slugify(d.name), p = D.deities[slug][id], route = Deities.url(slug, d);
      const image = `assets/img/cartoes/${slug}-${id}.jpg`;
      page(route, {
        type: "article", image, imageAlt: `Símbolo de ${d.name}: ${d.symbol}`, trail: [here, [d.name, route]],
        card: `${d.role.charAt(0).toUpperCase() + d.role.slice(1)}. Quem é, como se cultua, família e histórias.`,
        schema: { "@type": "Article", headline: `${d.name}, ${d.role}`, image: BASE + image, about: { "@type": "Thing", name: d.name }, author: org, publisher: org },
        body: article(slug, d.name, d.role, paragraphs(p.body) + section("Culto e memória", paragraphs([p.cult]))
          + (p.stories.length ? section("Histórias em que aparece", list(p.stories.map((x) => story(slug, x)).map((s) => [storyLink(s), s.hook]))) : "")
          + section("Parecidos em outras tradições", list(Deities.kin(D, slug, id).map((k) => [a(Deities.url(k.myth, k.deity), k.deity.name), k.note])))
          + sources(p.from) + around(pt.deities, i, deityLink)),
      });
    });
  }

  // ---- arquétipos
  const themes = ["Arquétipos", "#/arquetipos"];
  page("#/arquetipos", {
    trail: [themes], schema: { "@type": "CollectionPage" },
    body: head("Arquétipos", "Povos que nunca se encontraram contaram histórias com a mesma estrutura. Escolha um tema para ver quais tradições o contam e comparar as versões.")
      + `<div class="page-head">${list(D.archetypes.map((x) => [a(`#/arquetipos/${x.slug}`, x.name), x.summary]))}</div>`,
  });
  for (const x of D.archetypes) {
    page(`#/arquetipos/${x.slug}`, {
      card: x.summary, trail: [themes, [x.name, `#/arquetipos/${x.slug}`]], schema: { "@type": "CollectionPage" },
      body: article(null, x.name, x.summary, `<p>${esc(x.contrast)}</p>`
        + D.order.filter((s) => x.refs.some((r) => r.myth === s)).map((s) => section(D.mythologies[s].name,
          list(x.refs.filter((r) => r.myth === s).map((r) => [a(`#/mitologia/${s}/${r.story}`, story(s, r.story).title), r.note])))).join("")),
    });
  }

  // ---- outras seções
  const eachMyth = (fn) => `<div class="page-head">${D.order.map((s) => `<section class="dv-section"><h2>${a(`#/mitologia/${s}`, `Mitologia ${D.mythologies[s].name}`)}</h2>${fn(D.mythologies[s], s)}</section>`).join("")}</div>`;
  page("#/linha-do-tempo", {
    trail: [["Linha do tempo", "#/linha-do-tempo"]],
    body: head("Linha do tempo", "Cada tradição, do período em que foi praticada até o seu fim ou até hoje, com os marcos e as fontes escritas.")
      + eachMyth((m, s) => { const t = D.timeline[s]; return `<p>${esc(t.span.fromLabel)} → ${esc(t.span.toLabel)}</p><ul>${t.events.map((e) => `<li><b>${esc(e.when)}</b>: ${esc(e.text)}</li>`).join("")}</ul>`; }),
  });
  page("#/comparar", {
    trail: [["Comparar", "#/comparar"]],
    body: head("Comparar", "Duas tradições lado a lado, como as páginas de um livro aberto.")
      + eachMyth((m) => `<p><b>Divindade suprema:</b> ${esc(m.supreme.name)}. ${esc(m.supreme.note)}</p><p><b>Criação do mundo:</b> ${esc(m.creationTheme)}</p><p><b>Depois da morte:</b> ${esc(m.afterlife)}</p>`),
  });
  const terms = [...D.glossary].sort((x, y) => x.term.localeCompare(y.term, "pt"));
  page("#/glossario", {
    trail: [["Glossário", "#/glossario"]],
    schema: { "@type": "DefinedTermSet", hasDefinedTerm: terms.map((g) => ({ "@type": "DefinedTerm", name: g.term, description: g.def })) },
    body: head("Glossário", "Os termos que aparecem nas histórias, em ordem alfabética.")
      + `<div class="page-head"><dl>${terms.map((g) => `<dt class="glossary-term">${esc(g.term)}</dt><dd class="glossary-def">${esc(g.def)}</dd>`).join("")}</dl></div>`,
  });
  page("#/sobre", { trail: [["Sobre o atlas", "#/sobre"]], schema: { "@type": "AboutPage" }, body: Pages.about(D).replace(" page-enter", "") });

  // ---- página inicial: mesma estrutura de renderHome, sem a história do dia (que depende da data)
  const byAge = [...D.order].sort((x, y) => D.timeline[x].span.from - D.timeline[y].span.from);
  files.set("index.html", fill({
    ...COVER, ...Pages.meta(D, []), url: BASE, card: "Deuses, heróis e histórias de dez tradições, com uma história nova a cada dia.", data: [site],
    body: `
      <section class="prancha">
        <div class="legenda"><h1>Mitologias <span>do Mundo</span></h1><p>Dez tradições, das margens do Nilo às montanhas do México. Gire a esfera e escolha um céu.</p></div>
        <div class="esfera-moldura"></div>
      </section>
      <section class="indice"><h2>As dez tradições</h2><p>Em ordem de antiguidade, das cidades da Suméria às tradições que florescem até hoje.</p>
        <ul class="catalogo">${byAge.map((s) => { const m = D.mythologies[s]; return `<li><a href="#/mitologia/${s}">${icon(D.pantheon[s].emblem)}<span><strong>${esc(m.name)}</strong><span class="regiao">${esc(m.region)} — ${esc(m.era)}</span></span><span class="conta">${m.stories.length} histórias</span></a></li>`; }).join("")}</ul>
      </section>`,
  }, ""));

  // O GitHub Pages mostra 404.html em qualquer endereço inexistente: por isso os caminhos são completos.
  files.set("404.html", fill({
    ...COVER, title: "Página não encontrada", tab: `Página não encontrada — ${Pages.SITE}`, description: "Este endereço não existe no atlas.", url: BASE,
    body: `<div class="page-head"><h1>Página não encontrada</h1><p>${a("#/", "Voltar ao atlas")}</p></div>`,
  }, BASE).replace(/<link rel="canonical"/, '<meta name="robots" content="noindex">\n<link rel="canonical"'));

  files.set("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[BASE, ...urls].map((u) => `<url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);
  files.set("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${BASE}sitemap.xml\n`);
  return files;
}

// Arquivos gerados que já existem no disco (para achar os que sobraram de textos removidos).
const onDisk = () => ["historia", "divindade", "mitologia", "arquetipos"].flatMap((d) => {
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
  console.log(`${files.size} arquivos gerados`);
}
module.exports = { build, onDisk };
