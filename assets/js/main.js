(() => {
  const root = document.documentElement;
  root.classList.add('js');

  // Language toggle (remembered between visits)
  const langBtns = document.querySelectorAll('[data-l]');
  const setLang = l => {
    root.dataset.lang = root.lang = l;
    langBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
    localStorage.setItem('lang', l);
  };
  langBtns.forEach(b => b.onclick = () => setLang(b.dataset.l));
  setLang(localStorage.getItem('lang') || (navigator.language.startsWith('vi') ? 'vi' : 'en'));

  // Copy email
  const copy = document.getElementById('copy');
  if (copy) copy.onclick = () => navigator.clipboard.writeText('baook01234@gmail.com').then(() => {
    const h = copy.innerHTML;
    copy.textContent = root.lang === 'vi' ? 'Đã chép ✓' : 'Copied ✓';
    setTimeout(() => copy.innerHTML = h, 1500);
  }).catch(() => {});

  // Ticker: duplicate content so the -50% loop is seamless
  const tk = document.querySelector('.ticker div');
  if (tk) tk.innerHTML += tk.innerHTML;

  // Lightbox (project dialog gallery uses its own opener in projects.js)
  const box = document.getElementById('lightbox'), boxImg = box.querySelector('img');
  box.onclick = e => { if (e.target !== boxImg) box.close(); };

  // Reveal on scroll + highlight current menu item
  document.querySelectorAll('[data-stagger]').forEach(g => [...g.children].forEach((c, i) => { c.classList.add('reveal'); c.style.setProperty('--i', i); }));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); setTimeout(() => e.target.classList.add('done'), 1500); }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  const menu = [...document.querySelectorAll('.menu a')];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) menu.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  menu.forEach(a => { const s = document.querySelector(a.hash); if (s) spy.observe(s); });

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Count-up stats when they scroll into view
  const countIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, dec = (el.dataset.count.split('.')[1] || '').length, t0 = performance.now();
    const tick = t => {
      const k = Math.min((t - t0) / 1400, 1);
      el.textContent = (end * (1 - (1 - k) ** 3)).toFixed(dec);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: .5 });
  if (!still) document.querySelectorAll('[data-count]').forEach(el => countIO.observe(el));

  // Typewriter roles in the hero
  const typed = document.getElementById('typed');
  const roles = {
    en: ['BIM Automation Developer', '.NET Backend Developer', 'Revit & AutoCAD add-ins'],
    vi: ['Lập trình viên BIM Automation', 'Lập trình viên .NET Backend', 'Add-in Revit & AutoCAD']
  };
  if (typed && !still) {
    let i = 0, n = 0, del = false;
    const type = () => {
      const word = roles[root.lang === 'vi' ? 'vi' : 'en'][i % 3];
      n += del ? -1 : 1;
      typed.textContent = word.slice(0, n);
      let wait = del ? 35 : 70;
      if (!del && n >= word.length) { del = true; wait = 1800; }
      else if (del && n <= 0) { del = false; i++; wait = 300; }
      setTimeout(type, wait);
    };
    typed.textContent = '';
    type();
  }

  // Spotlight on cards + page glow follow the pointer (rAF-throttled)
  let ev = null;
  addEventListener('pointermove', e => {
    if (!ev) requestAnimationFrame(() => {
      root.style.setProperty('--mx', ev.clientX + 'px');
      root.style.setProperty('--my', ev.clientY + 'px');
      const c = ev.target.closest && ev.target.closest('.card');
      if (c) {
        const r = c.getBoundingClientRect();
        c.style.setProperty('--x', ev.clientX - r.left + 'px');
        c.style.setProperty('--y', ev.clientY - r.top + 'px');
      }
      ev = null;
    });
    ev = e;
  }, { passive: true });

  // Timeline line fills as you scroll through it
  const tl = document.querySelector('.timeline');
  const fill = () => {
    const r = tl.getBoundingClientRect(), mid = innerHeight * .6;
    tl.style.setProperty('--p', Math.min(Math.max((mid - r.top) / r.height, 0), 1).toFixed(3));
  };
  if (tl) { addEventListener('scroll', fill, { passive: true }); fill(); }

  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  // Mobile menu
  const burger = document.querySelector('.burger'), menuEl = document.getElementById('menu');
  const closeMenu = () => { menuEl.classList.remove('open-m'); burger.setAttribute('aria-expanded', 'false'); };
  burger.onclick = () => burger.setAttribute('aria-expanded', menuEl.classList.toggle('open-m'));
  menuEl.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  // Scroll progress
  const setProg = () => root.style.setProperty('--sp', (scrollY / Math.max(1, root.scrollHeight - innerHeight)).toFixed(4));
  addEventListener('scroll', setProg, { passive: true }); setProg();

  // Project filters
  document.querySelectorAll('.filters button').forEach(b => b.onclick = () => {
    document.querySelectorAll('.filters button').forEach(x => x.classList.toggle('on', x === b));
    document.querySelectorAll('.work-card').forEach(c => c.classList.toggle('hide', b.dataset.f !== 'all' && c.dataset.k !== b.dataset.f));
  });

  if (fine && !still) {
    // Cursor ring
    const cur = document.querySelector('.cursor'); let cx = 0, cy = 0, tx = 0, ty = 0;
    addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; cur.classList.add('on'); cur.classList.toggle('big', !!e.target.closest('a,button,summary,.tilt,[data-zoom]')); }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.remove('on'));
    (function loop() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();

    // 3D tilt + glare
    document.querySelectorAll('.tilt').forEach(el => {
      const g = document.createElement('i'); g.className = 'glare'; el.appendChild(g);
      const max = el.classList.contains('work-card') ? 7 : 9;
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.classList.add('is-tilting');
        el.style.setProperty('--ry', ((x - .5) * 2 * max).toFixed(2) + 'deg');
        el.style.setProperty('--rx', ((.5 - y) * 2 * max).toFixed(2) + 'deg');
        el.style.setProperty('--gx', x * 100 + '%'); el.style.setProperty('--gy', y * 100 + '%');
      });
      el.addEventListener('pointerleave', () => { el.classList.remove('is-tilting'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });

    // Magnetic buttons
    document.querySelectorAll('.btn,.social a').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .25}px ${(e.clientY - r.top - r.height / 2) * .25}px`; });
      b.addEventListener('pointerleave', () => b.style.translate = '');
    });
  }

  // Skills sphere (Fibonacci sphere of words, drag to spin)
  const sph = document.getElementById('sphere');
  if (sph) {
    const C = { b: '#3fd095', w: '#48b4f0', t: '#ffc52e', x: '#ff8a4c' };
    const words = [['C#', 'b'], ['Revit API', 'b'], ['AutoCAD API', 'b'], ['.NET Framework', 'b'], ['WPF', 'b'], ['BIM', 'b'], ['MEP', 'b'], ['Dynamo', 'b'],
      ['ASP.NET Core', 'w'], ['Web API', 'w'], ['EF Core', 'w'], ['SignalR', 'w'], ['JWT', 'w'], ['REST', 'w'], ['ReactJS', 'w'], ['TypeScript', 'w'], ['HTML/CSS', 'w'], ['SQL Server', 'w'],
      ['Git', 't'], ['GitHub', 't'], ['Postman', 't'], ['Swagger', 't'], ['Visual Studio', 't'], ['UiPath', 't'], ['RPA', 't'], ['Python', 'x'], ['Java', 'x'], ['Excel', 'x']];
    const n = words.length, pts = words.map(([t, k], i) => {
      const y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), th = i * 2.399963;
      const el = document.createElement('span'); el.textContent = t; el.style.setProperty('--c', C[k]); sph.appendChild(el);
      return { el, x: Math.cos(th) * r, y, z: Math.sin(th) * r };
    });
    let ax = .004, ay = .006, drag = false, lx = 0, ly = 0, vis = false;
    const draw = () => {
      const R = sph.clientWidth * .4, cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
      pts.forEach(p => {
        let y = p.y * cx - p.z * sx, z = p.y * sx + p.z * cx, x = p.x * cy + z * sy; z = -p.x * sy + z * cy;
        p.x = x; p.y = y; p.z = z;
        const k = (z + 2) / 3;
        p.el.style.transform = `translate(-50%,-50%) translate(${x * R}px,${y * R}px) scale(${(.55 + k * .7).toFixed(3)})`;
        p.el.style.opacity = (.25 + k * .75).toFixed(2); p.el.style.zIndex = Math.round(z * 10 + 10);
      });
    };
    draw();
    new IntersectionObserver(es => vis = es[0].isIntersecting).observe(sph);
    if (!still) (function loop() {
      if (vis) { if (!drag) { ax *= .96; ay *= .96; if (Math.abs(ax) < .0015) ax = ax < 0 ? -.0015 : .0015; if (Math.abs(ay) < .003) ay = ay < 0 ? -.003 : .003; } draw(); }
      requestAnimationFrame(loop);
    })();
    sph.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; ly = e.clientY; sph.setPointerCapture(e.pointerId); });
    sph.addEventListener('pointermove', e => { if (!drag) return; ay = (e.clientX - lx) * .006; ax = -(e.clientY - ly) * .006; lx = e.clientX; ly = e.clientY; if (still) draw(); });
    sph.addEventListener('pointerup', () => drag = false);
    sph.addEventListener('pointercancel', () => drag = false);
  }

  // Side dot navigation: jump to a section, shows where you are
  const secs = [['top', 'Home', 'Đầu trang'], ['about', 'About', 'Giới thiệu'], ['experience', 'Experience', 'Kinh nghiệm'], ['projects', 'Projects', 'Dự án'], ['skills', 'Skills', 'Kỹ năng'], ['education', 'Education', 'Học vấn'], ['contact', 'Contact', 'Liên hệ']];
  const dots = document.createElement('nav'); dots.className = 'dots'; dots.setAttribute('aria-label', 'Sections');
  dots.innerHTML = secs.map(([id, en, vi]) => `<a href="${id === 'top' ? '#' : '#' + id}" data-id="${id}"><span class="en">${en}</span><span class="vi">${vi}</span><i></i></a>`).join('');
  document.body.appendChild(dots);
  const dotLinks = [...dots.querySelectorAll('a')];
  const mark = id => dotLinks.forEach(a => a.classList.toggle('on', a.dataset.id === id));
  const targets = secs.map(([id]) => id === 'top' ? document.querySelector('.top') : document.getElementById(id)).filter(Boolean);
  const dotSpy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) mark(e.target.id || 'top'); }), { rootMargin: '-45% 0px -50% 0px' });
  targets.forEach(t => dotSpy.observe(t));
  mark('top');

  // Close the CV dropdown when clicking elsewhere
  const cv = document.querySelector('details.cv');
  document.addEventListener('click', e => { if (cv && cv.open && !cv.contains(e.target)) cv.open = false; });
})();
