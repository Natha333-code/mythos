/* Testes da busca global. Uso: node --test tests/ */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const { scripts } = require("../tools/site.js");
const ctx = vm.createContext({ window: {} });
for (const m of scripts.map((s) => s.match(/^(assets\/js\/(?:data.*|icons|search)\.js)$/)).filter(Boolean)) {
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
  const urls = items.map((r) => r.url);
  assert.ok(urls.includes("#/mitologia/egyptian/isis-e-os-sete-escorpioes"));
  assert.ok(urls.includes("#/mitologia/egyptian/divindade/isis")); // a página da deusa também cita os escorpiões
  assert.ok(!urls.includes("#/mitologia/egyptian/divindade/ra"));
  assert.equal(all(find("zeus xibalbá")).length, 0);
});

test("título pesa mais que corpo do texto", () => {
  const stories = find("medusa").find((g) => g.type === "story").items;
  assert.equal(stories[0].url, "#/mitologia/greek/perseu-e-medusa");
});

test("agrupa por tipo, na ordem fixa, respeitando o limite", () => {
  const groups = find("sol");
  const order = ["myth", "deity", "kin", "story", "archetype", "glossary"];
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

test("todo nome alternativo leva a algum resultado", () => {
  Object.entries(S.ALIASES).forEach(([alias, name]) => {
    assert.ok(all(find(name)).length > 0, `${alias} → ${name} não existe no site`);
    assert.ok(all(find(alias)).length > 0, alias);
  });
});

test("nomes romanos e variantes encontram o nome usado no site", () => {
  assert.equal(find("Hércules").find((g) => g.type === "story").items[0].url, "#/mitologia/greek/hercules-e-os-12-trabalhos");
  assert.ok(all(find("hercul")).length > 0); // ainda digitando
  assert.ok(all(find("tor")).some((r) => r.title === "Thor"));
  assert.match(all(find("Hércules")).map((r) => r.snippet).join(" "), /<mark>Héracles<\/mark>/);
  assert.ok(!all(find("Juno")).some((r) => /<mark>Hera<\/mark>cles/.test(r.snippet)));
});

test("erro de digitação gera sugestão, sem inventar para termos distantes", () => {
  assert.equal(S.suggest(index, "Zeuz"), "Zeus");
  assert.equal(S.suggest(index, "poseidom"), "Poseidon");
  assert.ok(all(find(S.suggest(index, "herculis"))).length > 0);
  assert.equal(S.suggest(index, "lobisomem"), null);
  assert.equal(S.suggest(index, ""), null);
});

test("encontra quem só aparece na constelação, sem repetir as divindades principais", () => {
  const cronos = find("Cronos").find((g) => g.type === "kin").items[0];
  assert.equal(cronos.url, "#/mitologia/greek/estrela/cronos");
  assert.match(cronos.snippet, /Zeus/);
  assert.ok(!find("Zeus").some((g) => g.type === "kin"));
});

test("a busca alcança as fontes das histórias", () => {
  assert.ok(find("Ovídio").find((g) => g.type === "story").total >= 5);
});

test("todo resultado da constelação aponta para uma estrela que existe no desenho", () => {
  vm.runInContext(fs.readFileSync(path.join(root, "assets/js/constellation.js"), "utf8"), ctx);
  const D = ctx.window.MYTHOS_DATA;
  const kin = index.filter((e) => e.type === "kin");
  assert.ok(kin.length > 50);
  kin.forEach((e) => {
    const [, , myth, , star] = e.url.split("/");
    const svg = ctx.window.MythosConstellation.svg(D.mythologies[myth].genealogy, {});
    const drawn = [...svg.matchAll(/data-nome="([^"]*)"/g)].map((m) => S.slugify(m[1].replace(/&#39;/g, "'")));
    assert.ok(drawn.includes(star), e.url);
  });
});

test("nomes e temas em inglês levam à página em português", () => {
  const urls = (q) => all(find(q)).map((r) => r.url);
  assert.ok(urls("athena").includes("#/mitologia/greek/divindade/atena"));
  assert.ok(urls("maat").includes("#/mitologia/egyptian/divindade/ma-at"));
  assert.ok(urls("flood").includes("#/arquetipos/diluvio"));
  assert.ok(urls("norse").includes("#/mitologia/norse"));
});

test("todo nome equivalente em inglês encontra alguma coisa", () => {
  for (const q of ["achilles", "aphrodite", "baldr", "buddha", "chaos", "clay", "cronus", "death", "dionysus", "echo", "epimetheus", "eurydice",
    "freya", "helios", "hephaestus", "hyperion", "icarus", "moon", "narcissus", "nephthys", "nymph", "obaluaye", "oedipus", "oracle", "orisha",
    "orpheus", "oshumare", "oya", "persephone", "perseus", "prometheus", "pygmalion", "rebirth", "rhea", "sargon", "seth", "shinto", "sisyphus",
    "snake", "sun", "theseus", "titan", "trickster", "underworld", "valkyrie", "wisdom", "ziggurat", "creation", "apollo", "greek", "egyptian",
    "celtic", "japanese", "chinese", "african", "mesopotamian", "sumerian", "aztec", "mayan"]) assert.ok(find(q).length, q);
});

test("filtro do glossário aceita trecho e nome em inglês", () => {
  assert.ok(S.matches("Valquíria", "valkyrie"));
  assert.ok(S.matches("Valquíria", "quir"));
  assert.ok(!S.matches("Resolver", "sun"));
});
