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

  // ---- procedural world texture (no external image download needed) ----
  // Sober, line-art rendering in the site's own palette: dark ground, thin
  // copper coastlines, faint graticule, small-caps continent labels.
  function buildEarthTexture(fontReady) {
    const w = 2048, h = 1024;
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext("2d");
    const C = themeColors();

    // ground
    const ocean = ctx.createLinearGradient(0, 0, 0, h);
    ocean.addColorStop(0, C.ocean1);
    ocean.addColorStop(0.5, C.ocean0);
    ocean.addColorStop(1, C.ocean1);
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, w, h);

    // lat/lon graticule — sparse and faint
    ctx.strokeStyle = C.graticule;
    ctx.lineWidth = 1;
    for (let lon = -180; lon <= 180; lon += 30) {
      const x = ((lon + 180) / 360) * w;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      const y = ((90 - lat) / 180) * h;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    const equatorY = h / 2;
    ctx.strokeStyle = C.graticule;
    ctx.beginPath(); ctx.moveTo(0, equatorY); ctx.lineTo(w, equatorY); ctx.stroke();

    // continent / country silhouettes — coastline strokes over a subtle fill
    // coordinates in [lon(-180..180), lat(-90..90)], deliberately simplified
    function project(lon, lat) {
      return [((lon + 180) / 360) * w, ((90 - lat) / 180) * h];
    }
    function landmass(points) {
      ctx.beginPath();
      points.forEach(([lon, lat], i) => {
        const [x, y] = project(lon, lat);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = C.land;
      ctx.fill();
      ctx.strokeStyle = C.landLine;
      ctx.lineWidth = 1.6;
      ctx.globalAlpha = 0.55;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    // a few internal borders drawn as plain strokes, for a "país" outline feel
    function borderLine(points) {
      ctx.beginPath();
      points.forEach(([lon, lat], i) => {
        const [x, y] = project(lon, lat);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = C.landLine;
      ctx.lineWidth = 0.75;
      ctx.globalAlpha = 0.28;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // North America
    landmass([[-165,68],[-150,70],[-130,70],[-95,68],[-80,50],[-70,45],[-65,42],
      [-75,30],[-82,25],[-97,18],[-105,20],[-117,32],[-124,40],[-124,49],
      [-130,55],[-140,60],[-155,60],[-165,60]]);
    borderLine([[-105,20],[-105,49]]); // rough US/Canada + Mexico divide
    // Greenland
    landmass([[-55,83],[-20,82],[-20,70],[-45,60],[-55,65]]);
    // South America
    landmass([[-80,12],[-77,5],[-70,-4],[-70,-18],[-72,-30],[-70,-45],[-68,-55],
      [-63,-55],[-58,-38],[-48,-25],[-40,-10],[-50,0],[-60,5],[-70,10]]);
    borderLine([[-70,-18],[-58,-18],[-58,-38]]); // Brazil/Argentina rough divide
    // Africa
    landmass([[-17,15],[-5,5],[8,4],[10,-5],[13,-15],[18,-28],[20,-35],[32,-30],
      [40,-15],[42,-2],[48,10],[42,15],[38,18],[32,25],[25,32],[10,37],
      [-6,35],[-10,30],[-17,25]]);
    borderLine([[20,25],[20,-35]]); // rough west/east divide
    // Europe
    landmass([[-10,44],[-9,36],[3,38],[15,38],[19,42],[27,42],[30,46],[28,52],
      [22,55],[12,55],[5,52],[-2,50],[-8,48],[-10,44]]);
    borderLine([[2,42],[2,55]]);
    // Scandinavia
    landmass([[5,58],[10,63],[20,70],[28,70],[24,60],[13,55],[8,57]]);
    // Asia (broad landmass)
    landmass([[27,42],[40,40],[55,40],[68,38],[78,32],[88,28],[92,22],[100,22],
      [105,10],[110,5],[103,2],[97,15],[92,18],[80,18],[70,25],[60,30],
      [50,38],[40,44],[30,46]]);
    borderLine([[68,38],[68,8]]); // rough Middle East/South Asia divide
    borderLine([[97,42],[97,10]]); // rough South/East Asia divide
    // Siberia / North Asia
    landmass([[55,50],[65,55],[85,60],[110,65],[140,68],[160,65],[170,66],
      [150,55],[130,48],[110,45],[90,48],[70,50]]);
    // India
    landmass([[68,24],[73,20],[76,12],[80,9],[85,15],[88,22],[80,28],[72,26]]);
    // China / East Asia
    landmass([[98,25],[105,22],[115,22],[122,30],[123,35],[128,40],[120,42],
      [110,40],[100,35],[95,30]]);
    // SE Asia islands
    landmass([[95,15],[102,12],[105,5],[112,2],[118,5],[110,10],[100,15]]);
    // Japan
    landmass([[130,32],[133,35],[139,36],[141,40],[143,44],[140,45],[135,38],[131,34]]);
    // Australia
    landmass([[113,-22],[123,-17],[133,-12],[142,-11],[148,-19],[153,-27],
      [150,-35],[140,-38],[130,-32],[115,-33],[113,-25]]);
    // Britain/Ireland
    landmass([[-8,52],[-6,55],[-3,58],[0,53],[-5,50]]);

    // continent name labels — small caps, letter-spaced, muted
    function label(text, lon, lat, size) {
      const [x, y] = project(lon, lat);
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

    // sphere with procedural, sober earth texture (matte, no gloss)
    const fontReady = document.fonts && document.fonts.check('16px "Playfair Display"');
    const earthTexture = new THREE.CanvasTexture(buildEarthTexture(fontReady));
    earthTexture.anisotropy = 4;
    const sphereGeo = new THREE.SphereGeometry(R, 64, 64);
    const sphereMat = new THREE.MeshLambertMaterial({ map: earthTexture });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(sphere);

    // redraw with the web font once it finishes loading, for crisp labels
    if (document.fonts && !fontReady) {
      document.fonts.load('16px "Playfair Display"').then(() => {
        sphereMat.map = new THREE.CanvasTexture(buildEarthTexture(true));
        sphereMat.map.anisotropy = 4;
        sphereMat.needsUpdate = true;
      }).catch(() => {});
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
