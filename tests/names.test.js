/* Nomes próprios protegidos do tradutor. Uso: node --test tests/ */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { load } = require("../tools/site.js");
const { D, Names } = load();
const no = (s) => `<bdi translate="no">${s}</bdi>`;

test("marca nomes inteiros, sem tocar em atributos nem em partes de palavras", () => {
  assert.equal(Names.keep('<a title="Exu" href="#/x">Exu e Thor</a>'), `<a title="Exu" href="#/x">${no("Exu")} e ${no("Thor")}</a>`);
  assert.equal(Names.keep("<p>Manual de Yucatán</p>"), "<p>Manual de Yucatán</p>");
  assert.equal(Names.keep("<p>Hun Hunahpú</p>"), `<p>${no("Hun Hunahpú")}</p>`);
  assert.equal(Names.keep("<p>Ma&#39;at</p>"), `<p>${no("Ma&#39;at")}</p>`);
});

test("dentro de SVG marca o <text> e não insere HTML", () => {
  assert.equal(Names.keep("<svg><title>Thor</title><text x=\"1\">Thor</text><text>Céu</text></svg>Thor"),
    `<svg><title>Thor</title><text translate="no" x="1">Thor</text><text>Céu</text></svg>${no("Thor")}`);
});

test("toda divindade com página é protegida ou está entre as que o tradutor pode traduzir", () => {
  for (const slug of D.order) for (const d of D.pantheon[slug].deities) {
    assert.ok(Names.keep(d.name).includes("<bdi") || Names.ABERTOS.includes(d.name), d.name);
  }
});

test("todo nome da lista aparece nos textos do site", () => {
  const texto = JSON.stringify(D).normalize("NFC");
  assert.deepEqual([...Names.NOMES].filter((n) => n !== "MYTHOS" && !texto.includes(n)), []);
});

test("o nome do site não é traduzido em nenhuma página", () => {
  for (const [f, html] of require("../tools/gen_pages.js").build()) {
    if (!f.endsWith(".html")) continue;
    assert.ok(html.includes('<a class="logo" translate="no"'), f);
    const texto = html.slice(html.indexOf("<body")).replace(/<script[\s\S]*?<\/script>|<!--[\s\S]*?-->/g, "").replaceAll(no("MYTHOS"), "").replace(/<[^>]*>/g, "");
    assert.ok(!texto.includes("MYTHOS"), f);
  }
});
