/* Life-OS page (job 29). No library. Four things move: the loose notes settle (tied to scroll, once settled they stay),
   the notebook rolls back when a question is pressed, the day sheet swaps on press, and one cream dot crosses the drawing once.
   Nothing on this page sends what the reader types anywhere: there is no network call in this file. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => RM.matches;
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const inOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  /* ---- the film: one press plays it with sound and shows its controls ---- */
  const video = $('#lo-video'), play = $('.film-play');
  if (video && play) {
    const start = () => { video.controls = true; play.hidden = true; const p = video.play(); if (p && p.catch) p.catch(() => {}); video.focus({ preventScroll: true }); };
    play.addEventListener('click', start);
    video.addEventListener('play', () => { play.hidden = true; video.controls = true; });
  }

  /* ---- the notebook ---- */
  const nb = $('#nb'); if (!nb) return;
  const list = $('#nb-list'), win = $('.nb-win', nb), month = $('#nb-month'), lk = $('#nb-lk');
  const target = $('#n-2023'), mineT = $('#mine-t'), said = $('#nb-said'), input = $('#nb-in');
  const ans = $('#ask-a'), q1 = $('#q1'), q2 = $('#q2');
  const before = $('#before'), stage = $('.lo-stage');
  const slips = $$('.e.slip', list);
  mineT.classList.add('empty');

  // Months from this month back to March 2023, for the counter in the notebook's header
  const now = new Date();
  const months = [];
  for (let yr = now.getFullYear(), m = now.getMonth(); yr > 2023 || (yr === 2023 && m >= 2);) {
    months.push(MON[m] + ' ' + yr);
    if (--m < 0) { m = 11; yr--; }
  }
  if (!months.length) months.push('Mar 2023');
  const lastM = months.length - 1;
  month.textContent = months[0];
  const ago = () => {
    let m = (now.getFullYear() - 2023) * 12 + now.getMonth() - 2;
    if (now.getDate() < 14) m--;
    const y = Math.floor(m / 12), r = m % 12;
    const ys = y === 1 ? '1 year' : y + ' years', ms = r === 1 ? '1 month' : r + ' months';
    return r ? `${ys} and ${ms} ago` : `${ys} ago`;
  };

  // Loose notes: each starts a little off true, tilted, showing the app it used to live in.
  // Job 34: shifts stay inside the column (-10 to -4 px) and the tilts and drops are picked so no card covers the label of the card before it.
  const seed = [[-10, 30, -3], [-4, 50, 3], [-8, 14, -3], [-5, 24, 4], [-10, -4, -4], [-6, 10, 3], [-9, -20, -3]];
  let forced = false, lastK = -1;
  function settle() {
    if (forced || reduced()) { apply(0); return; }
    const vh = innerHeight;
    let p;
    if (innerWidth >= 860) { const r = before.getBoundingClientRect(); p = (vh * 0.95 - r.top) / (vh * 0.9); }
    else { const r = stage.getBoundingClientRect(); p = (vh * 1.0 - r.top) / (vh * 0.72); }
    p = Math.min(1, Math.max(0, p));
    apply(1 - p * p * (3 - 2 * p));
  }
  function apply(k) {
    k = Math.round(k * 1000) / 1000;
    if (k === lastK) return; lastK = k;
    slips.forEach((s, i) => {
      const [x, y, r] = seed[i % seed.length];
      s.style.transform = k ? `translate3d(${x * k}px, ${y * k}px, 0) rotate(${r * k}deg)` : '';
      s.style.setProperty('--k', k);
    });
  }
  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; settle(); }); } }, { passive: true });
  addEventListener('resize', settle);
  settle();

  // The roll: one layer (the list) moves; the month counter follows it
  let y = 0, raf = 0, run = 0;
  const maxY = () => Math.max(0, target.offsetTop + target.offsetHeight - win.clientHeight + 18);
  const mIndex = v => { const M = maxY(); return M ? Math.round((v / M) * lastM) : 0; };
  function setY(v) { y = v; list.style.transform = v ? `translate3d(0, ${-v}px, 0)` : ''; month.textContent = months[mIndex(v)]; }
  function rollTo(to, dur, id) {
    return new Promise(res => {
      cancelAnimationFrame(raf);
      if (reduced() || dur === 0 || Math.abs(to - y) < 1) { setY(to); res(); return; }
      const from = y, t0 = performance.now();
      const step = t => {
        if (id !== run) return res();
        const p = Math.min(1, (t - t0) / dur);
        setY(from + (to - from) * inOut(p));
        p < 1 ? (raf = requestAnimationFrame(step)) : res();
      };
      raf = requestAnimationFrame(step);
    });
  }
  const wait = ms => new Promise(r => setTimeout(r, reduced() ? 0 : ms));

  // On a phone the notebook sits above the questions: bring its header up so the note and the answer share one screen.
  function frame() {
    if (innerWidth >= 860) return;
    const head = $('.nb-head', nb), bar = $('.bar'), top = (bar ? bar.offsetHeight : 56) + 8;
    const d = head.getBoundingClientRect().top - top;
    if (Math.abs(d) > 24) scrollBy({ top: d, behavior: reduced() ? 'auto' : 'smooth' });
  }
  function beginAsk(btn, auto) {
    forced = true; apply(0); if (!auto) frame();
    const id = ++run;
    [q1, q2].forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    nb.classList.add('asking');
    list.classList.add('dim');
    target.classList.remove('hit');
    lk.textContent = 'Looking back';
    ans.innerHTML = '';
    return id;
  }

  // auto: the first question runs once by itself when the section is half in view (no page scroll is moved for it)
  let asked = false;
  async function askOne(auto) {
    asked = true;
    const id = beginAsk(q1, auto);
    await rollTo(maxY(), 1300, id);
    if (id !== run) return;
    target.classList.add('hit');
    lk.textContent = 'The note it used';
    ans.innerHTML = `<p class="a1 fade">Write the conclusion first.<button class="chip" type="button" aria-label="Show note 1 in the notebook">1</button></p>`
      + `<p class="a2 fade">[1] Saved on 14 Mar 2023, ${ago()}: “Mentor: write the conclusion first.”</p>`
      + `<p class="a3 fade">Numbers in an answer are checked against the notes it shows. That is not a full check of every fact.</p>`;
    if (auto && reduced()) ans.querySelectorAll('.fade').forEach(p => p.classList.remove('fade'));   // reduced motion: the answer is simply there
    $('.chip', ans).addEventListener('click', () => {
      if (innerWidth < 860) nb.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
      target.focus({ preventScroll: innerWidth >= 860 });
    });
  }
  q1.addEventListener('click', () => askOne(false));

  q2.addEventListener('click', async () => {
    asked = true;
    const id = beginAsk(q2);
    await rollTo(maxY(), 900, id);
    if (id !== run) return;
    await wait(120);
    if (id !== run) return;
    await rollTo(0, 650, id);
    if (id !== run) return;
    list.classList.remove('dim');
    lk.textContent = 'Nothing close enough';
    ans.innerHTML = `<p class="a1 fade">Your notes don’t cover this.</p><p class="a2 fade">None of my notes was close enough, so it does not guess.</p>`;
  });

  // The first question answers itself once: at once, still, under reduced motion; otherwise when the section is half in view.
  const askSec = $('#ask');
  if (reduced()) askOne(true);
  else if (askSec && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { io.disconnect(); if (!asked) askOne(true); }
    }, { threshold: 0.5 });
    io.observe(askSec);
  }

  // Saving: the reader's line becomes today's note at the top. It stays in this page.
  input.addEventListener('focus', () => nb.classList.remove('asking'));
  $('#nb-cap').addEventListener('submit', e => {
    e.preventDefault();
    const t = input.value.trim();
    said.classList.remove('ok');
    if (!t) { said.textContent = 'Type something first, then press Save.'; input.focus(); return; }
    run++;
    forced = true; apply(0);
    target.classList.remove('hit'); list.classList.remove('dim'); nb.classList.remove('asking');
    lk.textContent = 'Notebook, newest first';
    rollTo(0, 500, run);
    const row = mineT.closest('.e');
    mineT.textContent = t; mineT.classList.remove('empty');
    row.classList.remove('new'); void row.offsetWidth; row.classList.add('new');
    said.textContent = 'Saved. No AI model has seen it yet.'; said.classList.add('ok');
    input.value = '';
  });

  /* ---- smaller checks: open at every width (job 34: only "Others do parts of this" and long source lists may fold) ---- */
  const more = $('#checks');
  if (more) {
    more.open = true;
    const sum = $('summary', more); sum.tabIndex = -1;
    sum.addEventListener('click', e => e.preventDefault());
  }

  /* ---- the day sheet: one press shows an earlier day ---- */
  const btn = $('#sh-btn'), body = $('.sh-body'), dayName = $('#sh-day');
  if (btn) {
    let past = false;
    btn.addEventListener('click', () => {
      past = !past;
      const swap = () => {
        $$('[data-day]', body).forEach(el => { el.hidden = el.dataset.day !== (past ? 'past' : 'today'); });
        dayName.textContent = past ? '12 Jul 2026' : 'Today';
        btn.textContent = past ? 'Back to today' : 'Go back to 12 Jul 2026';
        body.classList.remove('swap');
      };
      body.classList.add('swap');
      setTimeout(swap, 180);
    });
  }

  /* ---- the drawing: one cream dot travels the path once ---- */
  const dot = $('#dot'), track = $('.track'), mac = $('.mac');
  if (dot && track && mac && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => {
      es.forEach(en => {
        if (!en.isIntersecting || reduced() || !track.offsetWidth) return;
        io.disconnect();
        const w = track.offsetWidth;
        dot.animate([
          { transform: 'translateX(0)', opacity: 0 },
          { transform: `translateX(${w * 0.04}px)`, opacity: 1, offset: 0.06 },
          { transform: `translateX(${w * 0.97}px)`, opacity: 1, offset: 0.94 },
          { transform: `translateX(${w}px)`, opacity: 0 }
        ], { duration: 2200, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'forwards' });
      });
    }, { threshold: 0.6 });
    io.observe(mac);
  }
})();
