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
  const zeus = g.nodes.find((x) => x.label === "Zeus");
  const row = g.nodes.filter((n) => n.y === zeus.y).sort((a, b) => a.x - b.x);
  const iZeus = row.findIndex((n) => n.label === "Zeus");
  const iLeto = row.findIndex((n) => n.label === "Leto");
  assert.ok(Math.abs(iLeto - iZeus) <= 5, `Leto a ${Math.abs(iLeto - iZeus)} posições de Zeus`);
});

test("irmãos que formam casal ficam lado a lado", () => {
  const g = C.layout(D.mythologies.greek.genealogy);
  const zeus = g.nodes.find((n) => n.label === "Zeus");
  const row = g.nodes.filter((n) => n.y === zeus.y).sort((a, b) => a.x - b.x).map((n) => n.label);
  assert.ok(Math.abs(row.indexOf("Hera") - row.indexOf("Zeus")) <= 2, row.join(" "));
});

test("destaque aceita 'A / B' e 'A e B' da lista de divindades", () => {
  const meso = C.svg(D.mythologies.mesoamerican.genealogy, { highlight: ["Quetzalcóatl / Kukulkán"] });
  assert.match(meso, /class="cs-star is-main"[^>]*>[\s\S]*?Quetzalcóatl<\/text>/);
  const ja = C.svg(D.mythologies.japanese.genealogy, { highlight: ["Izanagi e Izanami"] });
  assert.equal((ja.match(/cs-star is-main/g) || []).length, 2);
});

// largura estimada do rótulo (o layout expõe n.w); duas estrelas na mesma faixa não podem ter rótulos sobrepostos
test("rótulos não se sobrepõem em nenhuma mitologia", () => {
  for (const slug of D.order) {
    const g = C.layout(D.mythologies[slug].genealogy, { highlight: D.pantheon[slug] ? D.pantheon[slug].deities.map((d) => d.name) : [] });
    const ns = g.nodes;
    ns.forEach((n) => assert.ok(Number.isFinite(n.w) && n.w > 0, `${slug}: ${n.label} sem largura`));
    for (let i = 0; i < ns.length; i++) for (let j = i + 1; j < ns.length; j++) {
      const a = ns[i], b = ns[j];
      const dx = Math.abs(a.x - b.x) < (a.w + b.w) / 2 + 8;
      const dy = Math.abs(a.y - b.y) < 40;
      assert.ok(!(dx && dy), `${slug}: "${a.label}" e "${b.label}" se sobrepõem`);
    }
  }
});

test("casais ficam lado a lado, sem ninguém entre eles", () => {
  for (const slug of D.order) {
    const g = C.layout(D.mythologies[slug].genealogy);
    const by = Object.fromEntries(g.nodes.map((n) => [n.label, n]));
    for (const n of g.nodes) for (const p of n.partners) {
      const m = by[p];
      if (m.y !== n.y) continue; // parceiros de gerações diferentes
      const lo = Math.min(n.x, m.x), hi = Math.max(n.x, m.x);
      const between = g.nodes.filter((o) => o.y === n.y && o.x > lo && o.x < hi && !n.partners.has(o.label) && !m.partners.has(o.label));
      assert.equal(between.length, 0, `${slug}: ${between.map((o) => o.label).join(", ")} entre ${n.label} e ${m.label}`);
    }
  }
});

test("famílias sem parentesco não se misturam", () => {
  for (const slug of D.order) {
    const g = C.layout(D.mythologies[slug].genealogy);
    const fams = {};
    g.nodes.forEach((n) => { assert.ok(n.family !== undefined, `${slug}: ${n.label} sem família`); (fams[n.family] = fams[n.family] || []).push(n); });
    const box = (ns) => ({ l: Math.min(...ns.map((n) => n.x - n.w / 2)), r: Math.max(...ns.map((n) => n.x + n.w / 2)), t: Math.min(...ns.map((n) => n.y)), b: Math.max(...ns.map((n) => n.y)) });
    const bs = Object.values(fams).map(box);
    for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) {
      const a = bs[i], b = bs[j];
      const cross = a.l < b.r && b.l < a.r && a.t <= b.b && b.t <= a.b;
      assert.ok(!cross, `${slug}: famílias ${i} e ${j} se cruzam`);
    }
  }
  const c = C.layout(D.mythologies.celtic.genealogy);
  const fam = (l) => c.nodes.find((n) => n.label === l).family;
  assert.notEqual(fam("Dagda"), fam("Dôn"));
});
