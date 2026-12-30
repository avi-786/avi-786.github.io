(()=>{var J={play:'<path d="M8 5.6v12.8l10.4-6.4z"/>',pause:'<path d="M7 5.500h3.600v13H7zM13.400 5.500H17v13h-3.600z"/>',again:'<path d="M12 5a7 7 0 1 1-6.700 5h2.100A5 5 0 1 0 12 7v3L7.500 6 12 2z"/>',mute:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15 9.500l5 5M20 9.500l-5 5" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/>',loud:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15 9.200a4 4 0 0 1 0 5.600M17.600 6.800a7.300 7.300 0 0 1 0 10.400" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/>',full:'<path d="M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z"/>'},E=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${J[n]}</svg>`,w=n=>(n=Math.floor(n+.05),Math.floor(n/60)+":"+String(n%60).padStart(2,"0")),c=[],b=!1,U=navigator.connection||{},H=U.saveData||/2g/.test(U.effectiveType||"");var z=n=>c.forEach(e=>{e!==n&&!e.v.paused&&(e.away=!0,e.v.pause())});function V(n,e,M,W=59){let a={v:e,used:!1,away:!0,seen:!1},i=document.createElement("div");c.push(a),n.classList.add("fp-film"),e.controls=!1,e.muted=!0,e.defaultMuted=!0,e.loop=!0,e.setAttribute("playsinline",""),e.tabIndex=-1;let m=document.createElement("span");m.className="fp-big",m.innerHTML=E("play"),m.setAttribute("aria-hidden","true"),n.append(m);let p=document.createElement("button");p.type="button",p.className="fp-snd",n.append(p),H||n.classList.add("auto"),i.className="fp",i.innerHTML=`<button class="fp-p" type="button"></button><span class="fp-now" aria-hidden="true"></span><div class="fp-s" role="slider" tabindex="0" aria-label="Place in the ${M} film" aria-valuemin="0"><i></i><b></b></div><span class="fp-len" aria-hidden="true"></span><button class="fp-f" type="button" aria-label="${M} film, full screen">${E("full")}</button>`,n.after(i);let[k,X,r,j,G]=i.children,d=()=>isFinite(e.duration)&&e.duration?e.duration:W,f=null,g=null,T=!1,x=0,D="",S=0,P=()=>f??e.currentTime,y=()=>{let t=Math.min(P(),d());r.style.setProperty("--p",(t/d()).toFixed(4)),X.textContent=w(t),j.textContent=w(d()),r.setAttribute("aria-valuemax",Math.round(d())),r.setAttribute("aria-valuenow",Math.round(t)),r.setAttribute("aria-valuetext",w(t)+" of "+w(d()))},l=()=>{let t=e.error?"play":e.ended?"again":e.paused?"play":"pause";t!==D&&(D=t,k.innerHTML=E(t),k.setAttribute("aria-label",{play:"Play",pause:"Pause",again:"Play again"}[t]+", "+M+" film"),n.classList.toggle("on",t==="pause"),m.innerHTML=E(t==="again"?"again":"play"))},q=()=>{x=0,y(),e.paused||(x=requestAnimationFrame(q))},h=t=>{a.used=!0,g=null,t=Math.max(0,Math.min(d()-.05,t)),e.readyState>=1?(f=null,e.currentTime=t):(f=t,e.preload!=="auto"&&e.paused&&(e.preload="auto",e.load())),y()},L=(t,s=0)=>{clearTimeout(S);let u=()=>{n.classList.toggle("wait",t),i.classList.toggle("wait",t)};t&&s?S=setTimeout(u,s):u()},C=()=>{let t=!e.muted;p.innerHTML=E(t?"loud":"mute")+(t?"":"<span>Sound</span>"),p.setAttribute("aria-label","Turn the sound "+(t?"off":"on"))},o=t=>{i.classList.remove("bad"),z(a),a.away=a.held=!1,t&&(a.used=!0),e.muted=!b,e.readyState<3&&L(!0,t?0:900);let s=e.play();s&&s.catch&&s.catch(u=>{if(!(!u||u.name==="AbortError"))if(e.muted)I();else{e.muted=!0;let F=e.play();F&&F.catch&&F.catch(I)}})},I=()=>{L(!1),n.classList.remove("auto"),l()},$=()=>{e.paused||e.ended?o(!0):(a.used=a.held=!0,a.away=!1,n.classList.remove("auto"),e.pause())},A=()=>{H||!a.seen||!a.away||!e.paused||document.hidden||c.some(t=>t!==a&&!t.v.paused)||o(!1)};a.itself=A,a.now=()=>{a.seen=!0,A()},a.start=t=>{h(t),o(!0)},a.warm=()=>{!H&&!a.used&&e.paused&&e.readyState===0&&e.preload==="none"&&(e.preload="auto",e.load())};let B=()=>{if(innerWidth>759||e.paused||e.readyState<4)return;let t=c[c.indexOf(a)+1];t&&t.warm()};e.addEventListener("canplaythrough",()=>setTimeout(B,800)),e.addEventListener("playing",()=>setTimeout(B,800)),p.addEventListener("click",t=>{t.stopPropagation(),b=e.muted,a.used=!0,e.muted=!b,e.paused&&o(!0)}),e.addEventListener("volumechange",()=>{e.paused||(b=!e.muted),C()}),k.addEventListener("click",$),n.addEventListener("click",$),e.addEventListener("loadedmetadata",()=>{f!==null&&(e.currentTime=f,f=null),y()}),e.addEventListener("play",()=>{z(a),l(),x||q()}),e.addEventListener("playing",()=>n.classList.add("auto")),["pause","ended","seeked","timeupdate","durationchange"].forEach(t=>e.addEventListener(t,()=>{l(),y()})),e.addEventListener("waiting",()=>{e.paused||L(!0,600)}),["playing","pause","error","ended","emptied"].forEach(t=>e.addEventListener(t,()=>{L(!1),l()})),e.addEventListener("timeupdate",()=>{e.readyState>=3&&L(!1)}),e.addEventListener("error",()=>{i.classList.add("bad"),l()},!0);let N=t=>{let s=r.getBoundingClientRect(),u=8;return Math.max(0,Math.min(1,(t.clientX-s.left-u)/(s.width-2*u)))*d()};r.addEventListener("pointerdown",t=>{if(!t.button){T=!0;try{r.setPointerCapture(t.pointerId)}catch{}i.classList.add("held"),h(N(t))}}),r.addEventListener("pointermove",t=>{T&&h(N(t))}),["pointerup","pointercancel","lostpointercapture"].forEach(t=>r.addEventListener(t,()=>{T=!1,i.classList.remove("held")})),r.addEventListener("touchstart",t=>t.preventDefault(),{passive:!1}),r.addEventListener("keydown",t=>{let s={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5}[t.key];s?(t.preventDefault(),h(P()+s)):t.key==="Home"?(t.preventDefault(),h(0)):t.key==="End"&&(t.preventDefault(),h(d()))}),G.addEventListener("click",()=>{if(e.webkitEnterFullscreen&&!e.requestFullscreen){let t=()=>{try{e.webkitEnterFullscreen()}catch{}};e.readyState>=1?t():e.addEventListener("loadedmetadata",t,{once:!0}),e.paused&&o(!0),a.used=!0}else if(e.requestFullscreen){let t=e.requestFullscreen();t&&t.catch&&t.catch(()=>{}),e.paused&&o(!0),a.used=!0}}),document.addEventListener("fullscreenchange",()=>{e.controls=document.fullscreenElement===e});let R=0;e.addEventListener("pause",()=>{R=performance.now(),a.away||n.classList.remove("auto")}),e.addEventListener("webkitendfullscreen",()=>{if(e.paused&&performance.now()-R>900){l();return}[250,700,1400].forEach(t=>setTimeout(()=>{e.paused&&!e.webkitDisplayingFullscreen&&a.seen&&!(a.used&&a.held)&&o(!1)},t))}),a.pause=()=>{!e.paused&&!e.webkitDisplayingFullscreen&&document.fullscreenElement!==e&&(a.away=!0,g=e.currentTime,e.pause())},e.addEventListener("playing",()=>{let t=g;g=null,t!==null&&Math.abs(e.currentTime-t)>.3&&(e.currentTime=t)});let O=0;return new IntersectionObserver(t=>t.forEach(s=>{a.seen=s.isIntersecting&&s.intersectionRatio>=.6,s.isIntersecting||a.pause(),clearTimeout(O),a.seen&&(O=setTimeout(A,250))}),{threshold:[0,.6]}).observe(n),C(),l(),y(),a}document.addEventListener("visibilitychange",()=>{c.forEach(n=>{document.hidden?n.pause():n.itself()})});addEventListener("pageshow",n=>{n.persisted&&c.forEach(e=>e.itself())});addEventListener("pagehide",()=>z());matchMedia("(prefers-reduced-motion: reduce)").matches||(window.filmPlayer=(n,e)=>V(n.parentElement,n,e));})();

/* Hora page. No library. The stage: a dial that keeps real time once the keys are pressed, and a drawn browser that stays locked.
   One session object S holds start, length, end, skipped-at and the sped-up run. Every time on the page is read from S and the clock,
   so a hidden tab, a slow timer or a scroll can never make two readings disagree. render() draws any moment at once; one timer
   wakes it at the next change. At most one countdown is on screen: the dial, the browser's "left", or the docked pill. */
(() => {
  const D = document.documentElement;
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => RM.matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const pressFx = b => { if (!b || reduced()) return; b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 110); };

  try {
    folds(); film(); note();
    const stage = stageInit();
    coralAct(stage);
    D.classList.add('hr-ready');
  } catch (err) {
    D.classList.remove('hr-ready'); D.classList.add('hr-fail');
    if (window.console) console.error(err);
  }

  /* ---------- the two folds: an address opens its section ---------- */
  function folds() {
    const fromHash = () => { const d = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (d && d.tagName === 'DETAILS') d.open = true; };
    fromHash(); addEventListener('hashchange', fromHash);
  }

  /* ---------- the film: one press plays it with sound; a beat jumps to its place and stays marked while it plays ---------- */
  function film() {
    const video = $('#hr-video'), play = $('.film-play');
    if (!video || !play) return;
    const fp = window.filmPlayer ? window.filmPlayer(video, 'Hora') : null;
    video.controls = false; if (fp) play.remove();
    const start = t => {
      if (fp) { fp.start(t); return; }
      video.controls = true; play.hidden = true;
      if (t != null) {
        if (video.readyState >= 1) video.currentTime = t;
        else video.addEventListener('loadedmetadata', () => { video.currentTime = t; }, { once: true });
      }
      const p = video.play(); if (p && p.catch) p.catch(() => {});
    };
    play.addEventListener('click', () => { start(null); video.focus({ preventScroll: true }); });
    if (!fp) video.addEventListener('play', () => { play.hidden = true; video.controls = true; });
    const beats = $$('.beat'), times = beats.map(b => parseFloat(b.dataset.t));
    const mark = () => {
      const t = video.currentTime; let k = -1;
      if (!(video.paused && t === 0)) times.forEach((s, i) => { if (t >= s - 0.05) k = i; });
      beats.forEach((b, i) => b.setAttribute('aria-current', i === k ? 'true' : 'false'));
    };
    ['timeupdate', 'seeked', 'play', 'emptied'].forEach(ev => video.addEventListener(ev, mark));
    beats.forEach(b => {
      b.setAttribute('role', 'button');
      const go = e => { e.preventDefault(); start(parseFloat(b.dataset.t)); beats.forEach(o => o.setAttribute('aria-current', o === b ? 'true' : 'false')); };
      b.addEventListener('click', go);
      b.addEventListener('keydown', e => { if (e.key === ' ') go(e); });
    });
  }

  /* ---------- the sample afternoon: one press adds the note ---------- */
  function note() {
    const add = $('#addnote'), noted = $('#noted');
    if (!add || !noted) return;
    add.addEventListener('click', () => { pressFx(add); add.hidden = true; noted.hidden = false; noted.setAttribute('tabindex', '-1'); noted.focus({ preventScroll: true }); });
  }

  /* ---------- coral below the first screen: the top-most control in view not yet pressed ---------- */
  function coralAct(stage) {
    const caps2 = $('#caps2'), cta = $('.hr-end .cta');
    const inView = el => { if (!el || !el.getClientRects().length) return false; const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
    // read where things are on every change, so a jump in scroll can never leave two corals on one screen
    const pick = () => {
      const c = stage && stage.coral();
      const list = [c, caps2 && !caps2.classList.contains('done') ? caps2 : null, cta].filter(Boolean);
      const first = list.find(inView) || null;
      if (caps2) caps2.classList.toggle('on', first === caps2);
      if (cta) cta.classList.toggle('on', first === cta);
    };
    addEventListener('scroll', pick, { passive: true }); addEventListener('resize', pick); addEventListener('hr-coral', pick); document.addEventListener('toggle', pick, true);
    pick();
    D.classList.add('hr-coral');
  }

  /* ---------- the stage ---------- */
  function stageInit() {
    const dial = $('#dial'), num = $('#d-num'), arc = $('#arc'), tip = $('#tip'), sec = $('#sec'), skip = $('#skip');
    const caps = $('#caps'), caps2 = $('#caps2'), blk = $('#blk'), blkT = $('#blk-t');
    const br = $('#br'), reload = $('#reload'), bTime = $('#b-time'), bLeft = $('#b-left');
    const again = $('#again'), speed = $('#speed'), live = $('#live'), dock = $('#dock'), dockL = $('#dock-l'), dockT = $('#dock-t'), dockS = $('#dock-s');
    const mine = $('#mine'), mineV = $('#mine-v'), mineS = $('#mine-s'), five = $('#five');
    const LINES = {}; $$('#say > div').forEach(d => { LINES[d.dataset.k] = d; });
    if (!dial || !caps || !br || !reload) return null;

    const LEN = 25 * 60 * 1000, SPED = 2500, C = 2 * Math.PI * 158;
    const now = () => Date.now();
    const pad = n => String(n).padStart(2, '0');
    const fmt = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + pad(s % 60); };
    const hhmm = t => { const d = new Date(t); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
    const dur = ms => { const s = Math.floor(ms / 1000), m = Math.floor(s / 60), r = s % 60; return m ? (r ? `${m} min ${r} s` : `${m} min`) : `${r} s`; };

    /* ---------- the one truth ---------- */
    let S = null;                // { start, length, end, skippedAt, spedAt, spedFrom, endedAt }
    let touched = false, reloadUntil = 0, reloadedSinceSkip = false, lastLine = 'rest';
    const phase = (t = now()) => {
      if (!S) return 'rest';
      if (S.spedAt != null) return t - S.spedAt >= SPED ? 'ended' : 'speeding';
      if (t >= S.end) return 'ended';
      if (S.skippedAt != null) return 'skipped';
      return t - S.start < 1200 ? 'start' : 'running';
    };
    const remaining = (t = now()) => {
      if (!S) return LEN;
      if (S.spedAt != null) return Math.max(0, S.spedFrom * (1 - (t - S.spedAt) / SPED));
      return Math.max(0, S.end - t);
    };

    /* ---------- timers: one wake-up for the next change, one frame loop for the sped-up run, short press effects ---------- */
    let wakeT = 0, raf = 0; const fxT = new Set();
    const fx = (ms, fn) => { const id = setTimeout(() => { fxT.delete(id); fn(); }, ms); fxT.add(id); };
    const stopAll = () => { clearTimeout(wakeT); wakeT = 0; cancelAnimationFrame(raf); raf = 0; fxT.forEach(clearTimeout); fxT.clear(); };

    const announce = t => { if (!live) return; const p = document.createElement('span'); p.textContent = t + ' '; live.appendChild(p); setTimeout(() => p.remove(), 6000); };
    const setNum = text => {
      if (num.dataset.t === text) return;
      num.dataset.t = text; num.textContent = '';
      for (const ch of text) { const e = document.createElement(ch === ':' ? 'i' : 'b'); e.textContent = ch; num.appendChild(e); }
    };
    const capsDown = set => { if (reduced()) return; set.forEach(c => $$('.cap', c).forEach((k, i) => { fx(i * 70, () => k.classList.add('dn')); fx(i * 70 + 120, () => k.classList.remove('dn')); })); };

    /* ---------- presses ---------- */
    const begin = from => {
      const p = phase();
      if (p !== 'rest' && p !== 'ended') { capsDown([caps, caps2].filter(Boolean)); return; }   // a second press while it runs only presses the keys
      stopAll();
      const t = now();
      S = { start: t, length: LEN, end: t + LEN, skippedAt: null, spedAt: null, spedFrom: null, endedAt: null };
      touched = true; reloadedSinceSkip = false;
      capsDown([caps, caps2].filter(Boolean));                                     // 0, 70, 140 ms: the keys go down in turn
      if (five) {                                                                    // the four old steps tick, in 70 ms steps if the list is in view
        const r = five.getBoundingClientRect(), seen = r.bottom > 0 && r.top < innerHeight;
        five.classList.toggle('land', seen && !reduced()); five.classList.toggle('now-set', !seen);
        fx(500, () => five.classList.remove('land', 'now-set'));
      }
      dial.classList.remove('ticking');
      announce('Focus started, 25 minutes');
      render();
      if (from === 'caps2') { /* the stage is out of view: the pill takes the clock */ }
    };
    const onSkip = () => {
      if (phase() !== 'running') return;
      pressFx(skip);
      const had = document.activeElement === skip;
      S.skippedAt = now(); reloadedSinceSkip = false;
      render();                                                                       // within 120 ms: "Skipped", and the browser gains the countdown
      if (had) reload.focus({ preventScroll: true });
    };
    const onReload = () => {
      touched = true; pressFx(reload);
      if (phase() === 'skipped') reloadedSinceSkip = true;
      reloadUntil = now() + 150;                                                      // the page blanks for 150 ms and comes back as it is then
      if (!reduced()) { reload.classList.add('spin'); requestAnimationFrame(() => requestAnimationFrame(() => reload.classList.remove('spin'))); }
      render();
    };
    const onSpeed = () => {
      if (phase() !== 'skipped' || now() - S.skippedAt < 600) return;
      const had = document.activeElement === speed, t = now();
      S.spedAt = t; S.spedFrom = Math.max(0, S.end - t);                             // the "until" time is cleared first, at the press
      render();
      if (had) again.focus({ preventScroll: true });
    };
    const startAgain = () => {
      stopAll();
      S = null; touched = false; reloadUntil = 0; reloadedSinceSkip = false;
      dial.classList.remove('ticking');
      $$('.cap.dn, .cap.held').forEach(k => k.classList.remove('dn', 'held'));
      render(true);
      caps.focus({ preventScroll: true });
    };

    /* ---------- render: any moment, at once ---------- */
    let lastCoral = null, lastT = 0, wasBlank = false;
    function render(instant) {
      const t = now(), p = phase(t), el = S ? t - S.start : 0; lastT = t;
      if (S && p === 'ended' && S.endedAt == null) S.endedAt = S.spedAt != null ? S.spedAt + SPED : S.end;
      br.classList.toggle('now', !!instant); dial.classList.toggle('now', !!instant);
      if (instant) requestAnimationFrame(() => { br.classList.remove('now'); dial.classList.remove('now'); });

      // the dial
      const counting = p === 'start' || p === 'running';
      const skipped = S && S.skippedAt != null;
      dial.dataset.s = p;
      dial.classList.toggle('lit', counting ? el >= 210 : !!S && p !== 'ended' ? true : false);
      dial.classList.toggle('word', !!skipped);
      dial.classList.toggle('drained', !!skipped || p === 'ended');
      setNum(p === 'rest' ? '25:00' : counting ? fmt(remaining(t)) : '0:00');
      const frac = counting ? remaining(t) / LEN : p === 'rest' ? 1 : 0;
      const keepArc = skipped ? (S.end - S.skippedAt) / LEN : frac;                 // after Skip the arc fades where it stood
      arc.style.strokeDasharray = `${(C * keepArc).toFixed(2)} ${C.toFixed(2)}`;
      arc.style.strokeDashoffset = `${(-C * (1 - keepArc)).toFixed(2)}`;
      tip.style.transform = `rotate(${((1 - keepArc) * 360).toFixed(3)}deg)`;
      if (counting && el >= 210) {
        if (!dial.classList.contains('ticking')) { dial.style.setProperty('--sec-d', `${-((el % 60000) / 1000).toFixed(3)}s`); dial.classList.add('ticking'); }
      } else dial.classList.remove('ticking');
      skip.hidden = !(p === 'running');

      // the keys
      const busy = p === 'start' || p === 'running' || p === 'skipped' || p === 'speeding';
      caps.classList.toggle('done', busy);
      if (caps2) caps2.classList.toggle('done', busy);
      D.classList.toggle('hr-sess', !!S);

      // the block line
      const on = (p === 'start' && el >= 700) || p === 'running' || p === 'skipped' || p === 'speeding';
      blk.classList.toggle('on', on);
      blkT.textContent = !on ? (p === 'rest' ? 'Press to start. ' : '') + 'Cold Turkey block is off' : p === 'speeding' ? 'Cold Turkey block is ON' : `Cold Turkey block is ON until ${hhmm(S.end)}`;

      // the browser: locked from 300 ms after the press until the session ends
      const locked = (p === 'start' && el >= 300) || p === 'running' || p === 'skipped' || p === 'speeding';
      br.classList.toggle('locked', locked);
      const blankNow = t < reloadUntil, back = wasBlank && !blankNow; wasBlank = blankNow;
      br.classList.toggle('blank', blankNow);
      if (back) { br.classList.add('now'); requestAnimationFrame(() => br.classList.remove('now')); }   // a reloaded page comes back at once, as a real browser repaints
      br.classList.toggle('counting', p === 'skipped' || p === 'speeding');
      br.classList.toggle('sped', p === 'speeding');
      bTime.textContent = fmt(remaining(t));
      bLeft.setAttribute('aria-hidden', p === 'skipped' || p === 'speeding' ? 'false' : 'true');

      // the state line: the old one fades out in 120 ms, the new one in over 180 ms
      const line = p === 'rest' || p === 'start' ? 'rest' : p === 'running' ? 'checks' : p === 'skipped' ? (t - S.skippedAt >= 600 ? 'skipped' : 'checks') : p === 'speeding' ? 'sped' : 'ended';
      Object.keys(LINES).forEach(k => LINES[k].classList.toggle('on', k === line));
      if (line !== lastLine) { if (!instant && line !== 'rest') announce($$('p:not(.end-l)', LINES[line]).map(x => x.textContent).join(' ')); lastLine = line; }

      // the visitor's own row in the day section: it freezes at Skip or at the end
      if (mine) {
        mine.hidden = !S;
        if (S) {
          if (skipped) { mineV.textContent = dur(S.skippedAt - S.start); mineS.textContent = 'Skipped'; }
          else if (p === 'ended') { mineV.textContent = dur(LEN); mineS.textContent = ''; }
          else { mineV.textContent = 'started ' + hhmm(S.start); mineS.textContent = 'running'; }
        }
      }

      again.hidden = !touched;

      // one coral on the stage
      const c = coralEl(p);
      caps.classList.toggle('off', c !== caps);
      skip.classList.toggle('on', c === skip); reload.classList.toggle('on', c === reload);
      if (c !== lastCoral) { lastCoral = c; dispatchEvent(new Event('hr-coral')); }

      dockRender(p, t);
      schedule(p, t, el);
      if (window.__hrHook) window.__hrHook();
    }
    const coralEl = (p = phase()) => p === 'rest' || p === 'ended' ? caps : p === 'running' ? skip : p === 'skipped' && !reloadedSinceSkip ? reload : null;

    /* ---------- the next wake-up: the next sub-step, the next whole second, the end of a reload ---------- */
    function schedule(p, t, el) {
      clearTimeout(wakeT); wakeT = 0;
      if (p === 'speeding') { if (!raf) raf = requestAnimationFrame(() => { raf = 0; render(); }); return; }
      const c = [];
      if (t < reloadUntil) c.push(reloadUntil - t);
      if (p === 'start') { const n = [210, 300, 700, 1000, 1200].find(x => x > el); if (n) c.push(n - el); }
      if (p === 'start' || p === 'running' || p === 'skipped') { const r = S.end - t; c.push((r % 1000) || 1000); }
      if (p === 'skipped' && t - S.skippedAt < 600) c.push(600 - (t - S.skippedAt));
      if (c.length) wakeT = setTimeout(() => render(), Math.max(4, Math.min(...c) + 4));
    }

    /* ---------- the docked pill: the one countdown, while the thing that counts is out of view ---------- */
    let dockWas = false, dockGone = 0;
    const barB = () => { const b = $('header.bar'); return b ? b.getBoundingClientRect().bottom : 0; };
    const controlsUnder = r => $$('main a, main button, main summary, main video[controls], footer a, footer button, .mine-row').some(e => {
      if (e === dock || !e.getClientRects().length) return false;
      const q = e.getBoundingClientRect(); if (!q.width || !q.height) return false;
      return q.left < r.right + 8 && q.right > r.left - 8 && q.top < r.bottom + 8 && q.bottom > r.top - 8;
    });
    function dockRender(p = phase(), t = now()) {
      if (!dock) return;
      const counting = p === 'start' || p === 'running' ? 'dial' : p === 'skipped' || p === 'speeding' ? 'br' : null;
      let show = false;
      if (counting) {
        const owner = counting === 'dial' ? num : bLeft, r = owner.getBoundingClientRect();
        const out = !owner.getClientRects().length || r.bottom <= barB() + 1 || r.top >= innerHeight - 1 || r.right <= 0 || r.left >= innerWidth;
        if (out) {
          // the pill's real size with its real words, read before it shows, so it never lands on a control
          dockL.textContent = counting === 'dial' ? 'Focus' : 'Site lock';
          dockT.textContent = fmt(remaining(t)); if (dockS) { dockS.hidden = counting === 'dial'; dockS.textContent = counting === 'dial' ? '' : ' left'; }
          if (dock.hidden) { dock.style.visibility = 'hidden'; dock.hidden = false; }
          const box = dock.getBoundingClientRect();
          if (!dockWas) { dock.hidden = true; dock.style.visibility = ''; }
          show = dock.classList.contains('in-bar') || !controlsUnder(box);   // in the bar it sits on solid navy, over nothing
        }
      }
      if (show !== dockWas) {
        dock.hidden = !show; dockWas = show; dock.style.visibility = '';
        // the small rise plays only after the pill was away a while, so a scroll at the edge cannot make it flicker
        if (show && document.timeline.currentTime - dockGone > 400) { dock.classList.remove('in'); void dock.offsetWidth; dock.classList.add('in'); }
        if (!show) dockGone = document.timeline.currentTime;
      }
    }
    // under 1024 px the bar holds only the name and Menu, so the clock lives there, time only, and never sits on the text below
    const barR = $('header.bar .bar-r'), home = dock ? { p: dock.parentNode, n: dock.nextSibling } : null, inBar = matchMedia('(max-width: 1023px)');
    const placeDock = () => {
      if (!dock || !barR) return;
      if (inBar.matches) { if (dock.parentNode !== barR) barR.insertBefore(dock, barR.firstChild); }
      else if (dock.parentNode !== home.p) home.p.insertBefore(dock, home.n && home.n.parentNode === home.p ? home.n : null);
      dock.classList.toggle('in-bar', inBar.matches && dock.parentNode === barR);
    };
    placeDock();
    // between renders the pill redraws at the moment last drawn, so it never runs ahead of the dial or the browser
    const dockNow = () => S && lastT ? dockRender(phase(lastT), lastT) : dockRender();
    addEventListener('scroll', dockNow, { passive: true });   // scroll events already come once a frame
    // a fold opening or the film changing size moves controls without a scroll: look again
    document.addEventListener('toggle', dockNow, true);
    if (window.ResizeObserver) new ResizeObserver(dockNow).observe(document.body);
    if (inBar.addEventListener) inBar.addEventListener('change', () => { placeDock(); dockNow(); });
    const vid = $('#hr-video'); if (vid) vid.addEventListener('play', () => setTimeout(dockNow, 0));   // the film's controls appear when it plays: they count as a control from then on
    if (dock) dock.addEventListener('click', () => {
      const c = coralEl(); (c && !c.hidden ? c : caps).focus({ preventScroll: true });
      scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
    });

    /* ---------- the keys on the visitor's own keyboard: Control + Option + T, by physical key ---------- */
    const typing = el => el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
    const menuOpen = () => { const m = $('.menu-btn'); return m && m.getAttribute('aria-expanded') === 'true'; };
    const hold = (k, v) => [caps, caps2].filter(Boolean).forEach(c => { const e = $(`.cap[data-k="${k}"]`, c); if (e) e.classList.toggle('held', v); });
    addEventListener('keydown', e => {
      if (typing(e.target) || menuOpen()) return;
      if (e.key === 'Control') hold('ctrl', true);
      if (e.key === 'Alt') hold('alt', true);
      if (e.code === 'KeyT' && (e.ctrlKey || e.altKey)) hold('t', true);
      if (e.code === 'KeyT' && e.ctrlKey && e.altKey && !e.metaKey) { e.preventDefault(); if (!e.repeat) begin('keys'); }
    });
    addEventListener('keyup', e => {
      if (e.key === 'Control' || !e.ctrlKey) hold('ctrl', false);
      if (e.key === 'Alt' || !e.altKey) hold('alt', false);
      if (e.code === 'KeyT') hold('t', false);
    });
    addEventListener('blur', () => ['ctrl', 'alt', 't'].forEach(k => hold(k, false)));

    /* ---------- wire up ---------- */
    caps.addEventListener('click', () => begin('caps'));
    if (caps2) caps2.addEventListener('click', () => begin('caps2'));
    skip.addEventListener('click', onSkip);
    reload.addEventListener('click', onReload);
    if (speed) speed.addEventListener('click', onSpeed);
    again.addEventListener('click', startAgain);
    document.addEventListener('visibilitychange', () => render(true));   // back from another tab: the time is read again, so it is right
    let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => render(true), 120); });
    RM.addEventListener && RM.addEventListener('change', () => render(true));

    render(true);
    // a read-only view for automated tests
    window.__hr = { get S() { return S; }, phase: () => phase(), remaining: () => remaining(), drawn: () => remaining(lastT), drawnPhase: () => phase(lastT), fmt, hhmm, dur, render: () => render(true), get wake() { return !!wakeT || !!raf; }, get fx() { return fxT.size; } };
    return { coral: () => coralEl() };
  }
})();
