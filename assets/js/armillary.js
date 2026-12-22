/* Esfera armilar do MYTHOS: a Terra no centro, o céu em anéis de latão girando em volta e
   os emblemas das tradições no anel da eclíptica (onde ficariam os signos). Canvas 2D + d3 (Terra).
   Uso: MythosArmillary.init(canvas, itens, { onHover(item|null), onPick(item), estatico }) → { destroy() }
   Cada item: { emblema, lat, lon, rotulo } (rotulo: nome curto ao lado do emblema; opcional). */
(function () {
  "use strict";
  const LATAO = "#C9A86A", VERDETE = "#6FA89A", CINABRIO = "#C0472F", LAPIS = "#0E1A33";
  const RAD = Math.PI / 180;
  const OBLIQ = 23.44 * RAD;
  let terraPromise = null;

  // Bibliotecas e mapa ficam em assets/terra/ (d3-array 3.2.4, d3-geo 3.1.1, topojson-client 3.1.0, world-atlas 2.0.2).
  // Só servem para desenhar os continentes: são baixados depois, sem segurar a página.
  const PASTA = new URL("../terra/", document.currentScript.src).href;
  const script = (src) => new Promise((ok, falha) => {
    const el = document.createElement("script");
    el.src = src; el.onload = ok; el.onerror = falha;
    document.head.appendChild(el);
  });
  function carregarTerra() {
    if (!terraPromise) {
      terraPromise = Promise.all([
        script(`${PASTA}terra.js`),
        fetch(`${PASTA}land-110m.json`).then((r) => r.json()),
      ]).then(([, t]) => ({ terra: topojson.feature(t, t.objects.land), grade: d3.geoGraticule10() }));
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

  // traça só a metade da frente ou a de trás de uma polilinha já projetada; `ate` (0..1) revela parcialmente
  function tracar(q, largura, ate, frente) {
    const n = Math.max(2, Math.floor(q.length * ate));
    ctx.beginPath();
    let aberto = false;
    for (let i = 0; i < n; i++) {
      const ok = (q[i][2] >= 0) === frente;
      if (ok && !aberto) { ctx.moveTo(q[i][0], q[i][1]); aberto = true; }
      else if (ok) ctx.lineTo(q[i][0], q[i][1]);
      else aberto = false;
    }
    ctx.strokeStyle = LATAO;
    ctx.globalAlpha = frente ? 0.95 : 0.28;
    ctx.lineWidth = frente ? largura : largura * 0.7;
    ctx.setLineDash(frente ? [] : [2, 4]);
    ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;
  }
  function desenharAneis(ceu, k, frente) {
    const aparece = (i) => Math.max(0, Math.min(1, (k * (aneis.length + 2) - i) / 2)); // revelação escalonada
    ceu.aneis.forEach((q, i) => tracar(q, aneis[i].w, aparece(i + 1), frente));
    if (k <= 0.7) return;
    ctx.beginPath();
    ceu.marcas.forEach(([a, b]) => { if ((a[2] >= 0) === frente) { ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } });
    ctx.strokeStyle = LATAO; ctx.lineWidth = 0.7; ctx.globalAlpha = frente ? 0.95 : 0.28; ctx.stroke(); ctx.globalAlpha = 1;
  }

  // ---------- Terra (d3, ortográfica)
  let mapa = null;
  carregarTerra().then((m) => { mapa = m; }).catch(() => {});
  const RT = 0.34;                // raio da Terra (a esfera do céu vale 1)
  let desvioLon = 0, desvioLat = 0; // quanto a Terra se afasta do giro do céu para mostrar a região escolhida
  const curto = (g) => ((g + 540) % 360 + 360) % 360 - 180; // menor volta, em graus
  const rotacaoTerra = () => [yaw / RAD + 20 + desvioLon, -pitch / RAD + desvioLat]; // mesmo sentido dos anéis
  let pino = null; // onde a região escolhida aparece na tela
  function desenharTerra(alpha) {
    pino = null;
    const r = R * RT;
    ctx.globalAlpha = alpha;
    const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r);
    g.addColorStop(0, "#22386a"); g.addColorStop(1, "#0b1530");
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = LATAO; ctx.lineWidth = 1.2; ctx.stroke();
    if (!mapa) { ctx.globalAlpha = 1; return; }
    const p = d3.geoOrthographic().scale(r).translate([cx, cy]).clipAngle(90)
      .rotate(rotacaoTerra());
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
      if (s === ativo) pino = xy;
      ctx.beginPath(); ctx.arc(xy[0], xy[1], s === ativo ? 3.6 : 2.2, 0, Math.PI * 2);
      ctx.fillStyle = s === ativo ? VERDETE : CINABRIO; ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  // ---------- partes fixas: anel do meridiano, horizonte, eixo e pedestal
  function desenharHorizonte(alpha, frente) {
    const rh = R * 1.3, ry = rh * Math.sin(pitch) + 6;
    const de = frente ? 0 : Math.PI, ate = frente ? Math.PI : Math.PI * 2; // visto de cima: a metade de baixo está à frente
    ctx.globalAlpha = alpha * (frente ? 1 : 0.55); ctx.strokeStyle = LATAO;
    ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(cx, cy, rh, ry, 0, de, ate); ctx.stroke();
    ctx.lineWidth = 0.7; ctx.beginPath(); ctx.ellipse(cx, cy, rh - 10, ry - 3, 0, de, ate); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // o eixo atravessa a Terra: o lado norte se inclina para o observador, o sul fica atrás
  function desenharEixo(alpha, frente) {
    const lado = frente ? 1 : -1;
    const a = proj(giro([0, lado * RT, 0])), b = proj(giro([0, lado * 1.18, 0]));
    ctx.globalAlpha = alpha; ctx.strokeStyle = ctx.fillStyle = LATAO;
    ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.beginPath(); ctx.arc(b[0], b[1], 3, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  }
  function desenharArmacao(alpha) {
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = LATAO;
    const rm = R * 1.12;
    // meridiano fixo (anel duplo com graduação)
    ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, cy, rm, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(cx, cy, rm + 9, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i < 180; i++) {
      const a = (i / 180) * Math.PI * 2, l = i % 5 ? 3 : 7;
      ctx.moveTo(cx + Math.cos(a) * rm, cy + Math.sin(a) * rm);
      ctx.lineTo(cx + Math.cos(a) * (rm + l), cy + Math.sin(a) * (rm + l));
    }
    ctx.lineWidth = 0.6; ctx.stroke();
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
  const noAnel = (s) => rotX([Math.cos(s.ang), 0, Math.sin(s.ang)], OBLIQ);
  function situarSignos() { // do fundo para a frente
    const escala = Math.max(0.76, Math.min(1, R / 230)); // menores em telas estreitas
    posicoes = signos.map((s) => {
      const q = proj(giro(noAnel(s)));
      const tam = (26 + (q[2] + 1) / 2 * 26) * escala;
      return { s, x: q[0], y: q[1], z: q[2], tam, r: tam * 0.62 };
    }).sort((a, b) => a.z - b.z);
  }
  function desenharSignos(alpha, frente) {
    posicoes.forEach(({ s, x, y, z, tam, r }) => {
      const eleito = s === ativo;
      if ((z >= 0) !== frente) return;
      ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      if (alpha === 1) { ctx.fillStyle = LAPIS; ctx.fill(); } // o disco tapa os anéis que passam atrás dele
      ctx.globalAlpha = alpha * (eleito ? 1 : (frente ? 1 : 0.4) * (1 - 0.45 * fio)); // com um escolhido, os outros recuam
      ctx.strokeStyle = eleito ? VERDETE : LATAO; ctx.lineWidth = eleito ? 1.8 : 1; ctx.stroke();
      const img = eleito ? s.imgAtivo : s.img;
      if (img.complete) ctx.drawImage(img, x - tam * 0.42, y - tam * 0.42, tam * 0.84, tam * 0.84);
    });
    ctx.globalAlpha = 1;
  }

  // nomes sob os emblemas da frente; se não couberem lado a lado, fica o mais próximo do observador
  function desenharRotulos(alpha, passo) {
    const corpo = W < 480 ? 14 : 16, usados = [];
    ctx.textAlign = "center"; ctx.textBaseline = "top"; ctx.lineJoin = "round";
    [...posicoes].sort((a, b) => (b.s === ativo) - (a.s === ativo) || b.z - a.z).forEach((p) => {
      const s = p.s;
      if (!s.rotulo) return;
      ctx.font = `italic ${corpo}px Literata, Georgia, serif`;
      const meia = ctx.measureText(s.rotulo).width / 2 + 5;
      const x = Math.max(meia, Math.min(W - meia, p.x)), y = p.y + p.r + 5;
      const caixa = [x - meia, y, x + meia, y + corpo + 5];
      const toca = usados.some((c) => caixa[0] < c[2] && caixa[2] > c[0] && caixa[1] < c[3] && caixa[3] > c[1])
        || posicoes.some((o) => o !== p && o.z >= 0 && o.x + o.r > caixa[0] && o.x - o.r < caixa[2] && o.y + o.r > caixa[1] && o.y - o.r < caixa[3]);
      const cabe = s === ativo || (p.z > 0.15 && !toca);
      if (cabe) usados.push(caixa);
      s.visivel = (s.visivel || 0) + ((cabe ? 1 : 0) - (s.visivel || 0)) * passo;
      if (s.visivel < 0.02) return;
      ctx.globalAlpha = alpha * s.visivel;
      ctx.strokeStyle = LAPIS; ctx.lineWidth = 5; ctx.strokeText(s.rotulo, x, y);
      ctx.fillStyle = s === ativo ? "#8FC7B8" : "#EDE3CC"; ctx.fillText(s.rotulo, x, y);
    });
    ctx.globalAlpha = 1;
  }

  // linha entre a região, na Terra, e o emblema dela no céu
  let fio = 0;
  function desenharFio() {
    const p = ativo && posicoes.find((o) => o.s === ativo);
    if (!p || !pino || fio < 0.02) return;
    const dx = p.x - pino[0], dy = p.y - pino[1], d = Math.hypot(dx, dy);
    if (d <= p.r + 6) return;
    const fim = (d - p.r) / d * fio, ini = 6 / d;
    ctx.globalAlpha = 0.9 * fio; ctx.strokeStyle = VERDETE; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(pino[0], pino[1], 6, 0, Math.PI * 2); ctx.stroke();
    if (fim > ini) { ctx.beginPath(); ctx.moveTo(pino[0] + dx * ini, pino[1] + dy * ini); ctx.lineTo(pino[0] + dx * fim, pino[1] + dy * fim); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }

  // ---------- quadro
  const inicio = performance.now();
  const DUR = reduz || opts.estatico ? 0 : 2200;
  const GIRO = 0.072; // radianos por segundo, igual em qualquer monitor
  let raf = 0, antes = 0, alvoYaw = null;
  function quadro(t) {
    raf = requestAnimationFrame(quadro);
    const dt = antes ? Math.min(50, t - antes) : 16;
    antes = t;
    mover(t, dt);
    desenharQuadro(t, reduz ? 1 : 1 - Math.exp(-dt / 140));
  }
  function mover(t, dt) {
    const passo = reduz ? 1 : 1 - Math.exp(-dt / 260);
    if (fixo && t > fixo) { fixo = 0; if (!sobre) mostrar(null); }
    if (alvoYaw !== null) {
      const falta = curto((alvoYaw - yaw) / RAD) * RAD;
      yaw += falta * passo;
      if (Math.abs(falta) < 0.004) alvoYaw = null;
    } else if (!arrastando && !reduz && !ativo) yaw += GIRO * dt / 1000;
    // a Terra vira para a região escolhida e depois volta a girar com o céu
    const lon = ativo ? curto(-ativo.lon - (yaw / RAD + 20)) : 0, lat = ativo ? -ativo.lat + pitch / RAD : 0;
    desvioLon = curto(desvioLon + curto(lon - desvioLon) * passo);
    desvioLat += (lat - desvioLat) * passo;
    fio += ((ativo ? 1 : 0) - fio) * passo;
  }
  // De trás para a frente: metade de trás do céu, Terra, metade da frente, emblemas.
  function desenharQuadro(t, passo) {
    const k = DUR ? Math.min(1, Math.max(0, (t - inicio) / DUR)) : 1;
    const armacao = Math.min(1, k * (aneis.length + 2) / 2), emblemas = Math.max(0, (k - 0.6) / 0.4);
    const ponto = (p) => proj(giro(p));
    const ceu = { aneis: aneis.map((a) => a.pts.map(ponto)), marcas: marcas.map((m) => m.map(ponto)) };
    situarSignos();
    ctx.clearRect(0, 0, W, H);
    desenharHorizonte(armacao, false);
    desenharAneis(ceu, k, false);
    desenharEixo(armacao, false);
    desenharSignos(emblemas, false);
    desenharTerra(Math.max(0, Math.min(1, (k - 0.2) / 0.5)));
    desenharArmacao(armacao);
    desenharEixo(armacao, true);
    desenharAneis(ceu, k, true);
    desenharHorizonte(armacao, true);
    desenharFio();
    desenharSignos(emblemas, true);
    desenharRotulos(emblemas, passo);
  }

  // ---------- interação
  // Mouse: apontar mostra, clicar abre; clicar num emblema do fundo o traz para a frente.
  // Toque: o primeiro mostra (e traz para a frente), o segundo abre.
  const ESPERA = 9000; // quanto dura uma escolha sem novo gesto
  let fixo = 0, sobre = false; // até quando a escolha fica presa; ponteiro em cima do emblema escolhido
  function mostrar(s) {
    if (s === ativo) return;
    ativo = s;
    if (opts.onHover) opts.onHover(s);
  }
  function trazer(s) {
    // entre as posições de frente, a que deixa a Terra mais livre dos emblemas
    const p = noAnel(s), meio = Math.atan2(-p[0], p[2]), agora = yaw;
    let melhor = -1;
    for (let g = -70; g <= 70; g += 5) {
      yaw = meio + g * RAD;
      const folga = Math.min(...signos.map((o) => giro(noAnel(o))).filter((q) => q[2] >= 0).map((q) => Math.hypot(q[0], q[1])));
      if (folga > melhor) { melhor = folga; alvoYaw = yaw; }
    }
    yaw = agora;
    fixo = performance.now() + ESPERA;
    mostrar(s);
  }
  function acerto(e) {
    const c = canvas.getBoundingClientRect(), x = e.clientX - c.left, y = e.clientY - c.top;
    const naTerra = Math.hypot(x - cx, y - cy) < R * RT;
    for (let i = posicoes.length - 1; i >= 0; i--) { // da frente para o fundo
      const p = posicoes[i];
      if (Math.hypot(p.x - x, p.y - y) < Math.max(p.r, 20) && (p.z >= 0 || !naTerra)) return p;
    }
    return null;
  }
  let arrastando = false, ultX = 0, moveu = 0;
  const onDown = (e) => {
    arrastando = true; ultX = e.clientX; moveu = 0;
    canvas.classList.add("arrastando");
    canvas.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    if (arrastando) {
      const dx = e.clientX - ultX;
      ultX = e.clientX; moveu += Math.abs(dx);
      if (moveu >= 6) alvoYaw = null;
      yaw += dx * 0.006;
      return;
    }
    if (e.pointerType === "touch") return;
    const h = acerto(e);
    sobre = !!h;
    canvas.classList.toggle("sobre", sobre);
    if (alvoYaw !== null || (!h && fixo)) return; // a escolha continua enquanto o anel gira ou o ponteiro anda até ela
    if (h && h.s !== ativo) fixo = 0;
    mostrar(h && h.s);
  };
  const soltar = () => { arrastando = false; canvas.classList.remove("arrastando"); };
  const onUp = (e) => {
    if (!arrastando) return;
    soltar();
    if (moveu >= 6) return;
    const h = acerto(e);
    if (!h) { fixo = 0; alvoYaw = null; mostrar(null); return; }
    const abrir = e.pointerType === "touch" ? h.s === ativo : h.z >= 0;
    if (abrir) { if (opts.onPick) opts.onPick(h.s); } else trazer(h.s);
  };
  const onLeave = () => { sobre = false; if (!arrastando && !fixo) mostrar(null); };
  const eventos = { pointerdown: onDown, pointermove: onMove, pointerup: onUp, pointercancel: soltar, pointerleave: onLeave };
  Object.entries(eventos).forEach(([nome, fn]) => canvas.addEventListener(nome, fn));
  window.addEventListener("resize", medir);
  medir();
  // só desenha enquanto a esfera está na tela
  const ligar = (sim) => {
    cancelAnimationFrame(raf); raf = 0; antes = 0;
    if (sim) raf = requestAnimationFrame(quadro);
  };
  const vista = window.IntersectionObserver ? new IntersectionObserver((l) => ligar(l[l.length - 1].isIntersecting)) : null;
  if (vista) vista.observe(canvas); else ligar(true);

  return {
    destroy() {
      if (vista) vista.disconnect();
      ligar(false);
      window.removeEventListener("resize", medir);
      Object.entries(eventos).forEach(([nome, fn]) => canvas.removeEventListener(nome, fn));
    },
  };
  }

  window.MythosArmillary = { init };
})();
