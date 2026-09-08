/*
 * Globo terrestre 3D interativo (substitui o mapa-múndi de pontos do mockup).
 * Renderizado com Three.js: esfera com contornos de continentes e nomes,
 * na própria paleta sóbria do site, com pinos discretos (anel + ponto, sem halo).
 * Arraste para girar, ctrl+scroll para aproximar, clique num pino para
 * abrir a mitologia correspondente.
 */
(function () {
  "use strict";

  function latLonToVec3(lat, lon, radius) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    return new THREE.Vector3(
      -radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta)
    );
  }

  // reads the site's own design tokens so the globe matches the page exactly
  function themeColors() {
    const s = getComputedStyle(document.documentElement);
    const v = (name, fallback) => (s.getPropertyValue(name).trim() || fallback);
    return {
      ocean0: v("--bg-950", "#0c0908"),
      ocean1: v("--bg-900", "#14100e"),
      land: v("--bg-800", "#241d19"),
      landLine: v("--accent", "#c9793f"),
      graticule: v("--border", "rgba(230,200,175,0.12)"),
      label: v("--text-secondary", "#b7a89d"),
    };
  }

  // ---- real-world coastlines & borders (Natural Earth via world-atlas) ----
  // Fetched once and cached; d3-geo projects it exactly like a normal D3 map,
  // just onto a canvas that becomes the sphere's texture.
  const WORLD_ATLAS_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";
  let worldTopologyPromise = null;
  function loadWorldTopology() {
    if (!worldTopologyPromise) {
      worldTopologyPromise = fetch(WORLD_ATLAS_URL).then((r) => r.json());
    }
    return worldTopologyPromise;
  }

  // Sober, line-art rendering in the site's own palette: dark ground, real
  // coastlines and country borders, faint graticule, small-caps continent labels.
  function buildEarthTexture(topology, fontReady) {
    const w = 2048, h = 1024;
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext("2d");
    const C = themeColors();

    const projection = d3.geoEquirectangular().fitSize([w, h], { type: "Sphere" });
    const path = d3.geoPath(projection, ctx);

    // ground
    const ocean = ctx.createLinearGradient(0, 0, 0, h);
    ocean.addColorStop(0, C.ocean1);
    ocean.addColorStop(0.5, C.ocean0);
    ocean.addColorStop(1, C.ocean1);
    ctx.beginPath(); path({ type: "Sphere" });
    ctx.fillStyle = ocean;
    ctx.fill();

    // lat/lon graticule — sparse and faint
    ctx.beginPath();
    path(d3.geoGraticule().step([30, 30])());
    ctx.strokeStyle = C.graticule;
    ctx.lineWidth = 1;
    ctx.stroke();

    if (topology && topology.objects) {
      const land = topojson.feature(topology, topology.objects.land);
      const borders = topojson.mesh(topology, topology.objects.countries, (a, b) => a !== b);

      // landmass fill + true coastline
      ctx.beginPath(); path(land);
      ctx.fillStyle = C.land;
      ctx.fill();
      ctx.strokeStyle = C.landLine;
      ctx.lineWidth = 1.1;
      ctx.globalAlpha = 0.6;
      ctx.stroke();
      ctx.globalAlpha = 1;

      // real political borders between countries
      ctx.beginPath(); path(borders);
      ctx.strokeStyle = C.landLine;
      ctx.lineWidth = 0.5;
      ctx.globalAlpha = 0.32;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // continent name labels — small caps, letter-spaced, muted
    function label(text, lon, lat, size) {
      const [x, y] = projection([lon, lat]);
      ctx.save();
      ctx.font = `${size}px ${fontReady ? '"Playfair Display", ' : ""}Georgia, serif`;
      ctx.fillStyle = C.label;
      ctx.globalAlpha = 0.85;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      // manual letter-spacing
      const spaced = text.toUpperCase().split("").join(String.fromCharCode(0x2009));
      ctx.fillText(spaced, x, y);
      ctx.restore();
    }
    label("América do Norte", -100, 48, 15);
    label("América do Sul", -62, -16, 15);
    label("Europa", 18, 56, 14);
    label("África", 20, 4, 15);
    label("Ásia", 88, 50, 16);
    label("Oceania", 135, -27, 14);

    return canvas;
  }

  // crisp ring + solid center — no soft halo
  function buildPinSprite(color) {
    const size = 128, c = size / 2;
    const canvas = document.createElement("canvas");
    canvas.width = size; canvas.height = size;
    const ctx = canvas.getContext("2d");

    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.arc(c, c, size * 0.34, 0, Math.PI * 2);
    ctx.stroke();

    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.arc(c, c, size * 0.44, 0, Math.PI * 2);
    ctx.stroke();

    ctx.globalAlpha = 1;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(c, c, size * 0.1, 0, Math.PI * 2);
    ctx.fill();

    return new THREE.CanvasTexture(canvas);
  }

  function initGlobe(container, points, onSelect) {
    if (!window.THREE) return null;
    const hasGeoLibs = !!(window.d3 && window.d3.geoPath && window.topojson);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 6.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.id = "globe-canvas";
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const R = 2.2;

    // sphere with real coastlines/borders in the site's sober palette (matte, no gloss)
    let destroyed = false;
    let worldTopology = null;
    let fontReady = !!(document.fonts && document.fonts.check('16px "Playfair Display"'));

    const C = themeColors();
    const sphereGeo = new THREE.SphereGeometry(R, 64, 64);
    const sphereMat = hasGeoLibs
      ? new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(buildEarthTexture(null, fontReady)) })
      : new THREE.MeshLambertMaterial({ color: new THREE.Color(C.ocean0) });
    if (sphereMat.map) sphereMat.map.anisotropy = 4;
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(sphere);

    function redrawTexture() {
      if (destroyed || !hasGeoLibs) return;
      sphereMat.map = new THREE.CanvasTexture(buildEarthTexture(worldTopology, fontReady));
      sphereMat.map.anisotropy = 4;
      sphereMat.needsUpdate = true;
    }

    if (hasGeoLibs) {
      // fill in real coastlines/borders once the (cached) world data arrives
      loadWorldTopology().then((topo) => {
        worldTopology = topo;
        redrawTexture();
      }).catch(() => {});

      // redraw with the web font once it finishes loading, for crisp labels
      if (document.fonts && !fontReady) {
        document.fonts.load('16px "Playfair Display"').then(() => {
          fontReady = true;
          redrawTexture();
        }).catch(() => {});
      }
    }

    // very subtle atmosphere glow (backside shell), toned down for a sober look
    const atmoGeo = new THREE.SphereGeometry(R * 1.03, 48, 48);
    const atmoMat = new THREE.ShaderMaterial({
      uniforms: { glowColor: { value: new THREE.Color(0xc9793f) } },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        varying vec3 vNormal;
        uniform vec3 glowColor;
        void main() {
          float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
          gl_FragColor = vec4(glowColor, intensity * 0.22);
        }`,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
    });
    globeGroup.add(new THREE.Mesh(atmoGeo, atmoMat));

    // lights — soft and neutral, matte matches the site's sober palette
    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const key = new THREE.DirectionalLight(0xf3ebe4, 0.65);
    key.position.set(4, 3, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xc9793f, 0.18);
    rim.position.set(-5, -2, -3);
    scene.add(rim);

    // pins — a crisp ring + dot per tradition, no soft halo
    const pinMeshes = [];
    const spriteCache = {};
    points.forEach((p) => {
      const pos = latLonToVec3(p.lat, p.lon, R * 1.012);
      if (!spriteCache[p.color]) spriteCache[p.color] = buildPinSprite(p.color);
      const material = new THREE.SpriteMaterial({ map: spriteCache[p.color], transparent: true, depthWrite: false, sizeAttenuation: true });
      const sprite = new THREE.Sprite(material);
      sprite.position.copy(pos);
      sprite.scale.set(0.16, 0.16, 1);
      sprite.userData = p;
      globeGroup.add(sprite);
      pinMeshes.push(sprite);
    });

    // initial orientation: face the Atlantic-ish so several pins are visible
    globeGroup.rotation.y = -1.1;
    globeGroup.rotation.x = 0.15;

    // ---- interaction: drag to rotate, wheel to zoom, click to select ----
    let dragging = false, lastX = 0, lastY = 0, totalMove = 0;
    let velX = 0.0009, velY = 0;
    let userInteracted = false;
    let idleTimer = null;

    const raycaster = new THREE.Raycaster();
    raycaster.params.Sprite = { threshold: 0.16 };
    const mouseNDC = new THREE.Vector2();

    function setIdleTimer() {
      userInteracted = true;
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => { userInteracted = false; }, 3200);
    }

    function pointerPos(e) {
      const rect = container.getBoundingClientRect();
      const touch = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
      const cx = touch ? touch.clientX : e.clientX;
      const cy = touch ? touch.clientY : e.clientY;
      return { x: cx - rect.left, y: cy - rect.top, rect };
    }

    function onDown(e) {
      dragging = true;
      totalMove = 0;
      const p = pointerPos(e);
      lastX = p.x; lastY = p.y;
      setIdleTimer();
    }
    function onMove(e) {
      if (!dragging) {
        hoverTest(e);
        return;
      }
      const p = pointerPos(e);
      const dx = p.x - lastX, dy = p.y - lastY;
      lastX = p.x; lastY = p.y;
      totalMove += Math.abs(dx) + Math.abs(dy);
      globeGroup.rotation.y += dx * 0.006;
      globeGroup.rotation.x += dy * 0.006;
      globeGroup.rotation.x = Math.max(-1.1, Math.min(1.1, globeGroup.rotation.x));
      velX = dx * 0.0004;
      velY = dy * 0.0004;
      setIdleTimer();
    }
    function onUp(e) {
      dragging = false;
      if (totalMove < 4) {
        velX = 0; velY = 0;
        checkClick(e);
      }
    }

    function hoverTest(e) {
      const p = pointerPos(e);
      mouseNDC.x = (p.x / p.rect.width) * 2 - 1;
      mouseNDC.y = -(p.y / p.rect.height) * 2 + 1;
      raycaster.setFromCamera(mouseNDC, camera);
      const hits = raycaster.intersectObjects(pinMeshes);
      if (hits.length) {
        container.style.cursor = "pointer";
        showTooltip(hits[0].object.userData, p);
      } else {
        container.style.cursor = dragging ? "grabbing" : "grab";
        hideTooltip();
      }
    }

    function checkClick(e) {
      const p = pointerPos(e);
      mouseNDC.x = (p.x / p.rect.width) * 2 - 1;
      mouseNDC.y = -(p.y / p.rect.height) * 2 + 1;
      raycaster.setFromCamera(mouseNDC, camera);
      const hits = raycaster.intersectObjects(pinMeshes);
      if (hits.length && onSelect) onSelect(hits[0].object.userData);
    }

    let tooltipEl = container.querySelector(".globe-tooltip");
    function showTooltip(data, p) {
      if (!tooltipEl) return;
      tooltipEl.innerHTML = `<div class="t-name" style="color:${data.color}">${data.name}</div><div class="t-region">${data.region}</div>`;
      tooltipEl.style.left = p.x + "px";
      tooltipEl.style.top = p.y + "px";
      tooltipEl.classList.add("visible");
    }
    function hideTooltip() { if (tooltipEl) tooltipEl.classList.remove("visible"); }

    container.addEventListener("mousedown", onDown);
    container.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    container.addEventListener("touchstart", (e) => { onDown(e); }, { passive: true });
    container.addEventListener("touchmove", (e) => { onMove(e); }, { passive: true });
    container.addEventListener("touchend", (e) => { onUp(e); });
    container.addEventListener("mouseleave", () => { hideTooltip(); });

    // Zoom only engages with Ctrl/Cmd+wheel (or pinch, which browsers report as
    // a ctrlKey wheel event) so plain scrolling over the globe still scrolls the page.
    let zoom = 6.4;
    container.addEventListener("wheel", (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      zoom += e.deltaY * 0.01;
      zoom = Math.max(3.6, Math.min(9, zoom));
      setIdleTimer();
    }, { passive: false });

    function resize() {
      const w = container.clientWidth, h = container.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    window.addEventListener("resize", resize);
    resize();

    let raf;
    function animate() {
      raf = requestAnimationFrame(animate);
      if (!dragging) {
        if (!userInteracted) {
          globeGroup.rotation.y += 0.0011;
        } else {
          globeGroup.rotation.y += velX;
          globeGroup.rotation.x += velY;
          velX *= 0.94; velY *= 0.94;
        }
      }
      camera.position.z += (zoom - camera.position.z) * 0.08;
      pinMeshes.forEach((s, i) => {
        const t = performance.now() * 0.0015 + i;
        s.scale.setScalar(0.16 + Math.sin(t) * 0.012);
      });
      renderer.render(scene, camera);
    }
    animate();

    return {
      destroy() {
        destroyed = true;
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
        window.removeEventListener("mouseup", onUp);
        renderer.dispose();
        if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      },
    };
  }

  window.MythosGlobe = { init: initGlobe };
})();
