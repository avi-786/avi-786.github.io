// The full pages once there are 8 works or more (job 70). Every row is in the page; this only hides rows, fills the preview, and keeps
// the choice in the address, so Back, a shared link and the browser's own search all work.
(() => {
  const lb = document.querySelector('.lb'); if (!lb) return;
  const $ = s => lb.querySelector(s), rows = [...lb.querySelectorAll('.lb-row')], tools = $('.lb-tools'), find = $('.lb-find input'), kinds = [...lb.querySelectorAll('.lb-kinds button')], count = $('.lb-count'), none = $('.lb-none'), side = $('.lb-side');
  const secs = [...lb.querySelectorAll('.lb-yr')], yrs = [...lb.querySelectorAll('.lb-years a')], n = rows.length, plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const text = rows.map(r => plain([r.textContent, r.dataset.g, r.dataset.q].join(' '))), still = matchMedia('(prefers-reduced-motion: reduce)').matches; let g = '', at = null;
  const filter = keep => {
    const w = plain(find ? find.value : '').split(/\s+/).filter(Boolean); let c = 0;
    rows.forEach((r, i) => { const on = (!g || r.dataset.g === g) && w.every(x => text[i].includes(x)); r.parentElement.hidden = !on; c += on; });
    secs.forEach(s => { const k = s.querySelectorAll('li:not([hidden])').length; s.hidden = !k; const t = s.querySelector('.ct'); if (t) t.textContent = k; });
    yrs.forEach(a => a.classList.toggle('off', document.querySelector(a.hash).hidden)); kinds.forEach(b => b.setAttribute('aria-pressed', b.dataset.g === g));
    count.textContent = c === n ? n + ' ' + lb.dataset.many : 'Showing ' + c + ' of ' + n; none.hidden = c > 0;
    if (!keep) { const p = new URLSearchParams(); if (find && find.value.trim()) p.set('find', find.value.trim()); if (g) p.set('show', g); history.replaceState(history.state, '', location.pathname + (p.size ? '?' + p : '') + location.hash); }
    if (!at || at.parentElement.hidden) { const f = rows.find(r => !r.parentElement.hidden); if (f) show(f); } side.classList.toggle('empty', !c);
  };
  // the preview: it follows the pointer after a short rest and the keyboard at once, never the scrolling
  const show = r => {
    if (r === at) return; if (at) at.classList.remove('on'); at = r; r.classList.add('on'); const d = r.dataset, T = s => { const x = r.querySelector(s); return x ? x.textContent : ''; };
    const c = document.createElement('a'); c.className = 'lb-card'; c.href = r.href; c.tabIndex = -1;
    const add = (cl, t) => { if (!t) return null; const x = document.createElement('span'); x.className = cl; x.textContent = t; c.append(x); return x; };
    if (d.p) { const im = new Image(); im.src = d.p + '.webp'; im.width = 1920; im.height = 1080; im.alt = ''; c.append(im); }
    add('k', [T('.kd'), d.d].filter(Boolean).join(', ')); add('t', T('.nm')); if (d.q) add('q', d.q); add('l', T('.ln')); add('go', d.o);
    side.replaceChildren(c); if (!still) c.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 180, easing: 'cubic-bezier(.23,1,.32,1)' });
  };
  let lx = null, ly = null, moved = false, el = null, timer = 0;   // a still pointer also gets a "move" after a scroll: its place in the window tells
  addEventListener('pointermove', e => { moved = lx !== null && (e.clientX !== lx || e.clientY !== ly); lx = e.clientX; ly = e.clientY; }, { passive: true, capture: true });
  lb.addEventListener('pointermove', e => { if (e.pointerType === 'touch' || !moved) return; const r = e.target.closest('.lb-row'); if (r === el) return; clearTimeout(timer); el = r; if (r) timer = setTimeout(() => show(r), 90); }, { passive: true });
  addEventListener('scroll', () => { clearTimeout(timer); el = null; }, { passive: true });
  rows.forEach(r => r.addEventListener('focus', () => show(r)));
  lb.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d || !(e.target.matches('.lb-row') || e.target === find)) return; const v = rows.filter(r => !r.parentElement.hidden), i = v.indexOf(e.target) + d; if (e.target === find && d < 0) return; e.preventDefault(); if (i < 0) { if (find) find.focus(); } else if (v[i]) v[i].focus(); });
  if (find) find.addEventListener('input', () => { filter(); if (tools.getBoundingClientRect().top <= 90) $('.lb-grid').scrollIntoView(); });
  kinds.forEach(b => b.addEventListener('click', () => { g = b.dataset.g; filter(); }));
  none.querySelector('button').addEventListener('click', () => { g = ''; if (find) find.value = ''; filter(); (find || rows[0]).focus(); });
  if (yrs.length) { const io = new IntersectionObserver(es => es.forEach(e => { const a = yrs.find(y => y.hash === '#' + e.target.id); if (a) a.classList.toggle('now', e.isIntersecting); }), { rootMargin: '-170px 0px -75% 0px' }); secs.forEach(s => io.observe(s)); }
  const p = new URLSearchParams(location.search), s0 = p.get('show'); if (find) find.value = p.get('find') || ''; if (kinds.some(b => b.dataset.g === s0)) g = s0;
  if (tools) tools.hidden = false; filter(true);
})();
