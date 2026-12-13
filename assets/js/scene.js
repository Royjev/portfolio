// WebGL: fixed star field + interactive 3D MEP model in the hero (Three.js from CDN).
// If WebGL or the CDN fails, the old pure-SVG model (mep-model.js) is used instead.
const stage = document.getElementById('stage');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = matchMedia('(max-width: 700px)').matches;

function fallback() {
  if (!stage) return;
  stage.querySelector('canvas')?.remove();
  stage.querySelector('svg#model').hidden = false;
  const s = document.createElement('script'); s.src = 'assets/js/mep-model.js'; document.body.appendChild(s);
}

try {
  const THREE = await import('three');
  const dpr = Math.min(devicePixelRatio, mobile ? 1.5 : 2);

  // ---------- Star field (fixed background) ----------
  const sc = document.getElementById('stars');
  if (sc) {
    const r = new THREE.WebGLRenderer({ canvas: sc, alpha: true, antialias: false });
    r.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    const scn = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, 1, .1, 10); cam.position.z = 1;
    const N = mobile ? 900 : 1800, a = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const u = Math.random(), v = Math.random(), th = 2 * Math.PI * u, ph = Math.acos(2 * v - 1), rad = 1.2 * Math.cbrt(Math.random());
      a[i * 3] = rad * Math.sin(ph) * Math.cos(th); a[i * 3 + 1] = rad * Math.sin(ph) * Math.sin(th); a[i * 3 + 2] = rad * Math.cos(ph);
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(a, 3));
    const cv = document.createElement('canvas'); cv.width = cv.height = 32; const cx = cv.getContext('2d');
    const gr = cx.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, '#fff'); gr.addColorStop(1, '#0000'); cx.fillStyle = gr; cx.fillRect(0, 0, 32, 32);
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x9fd0ff, map: new THREE.CanvasTexture(cv), size: .006, sizeAttenuation: true, transparent: true, opacity: .75, depthWrite: false }));
    pts.rotation.z = Math.PI / 4; scn.add(pts);
    let mx = 0, my = 0, sy = 0;
    addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    addEventListener('scroll', () => sy = scrollY, { passive: true });
    const size = () => { r.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
    size(); addEventListener('resize', size);
    let t0 = performance.now();
    const loop = t => {
      const dt = Math.min((t - t0) / 1000, .05); t0 = t;
      pts.rotation.x -= dt / 10; pts.rotation.y -= dt / 15;
      cam.position.x += (mx * .08 - cam.position.x) * .03; cam.position.y += (-my * .08 - sy * 0.00004 - cam.position.y) * .03;
      r.render(scn, cam); if (!still) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  if (!stage) throw 0;
  const canvas = stage.querySelector('canvas'), labelsEl = document.getElementById('labels'), tip = document.getElementById('tip');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(dpr);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(32, 1, .1, 100);

  scene.add(new THREE.HemisphereLight(0xbcd8ff, 0x0b1220, 1.1));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(5, 9, 6); scene.add(sun);
  [[0xff5a4f, 4, 2, 4], [0x3fd095, -4, 1, 3], [0x48b4f0, 0, 4, -4]].forEach(([c, x, y, z]) => { const l = new THREE.PointLight(c, 18, 14); l.position.set(x, y, z); scene.add(l); });

  const model = new THREE.Group(); model.position.y = -1.7; scene.add(model);
  const rig = new THREE.Group(); rig.add(model); scene.add(rig);
  // model coords (x, y, z) -> three (x, z, y)
  const V = (x, y, z) => new THREE.Vector3(x, z, y);

  const SYS = {
    fire: { color: 0xff5a4f, name: ['Fire protection', 'PCCC'] },
    plumb: { color: 0x3fd095, name: ['Plumbing', 'Cấp thoát nước'] },
    hvac: { color: 0x48b4f0, name: ['HVAC duct', 'Ống gió HVAC'] },
    elec: { color: 0xffc52e, name: ['Cable tray', 'Máng cáp'] }
  };
  const g = {}, flows = [];
  for (const k in SYS) { g[k] = new THREE.Group(); g[k].userData.sys = k; model.add(g[k]); }
  const mat = (k, o = {}) => { const m = new THREE.MeshStandardMaterial({ color: SYS[k].color, metalness: .35, roughness: .35, emissive: SYS[k].color, emissiveIntensity: .12, ...o }); m.userData.base = m.emissiveIntensity; return m; };

  const up = new THREE.Vector3(0, 1, 0);
  function tube(k, pts, rad, flow) {
    const m = mat(k), grp = g[k], P = pts.map(p => V(...p));
    P.forEach((p, i) => {
      const s = new THREE.Mesh(new THREE.SphereGeometry(rad * 1.02, 14, 10), m); s.position.copy(p); grp.add(s);
      if (!i) return;
      const a = P[i - 1], d = p.clone().sub(a), len = d.length();
      const c = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len, 14, 1), m);
      c.position.copy(a).addScaledVector(d, .5); c.quaternion.setFromUnitVectors(up, d.normalize()); grp.add(c);
    });
    if (flow) {
      const tot = P.reduce((s, p, i) => i ? s + p.distanceTo(P[i - 1]) : 0, 0);
      const dots = [0, 1, 2, 3, 4].map(n => { const d = new THREE.Mesh(new THREE.SphereGeometry(rad * .55, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); grp.add(d); return { d, o: n / 5 }; });
      flows.push({ P, tot, dots });
    }
  }
  const flowAt = (f, u) => { let s = (u % 1) * f.tot; for (let i = 1; i < f.P.length; i++) { const L = f.P[i].distanceTo(f.P[i - 1]); if (s <= L) return f.P[i - 1].clone().lerp(f.P[i], s / L); s -= L; } return f.P.at(-1); };

  function box(k, x0, x1, y0, y1, z0, z1, op = .38) {
    const geo = new THREE.BoxGeometry(x1 - x0, z1 - z0, y1 - y0);
    const m = new THREE.Mesh(geo, mat(k, { transparent: true, opacity: op, roughness: .2 }));
    m.position.set((x0 + x1) / 2, (z0 + z1) / 2, (y0 + y1) / 2); g[k].add(m);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: SYS[k].color })); e.position.copy(m.position); g[k].add(e);
  }
  const rod = (k, a, b, r = .025) => {
    const A = V(...a), B = V(...b), d = B.clone().sub(A);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 8), mat(k)); c.position.copy(A).addScaledVector(d, .5); c.quaternion.setFromUnitVectors(up, d.normalize()); g[k].add(c);
  };

  // Plumbing
  [0, .35].forEach(d => tube('plumb', [[-2.8 + d, -2.8, 0], [-2.8 + d, -2.8, 2.6 - d], [-2.8 + d, 2.2, 2.6 - d], [-1.6, 2.2, 2.6 - d], [-1.6, 2.2, .8]], .09, true));
  // Cable tray
  rod('elec', [-3, 1, 2.2], [3, 1, 2.2]); rod('elec', [-3, 1.5, 2.2], [3, 1.5, 2.2]);
  for (let x = -3; x <= 3.01; x += .4) rod('elec', [x, 1, 2.2], [x, 1.5, 2.2], .015);
  tube('elec', [[1.4, 1.25, 2.2], [1.4, 3, 2.2], [1.4, 3, 1]], .06);
  // HVAC
  box('hvac', -2.4, 2.8, -1.2, -.4, 2.7, 3.15);
  [-1.4, .4, 2].forEach(x => { box('hvac', x, x + .5, -.4, .3, 2.8, 3.05); box('hvac', x - .05, x + .55, .3, .8, 2.65, 2.75, .55); });
  // Fire
  tube('fire', [[2.6, -2.8, 0], [2.6, -2.8, 3.3], [2.6, 2.6, 3.3]], .11, true);
  [-1.9, .2, 2.3].forEach(y => {
    tube('fire', [[2.6, y, 3.3], [-2, y, 3.3]], .06, true);
    [-1.6, 0, 1.6].forEach(x => { rod('fire', [x, y, 3.3], [x, y, 2.95], .03); const s = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), mat('fire', { emissiveIntensity: .6 })); s.position.copy(V(x, y, 2.95)); g.fire.add(s); });
  });

  // Floor grid + columns
  const base = new THREE.Group(); model.add(base);
  const grid = new THREE.GridHelper(6, 6, 0x3a4858, 0x26323f); grid.position.y = 0; base.add(grid);
  const colM = new THREE.MeshStandardMaterial({ color: 0x5a6b7d, metalness: .2, roughness: .6, transparent: true, opacity: .75 });
  [[-3, -3], [3, -3], [-3, 3], [3, 3]].forEach(([x, y]) => { const c = new THREE.Mesh(new THREE.BoxGeometry(.14, 3.4, .14), colM); c.position.set(x, 1.7, y); base.add(c); });
  const slab = new THREE.Mesh(new THREE.BoxGeometry(6.2, .06, 6.2), new THREE.MeshStandardMaterial({ color: 0x101a28, transparent: true, opacity: .8 })); slab.position.y = -.04; base.add(slab);

  // HTML tags projected from 3D
  const tags = [['fire', [2.6, 1.2, 3.3], 'FP DN100'], ['hvac', [-2, -.8, 3.15], 'SA 600x350'], ['plumb', [-2.8, 0, 2.6], 'CW DN50'], ['elec', [2.4, 1.5, 2.2], 'TRAY 300x100']].map(([k, p, t]) => {
    const el = document.createElement('div'); el.className = 'lbl'; el.textContent = t; el.style.setProperty('--c', '#' + SYS[k].color.toString(16)); el.hidden = true; labelsEl.appendChild(el);
    return { k, el, v: V(...p) };
  });
  let showTags = false;
  document.querySelector('.tools .tag').onclick = e => { showTags = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', showTags); };
  document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
    const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); g[b.dataset.s].visible = on;
  });

  // Size / camera
  let W = 1, H = 1;
  const fit = () => {
    W = stage.clientWidth; H = stage.clientHeight; renderer.setSize(W, H, false);
    cam.aspect = W / H; cam.position.set(0, 0, 0); cam.updateProjectionMatrix();
    const d = 13.5 * Math.max(1, 1.15 / cam.aspect); cam.position.set(0, 3.2, d); cam.lookAt(0, .2, 0);
  };
  new ResizeObserver(fit).observe(stage); fit();

  // Interaction
  let ry = -.6, rx = .08, vy = .0035, drag = null, hold = 0, seen = true, hover = null;
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), lang = () => document.documentElement.lang === 'vi' ? 1 : 0;
  new IntersectionObserver(e => seen = e[0].isIntersecting).observe(stage);
  stage.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; stage.setPointerCapture(e.pointerId); vy = 0; });
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    if (drag) { vy = (e.clientX - drag.x) * .008; ry += vy; rx = Math.max(-.35, Math.min(.6, rx + (e.clientY - drag.y) * .004)); drag.x = e.clientX; drag.y = e.clientY; }
    else if (e.pointerType === 'mouse') pick();
  });
  const end = () => { drag = null; hold = performance.now() + 2500; };
  stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
  stage.addEventListener('pointerleave', () => { hover = null; tip.hidden = true; });
  function pick() {
    ray.setFromCamera(ptr, cam);
    const hit = ray.intersectObjects(Object.values(g).filter(o => o.visible), true)[0];
    let k = null; if (hit) { let o = hit.object; while (o && !o.userData.sys) o = o.parent; k = o?.userData.sys || null; }
    hover = k;
    if (k) { tip.hidden = false; tip.innerHTML = `<b style="--c:#${SYS[k].color.toString(16)}">${SYS[k].name[lang()]}</b>`; } else tip.hidden = true;
  }

  // Intro: systems rise from the floor, one after another
  const order = ['plumb', 'elec', 'hvac', 'fire'], t0 = performance.now();
  if (!still) order.forEach(k => g[k].scale.y = .001);

  const tmp = new THREE.Vector3();
  const frame = t => {
    if (seen || still) {
      if (!drag && t > hold) { vy += (.0035 - vy) * .03; ry += vy; }
      else if (drag) { /* velocity applied in move */ }
      rig.rotation.y = ry; rig.rotation.x = rx;
      order.forEach((k, i) => { if (!still) { const p = Math.min(1, Math.max(0, (t - t0 - 300 - i * 350) / 900)); g[k].scale.y = Math.max(.001, 1 - Math.pow(1 - p, 3)); } });
      flows.forEach(f => f.dots.forEach(o => o.d.position.copy(flowAt(f, o.o + t / 4500))));
      for (const k in g) g[k].traverse(o => { if (o.material && o.material.emissive) o.material.emissiveIntensity = o.material.userData.base + (k === hover ? .45 : 0); });
      tags.forEach(l => {
        l.el.hidden = !showTags || !g[l.k].visible; if (l.el.hidden) return;
        tmp.copy(l.v); model.localToWorld(tmp); tmp.project(cam);
        l.el.style.transform = `translate(${(tmp.x * .5 + .5) * W + 10}px,${(-tmp.y * .5 + .5) * H - 24}px)`;
      });
      renderer.render(scene, cam);
    }
    if (!still) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
} catch (e) {
  console.warn('3D unavailable, using SVG fallback', e);
  fallback();
}
