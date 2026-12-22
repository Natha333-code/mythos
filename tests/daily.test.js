/* Testes da história do dia. Uso: node --test tests/ */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const ctx = vm.createContext({ window: {} });
for (const m of html.matchAll(/<script\s+src="(assets\/js\/(?:data[^"]*|daily)\.js)"/g)) {
  vm.runInContext(fs.readFileSync(path.join(root, m[1]), "utf8"), ctx, { filename: m[1] });
}
const D = ctx.window.MYTHOS_DATA, { storyOfDay } = ctx.window.MythosDaily;
const total = D.order.reduce((n, s) => n + D.mythologies[s].stories.length, 0);
const id = (e) => `${e.myth}/${e.story.slug}`;
const day = (i) => storyOfDay(D, new Date(2026, 11, 22 + i, 12));

test("a história é a mesma o dia inteiro e muda à meia-noite", () => {
  const at = (d, h, m) => id(storyOfDay(D, new Date(2026, 11, d, h, m)));
  assert.equal(at(22, 0, 0), at(22, 23, 59));
  assert.notEqual(at(22, 23, 59), at(23, 0, 0));
});

test("passa por todas as histórias antes de repetir", () => {
  const seen = new Set(Array.from({ length: total }, (_, i) => id(day(i))));
  assert.equal(seen.size, total);
  assert.equal(id(day(total)), id(day(0)));
});

test("dias seguidos nunca trazem a mesma tradição", () => {
  for (let i = 0; i < total; i++) assert.notEqual(day(i).myth, day(i + 1).myth, `dia ${i}`);
});

test("funciona com o relógio do computador antes de 1970", () => {
  assert.ok(storyOfDay(D, new Date(1960, 0, 1)).story.title);
});
