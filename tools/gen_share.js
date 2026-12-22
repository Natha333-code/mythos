#!/usr/bin/env node
/* Gera assets/img/compartilhar.jpg (1200×630) a partir de tools/share-image.html, com o Chrome sem janela.
   Uso: node tools/gen_share.js   (CHROME=caminho, se o Chrome não estiver no lugar padrão do Windows) */
"use strict";
const http = require("http"), fs = require("fs"), os = require("os"), path = require("path");
const { spawn } = require("child_process");

const root = path.join(__dirname, "..");
const out = path.join(root, "assets/img/compartilhar.jpg");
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
    let ready = false;
    for (let i = 0; i < 100 && !ready; i++) { await wait(200); ready = await evaluate("document.readyState === 'complete' && !!window.d3 && !!window.topojson"); }
    if (!ready) throw new Error("a página não carregou (sem internet?)");
    await evaluate("document.fonts.ready.then(() => 1)");
    if (!(await evaluate("document.fonts.check('98px \"Bodoni Moda\"') && document.fonts.size > 0"))) throw new Error("as fontes não carregaram");
    await wait(2000); // o contorno dos continentes chega depois das bibliotecas
    const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 90 });
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, Buffer.from(shot.data, "base64"));
    console.log(`${path.relative(root, out)}: ${Math.round(fs.statSync(out).size / 1024)} KB`);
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
