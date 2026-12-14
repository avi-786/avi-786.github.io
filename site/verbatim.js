/* Verbatim page (job 27). No library. Film, the pile and the moment, chips, the drawing's dot, the Learn card, the chart. */
(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => RM.matches;
  const $ = (s, r = document) => r.querySelector(s);
  const barH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar-h')) || 56;
  const once = (el, fn, threshold = 0.4) => {
    if (!el) return;
    if (!('IntersectionObserver' in window)) { fn(); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); fn(); } }), { threshold });
    io.observe(el);
  };
  const wait = ms => new Promise(r => setTimeout(r, reduced() ? 0 : ms));

  /* ---- the film: one press plays it with sound and shows its controls ---- */
  const video = $('#vb-video'), play = $('.film-play');
  if (video && play) {
    const start = () => { video.controls = true; play.hidden = true; const p = video.play(); if (p && p.catch) p.catch(() => {}); video.focus({ preventScroll: true }); };
    play.addEventListener('click', start);
    video.addEventListener('play', () => { play.hidden = true; video.controls = true; });
  }

  /* ---- sources list: closed at every width; with no script it stays open ---- */
  const sources = $('#sources');
  if (sources) sources.open = false;

  /* ---- chips: a press opens that claim's source in place ---- */
  let pop = null, popChip = null;
  const closePop = (focusBack) => {
    if (!pop) return;
    const p = pop, c = popChip; pop = null; popChip = null;
    if (c) c.setAttribute('aria-expanded', 'false');
    p.classList.remove('on');
    setTimeout(() => p.remove(), reduced() ? 0 : 180);
    if (focusBack && c) c.focus({ preventScroll: true });
  };
  const openPop = chip => {
    const id = chip.getAttribute('href').slice(1), src = document.getElementById(id);
    if (!src) return;
    if (popChip === chip) { closePop(true); return; }
    closePop(false);
    const n = id.replace('c', '');
    const el = document.createElement('div');
    el.className = 'pop glass'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Source ' + n);
    el.innerHTML = '<div class="pop-h"><span class="pop-k">Source ' + n + '</span><button class="pop-x" type="button">Close</button></div><p></p>';
    el.querySelector('p').textContent = src.textContent;
    document.body.appendChild(el);
    const r = chip.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
    let left = Math.min(Math.max(12, r.left - 16), innerWidth - w - 12);
    let top = r.bottom + 10, origin = 'top';
    if (top + h > innerHeight - 12) { top = r.top - h - 10; origin = 'bottom'; }
    el.style.left = left + 'px'; el.style.top = Math.max(barH() + 8, top) + 'px';
    el.style.setProperty('--o', origin + ' ' + Math.round(r.left + r.width / 2 - left) + 'px');
    chip.setAttribute('aria-expanded', 'true');
    pop = el; popChip = chip;
    requestAnimationFrame(() => el.classList.add('on'));
    el.querySelector('.pop-x').addEventListener('click', () => closePop(true));
    el.querySelector('.pop-x').focus({ preventScroll: true });
  };
  document.querySelectorAll('a.chip').forEach(c => c.setAttribute('aria-expanded', 'false'));
  document.addEventListener('click', e => {
    const chip = e.target.closest && e.target.closest('a.chip');
    if (chip) { e.preventDefault(); openPop(chip); return; }
    if (pop && !pop.contains(e.target)) closePop(false);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && pop) closePop(true); });
  let popY = 0;
  addEventListener('scroll', () => { if (pop && Math.abs(scrollY - popY) > 80) closePop(false); if (!pop) popY = scrollY; }, { passive: true });

  /* ---- the pile: 1,000 tiles, one for each saved reel ---- */
  const field = $('#field'), cv = $('#tiles');
  if (!field || !cv) return;
  const x = cv.getContext('2d');
  const COLS = ['#2B3A5C', '#33466F', '#3D4A52', '#4A4440', '#2F3B4F', '#3B3550', '#3A4A44'];
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const tiles = Array.from({ length: 1000 }, (_, i) => ({ i, c: COLS[Math.floor(rnd() * COLS.length)], a: 0, dy: 0 }));
  let C = 50, R = 20, W = 0, H = 0, tw = 0, th = 0, gap = 2, T = 467;
  const layout = () => {
    const phone = innerWidth < 760;
    C = phone ? 40 : 50; R = phone ? 25 : 20; T = phone ? 11 * 40 + 12 : 9 * 50 + 16;
    const r = field.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cv.width = Math.round(W * d); cv.height = Math.round(H * d); x.setTransform(d, 0, 0, d, 0, 0);
    tw = (W - (C - 1) * gap) / C; th = (H - (R - 1) * gap) / R;
    field.style.setProperty('--tw', Math.round((H - (phone ? 32 : 48)) * 9 / 16) + 'px');
  };
  const rectOf = i => ({ x: (i % C) * (tw + gap), y: Math.floor(i / C) * (th + gap), w: tw, h: th });
  const draw = () => {
    x.clearRect(0, 0, W, H);
    for (const t of tiles) {
      if (t.a <= 0.003) continue;
      const q = rectOf(t.i);
      x.globalAlpha = t.a; x.fillStyle = t.c; x.fillRect(q.x, q.y + t.dy, q.w, q.h);
    }
    x.globalAlpha = 1;
  };
  layout();
  let resizeT = 0, lastW = innerWidth;
  addEventListener('resize', () => { clearTimeout(resizeT); resizeT = setTimeout(() => { layout(); draw(); if (state !== 'idle' && innerWidth !== lastW) reset(); lastW = innerWidth; }, 120); });

  const anim = (ms, step) => new Promise(done => {
    if (reduced()) { step(1); done(); return; }
    const t0 = performance.now();
    const f = now => { const p = Math.min((now - t0) / ms, 1); step(p, now - t0); if (p < 1) requestAnimationFrame(f); else done(); };
    requestAnimationFrame(f);
  });

  /* fill once, row by row, when the pile first comes into view */
  let filled = false;
  const fill = () => anim(650, (p, e = 650) => {
    for (const t of tiles) { const row = Math.floor(t.i / C); t.a = Math.min(Math.max((e - row * (420 / R)) / 200, 0), 1); }
    if (p >= 1) tiles.forEach(t => (t.a = 1));
    draw();
  }).then(() => { filled = true; });
  once(field, fill, 0.35);

  /* ---- the moment ---- */
  const ask = $('#ask'), ask2 = $('#ask2'), again = $('#again'), answer = $('#answer'), askq = $('#askq'), reel = $('#reel'), clip = $('#clip'), now = $('#clip-now'), refuse = $('#refuse'), stage = $('#stage'), sweepEl = $('.sweep', field);
  const Q1 = askq.textContent, CAP = answer.innerHTML;
  let state = 'idle';

  const fit = () => {
    const r = stage.getBoundingClientRect(), top = barH() + 12;
    if (r.height > innerHeight - top - 8) return;
    if (r.top < top || r.bottom > innerHeight - 8) scrollTo({ top: scrollY + r.top - top, behavior: reduced() ? 'auto' : 'smooth' });
  };
  const sweep = () => {
    if (reduced() || !sweepEl.animate) return wait(0);
    return sweepEl.animate([{ transform: 'translateX(-100%)', opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .8 }, { transform: 'translateX(' + (W / sweepEl.offsetWidth * 100) + '%)', opacity: 0 }],
      { duration: 520, easing: 'cubic-bezier(.65,0,.35,1)' }).finished.catch(() => {});
  };
  const fall = () => {
    const tx = T % C, ty = Math.floor(T / C);
    const dist = tiles.map(t => Math.hypot(t.i % C - tx, Math.floor(t.i / C) - ty)), mx = Math.max(...dist);
    return anim(760, (p, e = 760) => {
      tiles.forEach((t, k) => {
        if (t.i === T) return;
        const s = (dist[k] / mx) * 420, q = Math.min(Math.max((e - s) / 300, 0), 1);
        t.a = 1 - q * 0.94; t.dy = reduced() || innerWidth < 760 ? 0 : 28 * q * q;
      });
      if (p >= 1) tiles.forEach(t => { if (t.i !== T) { t.a = 0.06; t.dy = 0; } });
      draw();
    });
  };
  const grow = (open) => {
    const q = rectOf(T), fr = field.getBoundingClientRect();
    reel.style.setProperty('--rc', tiles[T].c);
    reel.classList.add('on');
    const rr = reel.getBoundingClientRect();
    const sx = q.w / rr.width, sy = q.h / rr.height, dx = q.x - (rr.left - fr.left), dy = q.y - (rr.top - fr.top);
    const small = 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')';
    if (open) { tiles[T].a = 0; draw(); }
    if (reduced() || !reel.animate) {
      if (!open) { reel.classList.remove('on', 'grown'); tiles[T].a = 1; draw(); } else reel.classList.add('grown');
      return wait(0);
    }
    if (!open) reel.classList.remove('grown');
    const a = reel.animate(open ? [{ transform: small }, { transform: 'none' }] : [{ transform: 'none' }, { transform: small }],
      { duration: open ? 560 : 420, easing: 'cubic-bezier(.77,0,.175,1)', fill: 'forwards' });
    return a.finished.catch(() => {}).then(() => {
      if (open) { reel.classList.add('grown'); a.cancel(); }
      else { a.cancel(); reel.classList.remove('on'); tiles[T].a = 1; draw(); }
    });
  };
  const playhead = () => {
    const bar = $('.clip-bar', clip), bw = bar.offsetWidth;
    return anim(620, p => {
      const e = 1 - Math.pow(1 - p, 3), sec = Math.round(24 * e);
      clip.style.setProperty('--p', (0.5 * e).toFixed(4));
      clip.style.setProperty('--px', (bw * 0.5 * e).toFixed(1) + 'px');
      now.textContent = '0:' + String(sec).padStart(2, '0');
    });
  };
  const setAnswer = html => { answer.innerHTML = html; };
  const kb = e => e && e.detail === 0;

  ask.addEventListener('click', async e => {
    if (state !== 'idle') return;
    state = 'busy'; ask.textContent = 'Asking'; ask.setAttribute('aria-disabled', 'true');
    fit();
    if (!filled) { tiles.forEach(t => (t.a = 1)); draw(); filled = true; }
    setAnswer('');
    await sweep();
    await fall();
    await grow(true);
    clip.hidden = false; clip.style.setProperty('--p', 0); clip.style.setProperty('--px', '0px'); now.textContent = '0:00';
    requestAnimationFrame(() => clip.classList.add('on'));
    await wait(160);
    await playhead();
    clip.classList.add('lit');
    await wait(420);
    setAnswer('<p>Ask what success looks like in the first 90 <span class="nw">days.<a class="chip" href="#c1" aria-label="Source 1" aria-expanded="false">1</a></span></p>');
    ask.textContent = 'Ask'; ask.removeAttribute('aria-disabled'); ask.disabled = true;
    ask2.hidden = false; state = 'answered';
    if (kb(e)) ask2.focus();
  });

  answer.addEventListener('pointerover', e => { if (e.target.closest('.chip') && state === 'answered') field.classList.add('hl'); });
  answer.addEventListener('pointerout', e => { if (e.target.closest('.chip')) field.classList.remove('hl'); });

  ask2.addEventListener('click', async e => {
    if (state !== 'answered') return;
    state = 'busy'; ask2.hidden = true; field.classList.remove('hl');
    clip.classList.remove('on', 'lit');
    await wait(160);
    clip.hidden = true;
    await grow(false);
    await anim(300, p => { tiles.forEach(t => { if (t.i !== T) t.a = 0.06 + 0.29 * p; }); draw(); });
    setAnswer('');
    const q = 'What salary should I ask for?';
    if (reduced()) askq.textContent = q;
    else { askq.textContent = ''; for (let k = 1; k <= q.length; k++) { askq.textContent = q.slice(0, k); await new Promise(r => setTimeout(r, 28)); } }
    await wait(120);
    await sweep();
    await wait(160);
    setAnswer('<p>That is not in my library.</p>');
    again.hidden = false; refuse.classList.add('on'); state = 'refused';
    if (kb(e)) again.focus();
  });

  const reset = () => {
    reel.getAnimations && reel.getAnimations().forEach(a => a.cancel());
    reel.classList.remove('on', 'grown'); clip.classList.remove('on', 'lit'); clip.hidden = true; field.classList.remove('hl');
    tiles.forEach(t => { t.a = filled ? 1 : 0; t.dy = 0; }); draw();
    askq.textContent = Q1; setAnswer(CAP);
    ask.disabled = false; ask.textContent = 'Ask'; ask.removeAttribute('aria-disabled');
    ask2.hidden = true; again.hidden = true; state = 'idle';
  };
  again.addEventListener('click', e => { reset(); if (kb(e)) ask.focus(); });

  /* ---- the drawing: one dot follows the video once ---- */
  const map = $('#map'), dot = $('#dot');
  once(map, () => {
    const lis = [...map.querySelectorAll('.stations li')];
    const ol = map.querySelector('.stations'), mac = map.querySelector('.mac');
    if (reduced() || !dot.animate) { lis.forEach(li => li.classList.add('lit')); return; }
    const mr = mac.getBoundingClientRect();
    const pts = lis.map(li => { const r = li.querySelector('.n').getBoundingClientRect(); return [r.left + r.width / 2 - mr.left, r.top + r.height / 2 - mr.top]; });
    const per = 1800 / (pts.length - 1);
    dot.style.opacity = 1;
    lis[0].classList.add('lit');
    const a = dot.animate(pts.map(([px, py]) => ({ transform: 'translate(' + px + 'px,' + py + 'px)' })), { duration: 1800, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' });
    lis.slice(1).forEach((li, k) => setTimeout(() => li.classList.add('lit'), per * (k + 1) - 60));
    a.finished.then(() => setTimeout(() => dot.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' }), 400)).catch(() => {});
  }, 0.5);

  /* ---- the Learn card: the two copies of one video become one ---- */
  const today = $('#today');
  once(today, () => setTimeout(() => today.classList.add('merged'), reduced() ? 0 : 350), 0.7);

  /* ---- the passage chart: bars grow once ---- */
  const chart = $('#chart');
  if (chart && !reduced()) { chart.classList.add('pre'); once(chart, () => requestAnimationFrame(() => chart.classList.remove('pre')), 0.35); }
})();
