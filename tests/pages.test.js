/* Endereços, títulos e links das páginas geradas. */
const test = require("node:test");
const assert = require("node:assert/strict");
const { load } = require("../tools/site.js");
const { build } = require("../tools/gen_pages.js");
const { D, Pages } = load();
const files = build();
const pages = [...files].filter(([f]) => f.endsWith("index.html"));
const BASE = files.get("index.html").match(/rel="canonical" href="([^"]+)"/)[1];
const arr = (x) => Array.from(x); // os dados vêm de outro contexto de execução

test("endereço e rota são o inverso um do outro", () => {
  for (const r of ["", "mitologia/greek", "mitologia/greek/sisifo", "mitologia/greek/divindade/zeus", "mitologia/greek/estrela/artemis",
    "arquetipos", "arquetipos/diluvio", "linha-do-tempo", "linha-do-tempo/norse", "comparar", "comparar/greek/norse", "sobre", `glossario/${encodeURIComponent("Valquíria")}`]) {
    const u = new URL(Pages.toPath(`#/${r}`), "https://x.test/");
    assert.equal(arr(Pages.toParts(u.pathname, u.hash)).join("/"), r);
  }
  assert.deepEqual(arr(Pages.toParts("index.html", "")), []);
  assert.equal(Pages.links('<a href="#/">', ""), '<a href="./">');
});

test("todo link interno das páginas geradas leva a uma página que existe", () => {
  const dirs = new Set(pages.map(([f]) => f.replace(/index\.html$/, "")));
  for (const [f, html] of files) {
    if (!f.endsWith(".html")) continue;
    assert.ok(!html.includes('href="#/'), `${f}: rota antiga`);
    for (const [, href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
      const u = new URL(href, BASE + f);
      if (u.href.startsWith(BASE)) assert.ok(dirs.has(u.href.slice(BASE.length).split("#")[0]), `${f} → ${href}`);
    }
  }
});

test("toda página é alcançada a partir da inicial só por links", () => {
  const seen = new Set([""]), queue = [""];
  while (queue.length) {
    const dir = queue.pop();
    for (const [, href] of files.get(`${dir}index.html`).matchAll(/<a [^>]*href="([^"]+)"/g)) {
      const u = new URL(href, BASE + dir).href.split("#")[0];
      if (u.startsWith(BASE) && !seen.has(u.slice(BASE.length))) { seen.add(u.slice(BASE.length)); queue.push(u.slice(BASE.length)); }
    }
  }
  assert.equal(seen.size, pages.length);
});

test("título, descrição e endereço são únicos; um só h1; dados estruturados válidos", () => {
  const seen = { title: new Set(), description: new Set(), canonical: new Set() };
  for (const [f, html] of pages) {
    const got = {
      title: html.match(/<title>([^<]+)/)[1],
      description: html.match(/name="description" content="([^"]+)"/)[1],
      canonical: html.match(/rel="canonical" href="([^"]+)"/)[1],
    };
    for (const k in got) { assert.ok(!seen[k].has(got[k]), `${f}: ${k} repetido`); seen[k].add(got[k]); }
    assert.equal(got.canonical, BASE + f.replace(/index\.html$/, ""));
    assert.equal(html.match(/<h1/g).length, 1, f);
    const data = JSON.parse(html.match(/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.ok(data["@graph"].length, f);
  }
  assert.equal(files.get("sitemap.xml").match(/<loc>/g).length, pages.length);
  assert.ok(files.get("404.html").includes("noindex"));
  assert.equal(D.order.length, 10);
});
