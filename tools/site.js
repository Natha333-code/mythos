/* Carrega os dados do site em Node, na ordem do index.html, para os geradores e testes. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8").replace(/\r\n/g, "\n");

function load() {
  const html = read("index.html");
  const ctx = vm.createContext({ window: {} });
  for (const m of html.matchAll(/<script\s+src="(assets\/js\/(?:data[^"]*|icons|search|deities|pages)\.js)"/g)) {
    vm.runInContext(read(m[1]), ctx, { filename: m[1] });
  }
  const w = ctx.window;
  return { html, D: w.MYTHOS_DATA, slugify: w.MythosSearch.slugify, Pages: w.MythosPages, Deities: w.MythosDeities, icon: w.mythosIcon };
}
module.exports = { root, load };
