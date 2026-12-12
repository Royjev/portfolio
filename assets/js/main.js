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
  copy.onclick = () => navigator.clipboard.writeText('baook01234@gmail.com').then(() => {
    const h = copy.innerHTML;
    copy.textContent = root.lang === 'vi' ? 'Đã chép ✓' : 'Copied ✓';
    setTimeout(() => copy.innerHTML = h, 1500);
  }).catch(() => {});

  // Ticker: duplicate content so the -50% loop is seamless
  const tk = document.querySelector('.ticker div');
  tk.innerHTML += tk.innerHTML;

  // Lightbox for project screenshots
  const box = document.getElementById('lightbox'), boxImg = box.querySelector('img');
  document.querySelectorAll('[data-full]').forEach(b => b.onclick = () => {
    boxImg.src = b.dataset.full;
    boxImg.alt = b.querySelector('img').alt;
    box.showModal();
  });
  box.onclick = e => { if (e.target !== boxImg) box.close(); };

  // Reveal on scroll + highlight current menu item
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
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

  // Close the CV dropdown when clicking elsewhere
  const cv = document.querySelector('details.cv');
  document.addEventListener('click', e => { if (cv && cv.open && !cv.contains(e.target)) cv.open = false; });
})();
