/*
 * Globo terrestre 3D interativo (substitui o mapa-múndi de pontos do mockup).
 * Renderizado com Three.js: esfera com textura de continentes gerada em canvas,
 * grade de coordenadas, atmosfera sutil e pinos coloridos por mitologia.
 * Arraste para girar, use a roda do mouse para aproximar, clique num pino para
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

  // ---- procedural world texture (no external image download needed) ----
  function buildEarthTexture() {
    const w = 2048, h = 1024;
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext("2d");

    // ocean
    const ocean = ctx.createLinearGradient(0, 0, 0, h);
    ocean.addColorStop(0, "#0c2230");
    ocean.addColorStop(0.5, "#0a2b38");
    ocean.addColorStop(1, "#0c2230");
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, w, h);

    // lat/lon graticule
    ctx.strokeStyle = "rgba(120,170,180,0.10)";
    ctx.lineWidth = 1;
    for (let lon = -180; lon <= 180; lon += 20) {
      const x = ((lon + 180) / 360) * w;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let lat = -80; lat <= 80; lat += 20) {
      const y = ((90 - lat) / 180) * h;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // very simplified continent silhouettes, hand-placed polygons
    // coordinates in [lon(-180..180), lat(-90..90)]
    function project(lon, lat) {
      return [((lon + 180) / 360) * w, ((90 - lat) / 180) * h];
    }
    function blob(points, fill) {
      ctx.beginPath();
      points.forEach(([lon, lat], i) => {
        const [x, y] = project(lon, lat);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }

    const land = "#3a4a34";
    const landLight = "#46583e";

    // North America
    blob([[-165,68],[-150,70],[-130,70],[-95,68],[-80,50],[-70,45],[-65,42],
      [-75,30],[-82,25],[-97,18],[-105,20],[-117,32],[-124,40],[-124,49],
      [-130,55],[-140,60],[-155,60],[-165,60]], land);
    // Greenland
    blob([[-55,83],[-20,82],[-20,70],[-45,60],[-55,65]], landLight);
    // South America
    blob([[-80,12],[-77,5],[-70,-4],[-70,-18],[-72,-30],[-70,-45],[-68,-55],
      [-63,-55],[-58,-38],[-48,-25],[-40,-10],[-50,0],[-60,5],[-70,10]], land);
    // Africa
    blob([[-17,15],[-5,5],[8,4],[10,-5],[13,-15],[18,-28],[20,-35],[32,-30],
      [40,-15],[42,-2],[48,10],[42,15],[38,18],[32,25],[25,32],[10,37],
      [-6,35],[-10,30],[-17,25]], landLight);
    // Europe
    blob([[-10,44],[-9,36],[3,38],[15,38],[19,42],[27,42],[30,46],[28,52],
      [22,55],[12,55],[5,52],[-2,50],[-8,48],[-10,44]], land);
    // Scandinavia
    blob([[5,58],[10,63],[20,70],[28,70],[24,60],[13,55],[8,57]], landLight);
    // Asia (broad landmass)
    blob([[27,42],[40,40],[55,40],[68,38],[78,32],[88,28],[92,22],[100,22],
      [105,10],[110,5],[103,2],[97,15],[92,18],[80,18],[70,25],[60,30],
      [50,38],[40,44],[30,46]], land);
    // Siberia / North Asia
    blob([[55,50],[65,55],[85,60],[110,65],[140,68],[160,65],[170,66],
      [150,55],[130,48],[110,45],[90,48],[70,50]], landLight);
    // India
    blob([[68,24],[73,20],[76,12],[80,9],[85,15],[88,22],[80,28],[72,26]], land);
    // China / East Asia
    blob([[98,25],[105,22],[115,22],[122,30],[123,35],[128,40],[120,42],
      [110,40],[100,35],[95,30]], landLight);
    // SE Asia islands
    blob([[95,15],[102,12],[105,5],[112,2],[118,5],[110,10],[100,15]], land);
    // Japan
    blob([[130,32],[133,35],[139,36],[141,40],[143,44],[140,45],[135,38],[131,34]], landLight);
    // Australia
    blob([[113,-22],[123,-17],[133,-12],[142,-11],[148,-19],[153,-27],
      [150,-35],[140,-38],[130,-32],[115,-33],[113,-25]], land);
    // Britain/Ireland
    blob([[-8,52],[-6,55],[-3,58],[0,53],[-5,50]], land);

    // subtle noise / texture speckle
    for (let i = 0; i < 3000; i++) {
      const x = Math.random() * w, y = Math.random() * h;
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.02})`;
      ctx.fillRect(x, y, 1, 1);
    }

    return canvas;
  }

  function buildGlowSprite(color) {
    const size = 128;
    const canvas = document.createElement("canvas");
    canvas.width = size; canvas.height = size;
    const ctx = canvas.getContext("2d");
    const grad = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2);
    grad.addColorStop(0, color);
    grad.addColorStop(0.25, color);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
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

    // sphere with procedural earth texture
    const earthTexture = new THREE.CanvasTexture(buildEarthTexture());
    earthTexture.anisotropy = 4;
    const sphereGeo = new THREE.SphereGeometry(R, 64, 64);
    const sphereMat = new THREE.MeshPhongMaterial({
      map: earthTexture,
      shininess: 6,
      specular: new THREE.Color(0x1a2a30),
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(sphere);

    // atmosphere glow (backside shell)
    const atmoGeo = new THREE.SphereGeometry(R * 1.035, 48, 48);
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
          gl_FragColor = vec4(glowColor, intensity * 0.55);
        }`,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
    });
    globeGroup.add(new THREE.Mesh(atmoGeo, atmoMat));

    // thin wireframe shell for a "star-chart" feel
    const wireGeo = new THREE.SphereGeometry(R * 1.001, 24, 16);
    const wireMat = new THREE.MeshBasicMaterial({ color: 0xc9793f, wireframe: true, transparent: true, opacity: 0.06 });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.DirectionalLight(0xfff2e6, 1.1);
    key.position.set(4, 3, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xc9793f, 0.4);
    rim.position.set(-5, -2, -3);
    scene.add(rim);

    // pins
    const pinMeshes = [];
    const spriteCache = {};
    points.forEach((p) => {
      const pos = latLonToVec3(p.lat, p.lon, R * 1.012);
      if (!spriteCache[p.color]) spriteCache[p.color] = buildGlowSprite(p.color);
      const material = new THREE.SpriteMaterial({ map: spriteCache[p.color], transparent: true, depthWrite: false });
      const sprite = new THREE.Sprite(material);
      sprite.position.copy(pos);
      sprite.scale.set(0.34, 0.34, 1);
      sprite.userData = p;
      globeGroup.add(sprite);
      pinMeshes.push(sprite);

      const coreGeo = new THREE.SphereGeometry(0.028, 12, 12);
      const coreMat = new THREE.MeshBasicMaterial({ color: p.color });
      const core = new THREE.Mesh(coreGeo, coreMat);
      core.position.copy(pos);
      globeGroup.add(core);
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
    raycaster.params.Sprite = { threshold: 0.12 };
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
        const t = performance.now() * 0.002 + i;
        s.scale.setScalar(0.34 + Math.sin(t) * 0.03);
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
