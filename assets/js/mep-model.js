// Interactive isometric MEP model in the hero (pure SVG, no libraries)
(() => {
  const svg = document.getElementById('model'), NS = 'http://www.w3.org/2000/svg';
  let ang = 0;
  const R = []; // redraw callbacks

  const P = (x, y, z = 0) => {
    const c = Math.cos(ang), n = Math.sin(ang), u = x * c - y * n, v = x * n + y * c;
    return [300 + (u - v) * .866 * 42, 200 + (u + v) * .5 * 42 - z * 42];
  };
  const pts2 = p => p.map(q => P(...q).join()).join(' ');
  function el(p, n, a) { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; }
  const keep = (e, p) => { const f = () => e.setAttribute('points', pts2(p)); f(); R.push(f); return e; };
  const line = (g, p, c, w, flow) => {
    const e = keep(el(g, 'polyline', { fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }), p);
    if (flow) keep(el(g, 'polyline', { fill: 'none', 'stroke-width': 2, 'stroke-linecap': 'round', class: 'flow' }), p);
    return e;
  };
  const poly = (g, p, c, o) => keep(el(g, 'polygon', { fill: c, 'fill-opacity': o, stroke: c, 'stroke-width': 1.2 }), p);

  // Floor grid + columns
  const base = el(svg, 'g', {});
  for (let i = -3; i <= 3; i++) { line(base, [[i, -3, 0], [i, 3, 0]], '#3a4858', 1); line(base, [[-3, i, 0], [3, i, 0]], '#3a4858', 1); }
  [[-3, -3], [3, -3], [-3, 3], [3, 3]].forEach(([x, y]) => line(base, [[x, y, 0], [x, y, 3.4]], '#5a6b7d', 3));
  line(base, [[-3, 3, 3.4], [-3, -3, 3.4], [3, -3, 3.4]], '#5a6b7d', 1.5);

  const g = {};
  ['plumb', 'elec', 'hvac', 'fire'].forEach(k => g[k] = el(svg, 'g', {}));

  // Plumbing
  [0, .35].forEach(d => line(g.plumb, [[-2.8 + d, -2.8, 0], [-2.8 + d, -2.8, 2.6 - d], [-2.8 + d, 2.2, 2.6 - d], [-1.6, 2.2, 2.6 - d], [-1.6, 2.2, .8]], '#3fd095', 5, true));

  // Electrical tray
  line(g.elec, [[-3, 1, 2.2], [3, 1, 2.2]], '#ffc52e', 2.5);
  line(g.elec, [[-3, 1.5, 2.2], [3, 1.5, 2.2]], '#ffc52e', 2.5);
  for (let x = -3; x <= 3; x += .4) line(g.elec, [[x, 1, 2.2], [x, 1.5, 2.2]], '#ffc52e', 1.5);
  line(g.elec, [[1.4, 1.25, 2.2], [1.4, 3, 2.2], [1.4, 3, 1]], '#ffc52e', 3);

  // HVAC duct
  function box(x0, x1, y0, y1, z0, z1) {
    const c = '#48b4f0';
    poly(g.hvac, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], c, .35);
    poly(g.hvac, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], c, .25);
    poly(g.hvac, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], c, .55);
  }
  box(-2.4, 2.8, -1.2, -.4, 2.7, 3.15);
  [-1.4, .4, 2].forEach(x => { box(x, x + .5, -.4, .3, 2.8, 3.05); box(x - .05, x + .55, .3, .8, 2.65, 2.75); });

  // Fire sprinkler
  line(g.fire, [[2.6, -2.8, 0], [2.6, -2.8, 3.3], [2.6, 2.6, 3.3]], '#ff5a4f', 6, true);
  [-1.9, .2, 2.3].forEach(y => {
    line(g.fire, [[2.6, y, 3.3], [-2, y, 3.3]], '#ff5a4f', 3.5, true);
    [-1.6, 0, 1.6].forEach(x => {
      line(g.fire, [[x, y, 3.3], [x, y, 2.95]], '#ff5a4f', 2);
      const d = el(g.fire, 'circle', { r: 3.5, fill: '#ff5a4f' });
      const f = () => { const [a, b] = P(x, y, 2.95); d.setAttribute('cx', a); d.setAttribute('cy', b); };
      f(); R.push(f);
    });
  });

  // Tags
  const tags = el(svg, 'g', { display: 'none' }), list = [];
  const set = (e, o) => { for (const k in o) e.setAttribute(k, o[k]); };
  function tag(s, pt, dx, dy, t) {
    const a = el(tags, 'g', {}), w = t.length * 7.2 + 14,
      l = el(a, 'line', { stroke: '#fff', 'stroke-width': 1 }),
      d = el(a, 'circle', { r: 2.5, fill: '#fff' }),
      r = el(a, 'rect', { width: w, height: 22, rx: 4, fill: '#0d1522', stroke: '#fff' }),
      tx = el(a, 'text', { fill: '#fff', 'font-size': 12, 'font-family': 'monospace' });
    tx.textContent = t;
    const f = () => {
      const [x, y] = P(...pt), X = x + dx, Y = y + dy, L = dx < 0 ? X - w : X;
      set(l, { x1: x, y1: y, x2: X, y2: Y }); set(d, { cx: x, cy: y }); set(r, { x: L, y: Y - 11 }); set(tx, { x: L + 7, y: Y + 4 });
    };
    f(); R.push(f); list.push([s, a]);
  }
  tag('fire', [2.6, 1.2, 3.3], 20, -45, 'FP DN100');
  tag('hvac', [-2, -.8, 3.15], -30, -40, 'SA 600x350');
  tag('plumb', [-2.8, 0, 2.6], -20, -30, 'CW DN50');
  tag('elec', [2.4, 1.5, 2.2], 20, 45, 'TRAY 300x100');

  // Toolbar
  const tb = document.querySelector('.tools .tag');
  tb.onclick = () => {
    const on = tb.getAttribute('aria-pressed') !== 'true';
    tb.setAttribute('aria-pressed', on);
    tags.setAttribute('display', on ? 'inline' : 'none');
  };
  document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
    const on = b.getAttribute('aria-pressed') !== 'true', s = b.dataset.s, v = on ? 'inline' : 'none';
    b.setAttribute('aria-pressed', on);
    g[s].setAttribute('display', v);
    list.filter(t => t[0] === s).forEach(t => t[1].setAttribute('display', v));
  });

  // Rotation: gentle sway, drag to turn
  let drag = null, hold = 0, seen = true, t = 0, last = 0;
  const draw = () => R.forEach(f => f());
  new IntersectionObserver(e => seen = e[0].isIntersecting).observe(svg);
  svg.onpointerdown = e => { drag = { x: e.clientX, a: ang }; svg.setPointerCapture(e.pointerId); };
  svg.onpointermove = e => { if (!drag) return; ang = Math.max(-.75, Math.min(.75, drag.a + (e.clientX - drag.x) * .006)); draw(); };
  svg.onpointerup = svg.onpointercancel = () => { drag = null; hold = performance.now() + 2500; };
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const tick = n => {
      const dt = Math.min(50, n - last); last = n;
      if (seen && !drag && n > hold) { t += dt; ang += (Math.sin(t / 2600) * .3 - ang) * .04; draw(); }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
})();
