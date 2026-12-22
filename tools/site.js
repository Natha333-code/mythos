/* Carrega os dados do site em Node, na ordem do index.html, para os geradores. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8").replace(/\r\n/g, "\n");

function load() {
  const html = read("index.html");
  const ctx = vm.createContext({ window: {} });
  for (const m of html.matchAll(/<script\s+src="(assets\/js\/(?:data[^"]*|icons|search|deities)\.js)"/g)) {
    vm.runInContext(read(m[1]), ctx, { filename: m[1] });
  }
  return { html, D: ctx.window.MYTHOS_DATA, slugify: ctx.window.MythosSearch.slugify };
}
module.exports = { root, load };
