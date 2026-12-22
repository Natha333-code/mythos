#!/usr/bin/env node
/* Gera as imagens de compartilhamento (1200×630) com o Chrome sem janela: a capa do site (share-image.html)
   e um cartão por tradição e por divindade (share-card.html), em assets/img/.
   Uso: node tools/gen_share.js   (CHROME=caminho, se o Chrome não estiver no lugar padrão do Windows) */
"use strict";
const http = require("http"), fs = require("fs"), os = require("os"), path = require("path");
const { spawn } = require("child_process");

const { root, load } = require("./site.js");
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const server = http.createServer((req, res) => {
    fs.readFile(path.join(root, req.url.split("?")[0]), (e, b) => {
      res.writeHead(e ? 404 : 200, { "content-type": TYPES[path.extname(req.url)] || "text/plain" });
      res.end(b);
    });
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "mythos-"));
  const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"]);
  try {
    const portFile = path.join(profile, "DevToolsActivePort");
    for (let i = 0; i < 50 && !fs.existsSync(portFile); i++) await wait(200);
    await wait(200);
    const port = fs.readFileSync(portFile, "utf8").split("\n")[0];
    const tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
    const ws = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise((r) => { ws.onopen = r; });
    const pending = new Map();
    let id = 0;
    ws.onmessage = (m) => { const d = JSON.parse(m.data); if (pending.has(d.id)) pending.get(d.id)(d.result); };
    const send = (method, params) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
    const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;

    await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
    await send("Page.navigate", { url: `http://127.0.0.1:${server.address().port}/tools/share-image.html` });
    const save = async (file) => {
      const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 88 });
      const out = path.join(root, file);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, Buffer.from(shot.data, "base64"));
    };
    let ready = false;
    for (let i = 0; i < 100 && !ready; i++) { await wait(200); ready = await evaluate("document.readyState === 'complete' && !!window.d3 && !!window.topojson"); }
    if (!ready) throw new Error("a página não carregou (sem internet?)");
    await evaluate("document.fonts.ready.then(() => 1)");
    if (!(await evaluate("document.fonts.check('98px \"Bodoni Moda\"') && document.fonts.size > 0"))) throw new Error("as fontes não carregaram");
    await wait(2000); // o contorno dos continentes chega depois das bibliotecas
    await save("assets/img/compartilhar.jpg");

    const { D, slugify } = load();
    await send("Page.navigate", { url: `http://127.0.0.1:${server.address().port}/tools/share-card.html` });
    ready = false;
    for (let i = 0; i < 100 && !ready; i++) { await wait(200); ready = await evaluate("document.readyState === 'complete' && !!window.fill"); }
    if (!ready) throw new Error("o molde dos cartões não carregou");
    const cards = D.order.flatMap((slug) => {
      const m = D.mythologies[slug], p = D.pantheon[slug];
      return [
        { file: slug, color: m.color, icon: p.emblem, above: "Mitologia", title: m.name, text: m.tagline },
        ...p.deities.map((d) => ({ file: `${slug}-${slugify(d.name)}`, color: m.color, icon: d.icon, above: `Mitologia ${m.name}`, title: d.name, text: d.role })),
      ];
    });
    for (const { file, ...card } of cards) {
      // duas vezes: a primeira baixa as fontes, a segunda mede o título já com elas
      await evaluate(`fill(${JSON.stringify(card)})`);
      await evaluate(`fill(${JSON.stringify(card)})`);
      await save(`assets/img/cartoes/${file}.jpg`);
    }
    console.log(`capa e ${cards.length} cartões`);
    ws.close();
  } finally {
    const closed = new Promise((r) => chrome.once("exit", r));
    chrome.kill();
    await closed;
    server.close();
    try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch (_) { /* o Windows ainda segura algum arquivo */ }
  }
  process.exit(0);
})().catch((e) => { console.error(e.message); process.exit(1); });
