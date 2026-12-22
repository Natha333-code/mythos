/* Carrega os dados do site em Node, na ordem da lista abaixo, para os geradores e testes. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8").replace(/\r\n/g, "\n");

// Os scripts do site, na ordem em que rodam. gen_pages.js os junta em assets/js/mythos.js, que é o que as páginas carregam.
const scripts = [
  "assets/js/data.js",
  "assets/js/data/egyptian.js",
  "assets/js/data/hindu.js",
  "assets/js/data/japanese.js",
  "assets/js/data/chinese.js",
  "assets/js/data/celtic.js",
  "assets/js/data/african.js",
  "assets/js/data/mesoamerican.js",
  "assets/js/data/timeline.js",
  "assets/js/data/archetypes.js",
  "assets/js/data/pantheon.js",
  "assets/js/data/sources.js",
  "assets/js/data/deities.js",
  "assets/js/data/artworks.js",
  "assets/js/icons.js",
  "assets/js/search.js",
  "assets/js/names.js",
  "assets/js/deities.js",
  "assets/js/pages.js",
  "assets/js/daily.js",
  "assets/js/armillary.js",
  "assets/js/constellation.js",
  "assets/js/app.js",
];

function load() {
  const html = read("index.html");
  const ctx = vm.createContext({ window: {} });
  for (const f of scripts.filter((x) => /js\/(data.*|icons|search|names|deities|pages)\.js$/.test(x))) vm.runInContext(read(f), ctx, { filename: f });
  const w = ctx.window;
  return { html, D: w.MYTHOS_DATA, slugify: w.MythosSearch.slugify, Pages: w.MythosPages, Deities: w.MythosDeities, Names: w.MythosNames, icon: w.mythosIcon };
}
module.exports = { root, read, scripts, load };
