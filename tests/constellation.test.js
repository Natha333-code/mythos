/* Testes do desenho da genealogia como constelação. Uso: node --test tests/ */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const ctx = vm.createContext({ window: {} });
for (const m of html.matchAll(/<script\s+src="(assets\/js\/(?:data[^"]*|constellation)\.js)"/g)) {
  vm.runInContext(fs.readFileSync(path.join(root, m[1]), "utf8"), ctx, { filename: m[1] });
}
const C = ctx.window.MythosConstellation;
const D = ctx.window.MYTHOS_DATA;

test("nomes com notas viram a mesma estrela", () => {
  const g = C.layout(D.mythologies.african.genealogy);
  const names = g.nodes.map((n) => n.label);
  assert.equal(names.filter((n) => n === "Oraniã").length, 1);
  assert.ok(!names.some((n) => /[(),—]/.test(n)), names.join(" | "));
});

test("filhos ficam abaixo dos pais", () => {
  const g = C.layout(D.mythologies.greek.genealogy);
  const by = Object.fromEntries(g.nodes.map((n) => [n.label, n]));
  assert.ok(by["Zeus"].gen > by["Cronos"].gen);
  assert.ok(by["Apolo"].gen > by["Zeus"].gen);
  assert.equal(by["Leto"].gen, by["Zeus"].gen); // parceira sem pais conhecidos fica na geração do parceiro
});

test("casais com '&' no filho viram duas estrelas", () => {
  const g = C.layout(D.mythologies.mesopotamian.genealogy);
  const labels = g.nodes.map((n) => n.label);
  assert.ok(labels.includes("Lahmu") && labels.includes("Lahamu"));
});

test("todas as mitologias geram coordenadas válidas dentro da prancha", () => {
  for (const slug of D.order) {
    const g = C.layout(D.mythologies[slug].genealogy);
    assert.ok(g.nodes.length >= 3, slug);
    for (const n of g.nodes) {
      assert.ok(Number.isFinite(n.x) && Number.isFinite(n.y), `${slug}: ${n.label}`);
      assert.ok(n.x > 0 && n.x < g.width && n.y > 0 && n.y < g.height, `${slug}: ${n.label} fora da prancha`);
    }
    for (const e of g.edges) assert.ok(e.d && !/NaN/.test(e.d), `${slug}: aresta inválida`);
  }
});

test("svg escapa os nomes e destaca as divindades principais", () => {
  const svg = C.svg(D.mythologies.norse.genealogy, { highlight: ["Odin", "Thor"], color: "#7FC1D6" });
  assert.match(svg, /<svg[^>]+viewBox="0 0 \d+ \d+"/);
  assert.match(svg, /class="cs-star is-main"[^>]*>[\s\S]*?Odin/);
  assert.doesNotMatch(svg, /undefined|NaN/);
});

test("parceiros sem pais conhecidos ficam ao lado do seu par", () => {
  const g = C.layout(D.mythologies.greek.genealogy);
  const row = g.nodes.filter((n) => n.gen === g.nodes.find((x) => x.label === "Zeus").gen).sort((a, b) => a.x - b.x);
  const iZeus = row.findIndex((n) => n.label === "Zeus");
  const iLeto = row.findIndex((n) => n.label === "Leto");
  assert.ok(Math.abs(iLeto - iZeus) <= 5, `Leto a ${Math.abs(iLeto - iZeus)} posições de Zeus`);
});

test("irmãos que formam casal ficam lado a lado", () => {
  const g = C.layout(D.mythologies.greek.genealogy);
  const row = g.nodes.filter((n) => n.gen === 1).sort((a, b) => a.x - b.x).map((n) => n.label);
  assert.ok(Math.abs(row.indexOf("Hera") - row.indexOf("Zeus")) <= 2, row.join(" "));
});

test("destaque aceita 'A / B' e 'A e B' da lista de divindades", () => {
  const meso = C.svg(D.mythologies.mesoamerican.genealogy, { highlight: ["Quetzalcóatl / Kukulkán"] });
  assert.match(meso, /class="cs-star is-main"[^>]*>[\s\S]*?Quetzalcóatl<\/text>/);
  const ja = C.svg(D.mythologies.japanese.genealogy, { highlight: ["Izanagi e Izanami"] });
  assert.equal((ja.match(/cs-star is-main/g) || []).length, 2);
});
