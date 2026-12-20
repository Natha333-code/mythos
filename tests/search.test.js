/* Testes da busca global. Uso: node --test tests/ */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const ctx = vm.createContext({ window: {} });
for (const m of html.matchAll(/<script\s+src="(assets\/js\/(?:data[^"]*|icons|search)\.js)"/g)) {
  vm.runInContext(fs.readFileSync(path.join(root, m[1]), "utf8"), ctx, { filename: m[1] });
}
const S = ctx.window.MythosSearch;
const index = S.buildIndex(ctx.window.MYTHOS_DATA);
const find = (q) => S.search(index, q, 6);
const all = (res) => res.flatMap((g) => g.items);

test("consulta vazia ou só espaços não retorna nada", () => {
  assert.equal(find("").length, 0);
  assert.equal(find("   ").length, 0);
});

test("ignora acentos e caixa", () => {
  const titles = all(find("osiris")).map((r) => r.title);
  assert.ok(titles.some((t) => t.includes("Osíris")), titles.join(" | "));
  assert.ok(all(find("XANGO")).some((r) => r.title.includes("Xangô")));
});

test("várias palavras exigem todas", () => {
  const items = all(find("ísis escorpiões"));
  assert.ok(items.length > 0);
  assert.equal(items[0].url, "#/mitologia/egyptian/isis-e-os-sete-escorpioes");
  assert.equal(all(find("zeus xibalbá")).length, 0);
});

test("título pesa mais que corpo do texto", () => {
  const stories = find("medusa").find((g) => g.type === "story").items;
  assert.equal(stories[0].url, "#/mitologia/greek/perseu-e-medusa");
});

test("agrupa por tipo, na ordem fixa, respeitando o limite", () => {
  const groups = find("sol");
  const order = ["myth", "deity", "story", "archetype", "glossary"];
  const types = Array.from(groups, (g) => g.type); // array do contexto principal (os dados vêm de um vm)
  assert.deepEqual(types, order.filter((t) => types.includes(t)));
  groups.forEach((g) => assert.ok(g.items.length <= 6));
  assert.ok(groups.find((g) => g.type === "story").total > 6);
});

test("encontra divindade, arquétipo e termo do glossário com links corretos", () => {
  const deity = find("mjolnir").find((g) => g.type === "deity").items[0];
  assert.equal(deity.title, "Thor");
  assert.equal(deity.url, "#/mitologia/norse/divindade/thor");
  const twins = find("xbalanque").find((g) => g.type === "deity").items[0];
  assert.equal(twins.url, "#/mitologia/mesoamerican/divindade/hunahpu-e-xbalanque");
  const ar = find("diluvio").find((g) => g.type === "archetype").items[0];
  assert.equal(ar.url, "#/arquetipos/diluvio");
  const gl = find("valquiria").find((g) => g.type === "glossary").items[0];
  assert.equal(gl.url, "#/glossario/" + encodeURIComponent("Valquíria"));
});

test("trecho destaca o termo encontrado sem quebrar HTML", () => {
  const item = all(find("visco"))[0];
  assert.match(item.snippet, /<mark>visco<\/mark>/i);
  assert.doesNotMatch(item.snippet.replace(/<\/?mark>/g, ""), /[<>]/);
});

test("letras nórdicas (ð, æ, ø, þ, ö) são equivalentes às latinas", () => {
  assert.ok(all(find("hodr")).some((r) => r.url === "#/mitologia/norse/a-morte-de-baldur"));
  assert.ok(all(find("aesir")).some((r) => r.title === "Æsir"));
  assert.ok(all(find("svadilfari")).length > 0);
});
