/* Testes das ligações das páginas de divindades. Uso: node --test tests/ */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const ctx = vm.createContext({ window: {} });
for (const m of html.matchAll(/<script\s+src="(assets\/js\/(?:data[^"]*|icons|search|deities|constellation)\.js)"/g)) {
  vm.runInContext(fs.readFileSync(path.join(root, m[1]), "utf8"), ctx, { filename: m[1] });
}
const D = ctx.window.MYTHOS_DATA, MD = ctx.window.MythosDeities, S = ctx.window.MythosSearch;
const labels = (links) => [...links].map((l) => l.name);

test("família de Zeus: pais, irmãos e filhos por união", () => {
  const f = MD.family(D, "greek", "Zeus");
  assert.deepEqual(labels(f.from[0]), ["Cronos", "Reia"]);
  assert.ok(labels(f.siblings).includes("Poseidon") && !labels(f.siblings).includes("Zeus"));
  const leto = f.gives.find((g) => g.with[0].name === "Leto");
  assert.deepEqual(labels(leto.kids), ["Apolo", "Ártemis"]);
  assert.equal(leto.kids[0].url, "#/mitologia/greek/divindade/apolo");
  assert.equal(leto.kids[1].url, "#/mitologia/greek/estrela/artemis");
});

test("Hórus, o Velho, não se confunde com o filho de Ísis", () => {
  const f = MD.family(D, "egyptian", "Hórus");
  assert.equal(f.from.length, 1);
  assert.deepEqual(labels(f.from[0]), ["Osíris", "Ísis"]);
  const isis = MD.family(D, "egyptian", "Ísis");
  const velho = isis.siblings.find((l) => l.name === "Hórus, o Velho");
  assert.equal(velho.url, "#/mitologia/egyptian/estrela/horus");
});

test("nomes duplos encontram a genealogia, com as duas versões da origem", () => {
  assert.equal(MD.family(D, "mesopotamian", "Inanna (Ishtar)").from.length, 2);
  assert.equal(labels(MD.family(D, "mesopotamian", "Enki (Ea)").gives[0].kids)[0], "Marduk");
  assert.equal(MD.family(D, "japanese", "Izanagi e Izanami").siblings.length, 0);
});

test("parecidos aparecem nas duas páginas", () => {
  const has = (m, s, m2, name) => MD.kin(D, m, s).some((k) => k.myth === m2 && k.deity.name === name);
  assert.ok(has("greek", "hermes", "african", "Exu"));
  assert.ok(has("african", "exu", "greek", "Hermes"));
});

test("toda divindade principal tem página, e o slug da busca chega nela", () => {
  const urls = new Set(S.buildIndex(D).filter((e) => e.type === "deity").map((e) => e.url));
  let n = 0;
  D.order.forEach((m) => D.pantheon[m].deities.forEach((d) => {
    const slug = S.slugify(d.name);
    assert.ok(MD.find(D, m, slug) === d && D.deities[m][slug], `${m}/${slug}`);
    assert.ok(urls.has(MD.url(m, d)));
    n++;
  }));
  assert.equal(n, urls.size);
});

test("na constelação, só a estrela principal leva à página", () => {
  const svg = ctx.window.MythosConstellation.svg(D.mythologies.greek.genealogy, {
    highlight: ["Zeus"], href: (name) => MD.link(D, "greek", name).url,
  });
  assert.equal((svg.match(/<a href=/g) || []).length, 1);
  assert.ok(svg.includes('<a href="#/mitologia/greek/divindade/zeus">'));
});
