/* Esfera armilar do MYTHOS: a Terra no centro, o céu em anéis de latão girando em volta e
   os emblemas das tradições no anel da eclíptica (onde ficariam os signos). Canvas 2D + d3 (Terra).
   Uso: MythosArmillary.init(canvas, itens, { onHover(item|null), onPick(item), estatico }) → { destroy() } */
(function () {
  "use strict";
  const LATAO = "#C9A86A", VERDETE = "#6FA89A", CINABRIO = "#C0472F", LAPIS = "#0E1A33";
  const RAD = Math.PI / 180;
  const OBLIQ = 23.44 * RAD;
  let terraPromise = null;

  // O D3 só serve para desenhar os continentes: é baixado depois, sem segurar a página.
  const script = (src) => new Promise((ok, falha) => {
    const el = document.createElement("script");
    el.src = src; el.onload = ok; el.onerror = falha;
    document.head.appendChild(el);
  });
  function carregarTerra() {
    if (!terraPromise) {
      terraPromise = Promise.all([
        script("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js"),
        script("https://cdn.jsdelivr.net/npm/topojson-client@3/dist/topojson-client.min.js"),
        fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json").then((r) => r.json()),
      ]).then(([, , t]) => ({ terra: topojson.feature(t, t.objects.land), grade: d3.geoGraticule10() }));
      terraPromise.catch(() => { terraPromise = null; }); // sem rede: a esfera segue sem continentes
    }
    return terraPromise;
  }

  function init(canvas, itens, opts) {
  opts = opts || {};
  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // ---------- emblemas como imagens (latão e verdete)
  function iconImage(key, color) {
    const svg = mythosIcon(key).replace('stroke="currentColor"', `stroke="${color}"`).replace(/fill="currentColor"/g, `fill="${color}"`)
      .replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ');
    const img = new Image();
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    return img;
  }
  const signos = itens.map((it, i) => Object.assign({}, it, {
    img: iconImage(it.emblema, LATAO), imgAtivo: iconImage(it.emblema, VERDETE),
    ang: i * (360 / itens.length) * RAD,
  }));

  // ---------- geometria 3D (y para cima, z para o observador)
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, cx = 0, cy = 0, R = 0, dpr = 1;
  function medir() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    R = Math.min(W, H / 1.08) * 0.36; cx = W / 2; cy = H * 0.44;
  }
  let yaw = -40 * RAD, pitch = 16 * RAD;
  function giro(p) { // aplica yaw (eixo y) e pitch (eixo x)
    const cyw = Math.cos(yaw), syw = Math.sin(yaw);
    let x = p[0] * cyw + p[2] * syw, z = -p[0] * syw + p[2] * cyw, y = p[1];
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const y2 = y * cp - z * sp, z2 = y * sp + z * cp;
    return [x, y2, z2];
  }
  const proj = (q) => [cx + q[0] * R, cy - q[1] * R, q[2]];
  // círculo genérico: centro c, base ortonormal u,v, raio r (unidades da esfera)
  function circulo(c, u, v, r, n) {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * Math.PI * 2;
      pts.push([c[0] + r * (u[0] * Math.cos(t) + v[0] * Math.sin(t)),
                c[1] + r * (u[1] * Math.cos(t) + v[1] * Math.sin(t)),
                c[2] + r * (u[2] * Math.cos(t) + v[2] * Math.sin(t))]);
    }
    return pts;
  }
  const rotX = (p, a) => [p[0], p[1] * Math.cos(a) - p[2] * Math.sin(a), p[1] * Math.sin(a) + p[2] * Math.cos(a)];
  const paralelo = (lat, raio = 1) => circulo([0, raio * Math.sin(lat), 0], [1, 0, 0], [0, 0, 1], raio * Math.cos(lat), 160);
  const ecl = (lat) => paralelo(lat).map((p) => rotX(p, OBLIQ)); // paralelo à eclíptica
  const meridiano = (lon) => circulo([0, 0, 0], [Math.cos(lon), 0, Math.sin(lon)], [0, 1, 0], 1, 160);

  // anéis que giram com o céu (com a ordem do desenho de abertura)
  const aneis = [
    { pts: paralelo(0), w: 1.6, nome: "equador" },
    { pts: paralelo(OBLIQ), w: 1 }, { pts: paralelo(-OBLIQ), w: 1 },
    { pts: paralelo(Math.PI / 2 - OBLIQ), w: 1 }, { pts: paralelo(-(Math.PI / 2 - OBLIQ)), w: 1 },
    { pts: meridiano(0), w: 1.3 }, { pts: meridiano(Math.PI / 2), w: 1.3 },
    { pts: ecl(7 * RAD), w: 1.4 }, { pts: ecl(-7 * RAD), w: 1.4 },
  ];
  // ponto da faixa da eclíptica: latitude L e longitude a (relativas à eclíptica)
  const naFaixa = (L, a) => rotX([Math.cos(L) * Math.cos(a), Math.sin(L), Math.cos(L) * Math.sin(a)], OBLIQ);
  const marcas = []; // marcas de grau a cada 5°, maiores a cada 10°
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2, l = i % 2 ? 2.5 : 5;
    marcas.push([naFaixa(-7 * RAD, a), naFaixa((-7 + l) * RAD, a)]);
  }

  // traça uma polilinha 3D separando frente e fundo; `ate` (0..1) revela parcialmente
  function tracar(pts3, largura, cor, ate = 1) {
    const n = Math.max(2, Math.floor(pts3.length * ate));
    const q = pts3.slice(0, n).map((p) => proj(giro(p)));
    for (const frente of [false, true]) {
      ctx.beginPath();
      let aberto = false;
      for (let i = 0; i < q.length; i++) {
        const ok = (q[i][2] >= 0) === frente;
        if (ok && !aberto) { ctx.moveTo(q[i][0], q[i][1]); aberto = true; }
        else if (ok) ctx.lineTo(q[i][0], q[i][1]);
        else aberto = false;
      }
      ctx.strokeStyle = cor;
      ctx.globalAlpha = frente ? 0.95 : 0.28;
      ctx.lineWidth = frente ? largura : largura * 0.7;
      ctx.setLineDash(frente ? [] : [2, 4]);
      ctx.stroke();
    }
    ctx.setLineDash([]); ctx.globalAlpha = 1;
  }

  // ---------- Terra (d3, ortográfica)
  let mapa = null;
  carregarTerra().then((m) => { mapa = m; }).catch(() => {});
  function desenharTerra(alpha) {
    const r = R * 0.34;
    ctx.globalAlpha = alpha;
    const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r);
    g.addColorStop(0, "#22386a"); g.addColorStop(1, "#0b1530");
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = LATAO; ctx.lineWidth = 1.2; ctx.stroke();
    if (!mapa) { ctx.globalAlpha = 1; return; }
    const p = d3.geoOrthographic().scale(r).translate([cx, cy]).clipAngle(90)
      .rotate([-yaw / RAD - 20, -pitch / RAD]);
    const path = d3.geoPath(p, ctx);
    ctx.beginPath(); path(mapa.grade); ctx.strokeStyle = "rgba(201,168,106,0.18)"; ctx.lineWidth = 0.6; ctx.stroke();
    ctx.beginPath(); path(mapa.terra); ctx.strokeStyle = "rgba(237,227,204,0.75)"; ctx.lineWidth = 0.8; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.strokeStyle = LATAO; ctx.lineWidth = 1.2; ctx.stroke();
    // pinos das tradições
    signos.forEach((s) => {
      const xy = p([s.lon, s.lat]);
      if (!xy) return;
      const vis = d3.geoDistance([s.lon, s.lat], [-p.rotate()[0], -p.rotate()[1]]) < Math.PI / 2;
      if (!vis) return;
      ctx.beginPath(); ctx.arc(xy[0], xy[1], s === ativo ? 3.6 : 2.2, 0, Math.PI * 2);
      ctx.fillStyle = s === ativo ? VERDETE : CINABRIO; ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  // ---------- partes fixas: anel do meridiano, horizonte, eixo e pedestal
  function desenharArmacao(alpha) {
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = LATAO;
    const rm = R * 1.12;
    // meridiano fixo (anel duplo com graduação)
    ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, cy, rm, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(cx, cy, rm + 9, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 180; i++) {
      const a = (i / 180) * Math.PI * 2, l = i % 5 ? 3 : 7;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * rm, cy + Math.sin(a) * rm);
      ctx.lineTo(cx + Math.cos(a) * (rm + l), cy + Math.sin(a) * (rm + l));
      ctx.lineWidth = 0.6; ctx.stroke();
    }
    // horizonte (elipse larga, vista de cima)
    const rh = R * 1.3, ry = rh * Math.sin(pitch) + 6;
    ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(cx, cy, rh, ry, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 0.7; ctx.beginPath(); ctx.ellipse(cx, cy, rh - 10, ry - 3, 0, 0, Math.PI * 2); ctx.stroke();
    // eixo do mundo
    const polo = proj(giro([0, 1.18, 0])), polo2 = proj(giro([0, -1.18, 0]));
    ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(polo[0], polo[1]); ctx.lineTo(polo2[0], polo2[1]); ctx.stroke();
    [polo, polo2].forEach((p) => { ctx.beginPath(); ctx.arc(p[0], p[1], 3, 0, Math.PI * 2); ctx.fillStyle = LATAO; ctx.fill(); });
    // pedestal
    const base = cy + rm + 9;
    ctx.lineWidth = 1.2; ctx.beginPath();
    ctx.moveTo(cx - 6, base); ctx.lineTo(cx - 10, base + H * 0.06); ctx.moveTo(cx + 6, base); ctx.lineTo(cx + 10, base + H * 0.06);
    ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx, base + H * 0.06 + 6, R * 0.42, 9, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx, base + H * 0.06 + 12, R * 0.5, 11, 0, 0, Math.PI); ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // ---------- emblemas no anel da eclíptica
  let ativo = null, posicoes = [];
  function desenharSignos(alpha, frente) {
    posicoes = frente ? [] : posicoes;
    signos.forEach((s) => {
      const p3 = rotX([Math.cos(s.ang), 0, Math.sin(s.ang)], OBLIQ);
      const q = proj(giro(p3));
      if ((q[2] >= 0) !== frente) return;
      const prof = (q[2] + 1) / 2; // 0 fundo .. 1 frente
      const tam = 26 + prof * 26;
      ctx.globalAlpha = alpha * (frente ? 1 : 0.35);
      ctx.beginPath(); ctx.arc(q[0], q[1], tam * 0.62, 0, Math.PI * 2);
      ctx.fillStyle = LAPIS; ctx.fill();
      ctx.strokeStyle = s === ativo ? VERDETE : LATAO; ctx.lineWidth = s === ativo ? 1.8 : 1; ctx.stroke();
      const img = s === ativo ? s.imgAtivo : s.img;
      if (img.complete) ctx.drawImage(img, q[0] - tam * 0.42, q[1] - tam * 0.42, tam * 0.84, tam * 0.84);
      if (frente) posicoes.push({ s, x: q[0], y: q[1], r: tam * 0.62 });
    });
    ctx.globalAlpha = 1;
  }

  // ---------- quadro
  const inicio = performance.now();
  const DUR = reduz || opts.estatico ? 0 : 2200;
  let raf = 0;
  function quadro(t) {
    desenharQuadro(t);
    raf = requestAnimationFrame(quadro);
  }
  function desenharQuadro(t) {
    const k = DUR ? Math.min(1, (t - inicio) / DUR) : 1;
    ctx.clearRect(0, 0, W, H);
    const aparece = (i, n) => Math.max(0, Math.min(1, (k * (n + 2) - i) / 2)); // revelação escalonada
    desenharArmacao(aparece(0, aneis.length));
    // fundo dos anéis + marcas
    aneis.forEach((a, i) => tracar(a.pts, a.w, LATAO, aparece(i + 1, aneis.length)));
    if (k > 0.7) marcas.forEach(([a, b]) => tracar([a, b], 0.7, LATAO));
    desenharSignos(Math.max(0, (k - 0.6) / 0.4), false);
    desenharTerra(Math.max(0, (k - 0.2) / 0.5));
    desenharSignos(Math.max(0, (k - 0.6) / 0.4), true);
    if (!arrastando && !reduz && !ativo) yaw += 0.0012;
  }

  // ---------- interação
  function mostrar(s) {
    if (s === ativo) return;
    ativo = s;
    canvas.classList.toggle("sobre", !!s);
    if (opts.onHover) opts.onHover(s);
  }
  const acerto = (x, y) => posicoes.find((p) => Math.hypot(p.x - x, p.y - y) < p.r) || null;
  let arrastando = false, ultX = 0, moveu = 0;
  const onDown = (e) => { arrastando = true; ultX = e.clientX; moveu = 0; canvas.classList.add("arrastando"); canvas.setPointerCapture(e.pointerId); };
  const onMove = (e) => {
    const r = canvas.getBoundingClientRect();
    if (arrastando) { const dx = e.clientX - ultX; ultX = e.clientX; moveu += Math.abs(dx); yaw += dx * 0.006; }
    else { const h = acerto(e.clientX - r.left, e.clientY - r.top); mostrar(h && h.s); }
  };
  const onUp = (e) => {
    arrastando = false; canvas.classList.remove("arrastando");
    const r = canvas.getBoundingClientRect();
    const h = acerto(e.clientX - r.left, e.clientY - r.top);
    if (h && moveu < 6 && opts.onPick) opts.onPick(h.s);
  };
  const onLeave = () => { if (!arrastando) mostrar(null); };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointerleave", onLeave);
  window.addEventListener("resize", medir);
  medir();
  raf = requestAnimationFrame(quadro);

  return {
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", medir);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
    },
  };
  }

  window.MythosArmillary = { init };
})();
