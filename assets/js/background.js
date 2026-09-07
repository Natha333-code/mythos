/*
 * Fundo generativo do site: substitui a figura de anjo do mockup original por
 * um motivo geométrico celeste (astrolábio/mandala) + campo de estrelas sutil.
 * Tudo desenhado em runtime (SVG + canvas), sem imagens externas.
 */
(function () {
  "use strict";

  function buildMotifSVG() {
    const NS = "http://www.w3.org/2000/svg";
    const size = 1000;
    const cx = size / 2, cy = size / 2;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${size} ${size}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");

    const defs = document.createElementNS(NS, "defs");
    const grad = document.createElementNS(NS, "radialGradient");
    grad.setAttribute("id", "motifFade");
    grad.innerHTML =
      '<stop offset="0%" stop-color="#e2a06c" stop-opacity="0.9"/>' +
      '<stop offset="55%" stop-color="#c9793f" stop-opacity="0.5"/>' +
      '<stop offset="100%" stop-color="#c9793f" stop-opacity="0"/>';
    defs.appendChild(grad);
    svg.appendChild(defs);

    const g = document.createElementNS(NS, "g");
    g.setAttribute("id", "motifRotor");
    g.setAttribute("transform-origin", `${cx}px ${cy}px`);
    svg.appendChild(g);

    function ring(r, dash, width, opacity) {
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", cx); c.setAttribute("cy", cy); c.setAttribute("r", r);
      c.setAttribute("fill", "none");
      c.setAttribute("stroke", "url(#motifFade)");
      c.setAttribute("stroke-width", width);
      c.setAttribute("opacity", opacity);
      if (dash) c.setAttribute("stroke-dasharray", dash);
      g.appendChild(c);
    }
    ring(430, null, 1, 0.5);
    ring(370, "2 14", 1, 0.7);
    ring(300, null, 1, 0.35);
    ring(230, "1 8", 1, 0.6);

    // radiating spokes
    const spokes = 24;
    for (let i = 0; i < spokes; i++) {
      const a = (i / spokes) * Math.PI * 2;
      const inner = 230, outer = i % 3 === 0 ? 430 : 300;
      const line = document.createElementNS(NS, "line");
      line.setAttribute("x1", cx + Math.cos(a) * inner);
      line.setAttribute("y1", cy + Math.sin(a) * inner);
      line.setAttribute("x2", cx + Math.cos(a) * outer);
      line.setAttribute("y2", cy + Math.sin(a) * outer);
      line.setAttribute("stroke", "#c9793f");
      line.setAttribute("stroke-width", "1");
      line.setAttribute("opacity", i % 3 === 0 ? 0.5 : 0.22);
      g.appendChild(line);
    }

    // nodes at intersections (small stars)
    const nodeCounts = [12, 8, 16];
    const nodeRadii = [430, 370, 300];
    nodeCounts.forEach((count, idx) => {
      const r = nodeRadii[idx];
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + idx;
        const cxp = cx + Math.cos(a) * r;
        const cyp = cy + Math.sin(a) * r;
        const dot = document.createElementNS(NS, "circle");
        dot.setAttribute("cx", cxp); dot.setAttribute("cy", cyp);
        dot.setAttribute("r", idx === 0 ? 3.2 : 2);
        dot.setAttribute("fill", "#e2a06c");
        dot.setAttribute("opacity", 0.6);
        g.appendChild(dot);
      }
    });

    // inner sunburst core (stands in for the old figure, but abstract/celestial)
    const core = document.createElementNS(NS, "g");
    const rays = 16;
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * Math.PI * 2;
      const path = document.createElementNS(NS, "line");
      path.setAttribute("x1", cx + Math.cos(a) * 40);
      path.setAttribute("y1", cy + Math.sin(a) * 40);
      path.setAttribute("x2", cx + Math.cos(a) * 150);
      path.setAttribute("y2", cy + Math.sin(a) * 150);
      path.setAttribute("stroke", "#e2a06c");
      path.setAttribute("stroke-width", "0.75");
      path.setAttribute("opacity", 0.3);
      core.appendChild(path);
    }
    const centerCircle = document.createElementNS(NS, "circle");
    centerCircle.setAttribute("cx", cx); centerCircle.setAttribute("cy", cy);
    centerCircle.setAttribute("r", 38);
    centerCircle.setAttribute("fill", "none");
    centerCircle.setAttribute("stroke", "#e2a06c");
    centerCircle.setAttribute("stroke-width", 1.2);
    centerCircle.setAttribute("opacity", 0.55);
    core.appendChild(centerCircle);
    g.appendChild(core);

    return svg;
  }

  function mountMotif() {
    const host = document.getElementById("bg-motif");
    if (!host || host.dataset.mounted) return;
    host.dataset.mounted = "1";
    host.appendChild(buildMotifSVG());

    let angle = 0;
    let raf;
    function spin() {
      angle += 0.015;
      const rotor = document.getElementById("motifRotor");
      if (rotor) rotor.setAttribute("transform", `rotate(${angle})`);
      raf = requestAnimationFrame(spin);
    }
    spin();
  }

  function mountStars() {
    const canvas = document.getElementById("bg-stars");
    if (!canvas || canvas.dataset.mounted) return;
    canvas.dataset.mounted = "1";
    const ctx = canvas.getContext("2d");
    let w, h, stars;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * DPR; canvas.height = h * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const count = Math.round((w * h) / 9000);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.2 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.6 + 0.2,
        drift: (Math.random() - 0.5) * 0.06,
      }));
    }

    let t = 0;
    function tick() {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        s.y += s.drift;
        if (s.y < 0) s.y = h; if (s.y > h) s.y = 0;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243,235,228,${twinkle * 0.6})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    resize();
    tick();
  }

  function setHeroVisibility() {
    const motif = document.getElementById("bg-motif");
    if (!motif) return;
    const onHome = location.hash === "" || location.hash === "#/" || location.hash === "#";
    motif.classList.toggle("hero-visible", onHome);
  }

  document.addEventListener("DOMContentLoaded", () => {
    mountMotif();
    mountStars();
    setHeroVisibility();
  });
  window.addEventListener("hashchange", setHeroVisibility);
})();
