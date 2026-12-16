/* AgentOS page (job 30). No library. What moves, and only once each:
   the picked file leaves the list, the checker fills the missing quarter, one cream dot crosses the drawing,
   and the moment, which runs only when the reader presses the switch. The current lane row fills its dot. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => RM.matches;
  const root = document.documentElement;

  /* ---- the film: one press plays it with sound and shows its controls ---- */
  const video = $('#ag-video'), play = $('.ag-play');
  if (video && play) {
    const start = () => { video.controls = true; play.hidden = true; const p = video.play(); if (p && p.catch) p.catch(() => {}); video.focus({ preventScroll: true }); };
    play.addEventListener('click', start);
    video.addEventListener('play', () => { play.hidden = true; video.controls = true; });
  }

  /* ---- on a phone, the stack list and the full results table start folded; each opens with one tap ---- */
  // On wider screens they are plain headings: always open, not focusable; a window widened from phone size opens them again (job 35).
  {
    const narrow = matchMedia('(max-width: 859px)'), folds = $$('.ag-more');
    const set = first => folds.forEach(d => {
      const s = $('summary', d);
      if (narrow.matches) { if (first) d.open = false; s.tabIndex = 0; }
      else { d.open = true; s.tabIndex = -1; }
    });
    folds.forEach(d => d.addEventListener('toggle', () => { if (!narrow.matches && !d.open) d.open = true; }));
    set(true);
    narrow.addEventListener('change', () => set(false));
  }

  /* ---- lane rows: entrance once, and the dot of the row being read ---- */
  const rows = $$('.ag-row');
  if ('IntersectionObserver' in window) {
    if (!reduced()) root.classList.add('ag-anim');
    const seen = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting || e.boundingClientRect.bottom < 0) { e.target.classList.add('ag-in'); seen.unobserve(e.target); }
    }), { rootMargin: '0px 0px -30% 0px', threshold: 0.15 });
    rows.forEach(r => seen.observe(r));
    const now = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { rows.forEach(r => r.classList.toggle('ag-now', r === e.target)); }
    }), { rootMargin: '-45% 0px -50% 0px' });
    rows.forEach(r => now.observe(r));
  } else {
    rows.forEach(r => r.classList.add('ag-in'));
  }

  /* ---- the moment: the reader switches the Mac off, then on ---- */
  const sec = $('#moment'), sw = $('#ag-sw');
  if (sec && sw) {
    const clk = $('#ag-clk'), spst = $('#ag-spst'), lab = $('#ag-maclab'), live = $('#ag-live');
    let mode = 'rest', timers = [], raf = 0;
    const later = (fn, ms) => timers.push(setTimeout(fn, reduced() ? 0 : ms));
    const stop = () => { timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(raf); };
    const say = t => { live.textContent = t; };
    const fmt = m => (m >= 21.5 ? '21.5' : String(Math.floor(m))) + ' min off';
    const count = (to, ms) => {
      if (reduced()) { clk.textContent = fmt(to); return; }
      const t0 = performance.now();
      const tick = t => {
        const p = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - p, 2.2);
        clk.textContent = fmt(to * e);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    function off() {
      stop(); mode = 'off';
      sec.classList.add('is-run', 'is-off');
      lab.textContent = 'My Mac, off';
      spst.textContent = 'Waiting for the Mac';
      sw.textContent = 'Switch the Mac back on';
      say('The Mac is off. The task is waiting.');
      count(21.5, 2400);
      later(() => { sec.classList.add('is-msg'); say('One message: Waiting for the Mac. I will carry on when it is back.'); }, 700);
    }
    function back() {
      stop(); mode = 'back';
      sec.classList.add('is-msg', 'is-back');
      sec.classList.remove('is-off');
      clk.textContent = '21.5 min off';
      lab.textContent = 'My Mac';
      spst.textContent = 'Back online';
      say('The Mac is back on.');
      later(() => { clk.textContent = '+ about 10 min'; spst.textContent = 'Picked up'; }, 550);
      later(done, 1350);
    }
    function done() {
      stop(); mode = 'done';
      sec.classList.add('is-msg', 'is-back', 'is-done');
      sec.classList.remove('is-off');
      clk.textContent = '21.5 min off, then about 10 min';
      spst.textContent = 'Done';
      lab.textContent = 'My Mac';
      sw.textContent = 'Play it again';
      // on a phone, bring the result sentence into view once the run ends (job 35)
      if (innerWidth < 860) {
        const res = $('#ag-result'), r = res.getBoundingClientRect(), bar = $('.bar');
        const top = (bar ? bar.offsetHeight : 56) + 12;
        if (r.bottom > innerHeight - 12) scrollBy({ top: Math.min(r.bottom - innerHeight + 24, r.top - top), behavior: reduced() ? 'auto' : 'smooth' });
      }
      say('It picked the task up again about 10 minutes later and finished it. In my test the Mac was off for 21.5 minutes and it sent one message.');
    }
    function reset() {
      stop(); mode = 'rest';
      sec.classList.add('ag-reset');
      sec.classList.remove('is-run', 'is-off', 'is-msg', 'is-back', 'is-done');
      void sec.offsetWidth;
      sec.classList.remove('ag-reset');
      clk.textContent = '';
      spst.textContent = 'Working';
      lab.textContent = 'My Mac';
      sw.textContent = 'Switch the Mac off';
      say('Ready. The Mac is on and the task is half done.');
    }
    // On a phone the stage sits under the switch: bring the switch near the top so the stage is in view.
    const frame = () => {
      if (innerWidth >= 860) return;
      const bar = $('.bar'), top = (bar ? bar.offsetHeight : 56) + 12;
      const d = sw.getBoundingClientRect().top - top;
      if (Math.abs(d) > 24) scrollBy({ top: d, behavior: reduced() ? 'auto' : 'smooth' });
    };
    sw.addEventListener('click', () => {
      if (mode === 'rest') { frame(); off(); }
      else if (mode === 'off') back();
      else if (mode === 'back') done();
      else reset();
    });
  }

  /* ---- the drawing: one dot follows the message from station 1 to 5, once ---- */
  const map = $('#ag-map'), tdot = $('#ag-tdot'), track = $('.ag-track2');
  if (map && tdot && track && 'IntersectionObserver' in window && tdot.animate) {
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      if (reduced() || getComputedStyle(track).display === 'none') return;
      const t = track.getBoundingClientRect();
      const xs = $$('.ag-ring', map).map(r => { const b = r.getBoundingClientRect(); return b.left + b.width / 2 - t.left; });
      if (xs.length < 2) return;
      const hold = 160, total = 1700 + hold * xs.length;
      const span = xs[xs.length - 1] - xs[0];
      const frames = [{ transform: `translateX(${xs[0]}px)`, opacity: 0, offset: 0 }];
      let at = 0;
      xs.forEach((x, i) => {
        if (i) at += (x - xs[i - 1]) / span * 1700;
        const a = at / total, b = (at + hold) / total;
        frames.push({ transform: `translateX(${x}px)`, opacity: 1, offset: Math.max(a, 0.0001) });
        frames.push({ transform: `translateX(${x}px)`, opacity: 1, offset: b });
        at += hold;
      });
      frames[frames.length - 1].offset = 1;
      tdot.animate(frames, { duration: total, easing: 'linear', fill: 'forwards', delay: 200 });
    }, { threshold: 0.5 });
    io.observe(map);
  }
})();
