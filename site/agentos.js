(()=>{var J={play:'<path d="M8 5.6v12.8l10.4-6.4z"/>',pause:'<path d="M7 5.500h3.600v13H7zM13.400 5.500H17v13h-3.600z"/>',again:'<path d="M12 5a7 7 0 1 1-6.700 5h2.100A5 5 0 1 0 12 7v3L7.500 6 12 2z"/>',mute:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15 9.500l5 5M20 9.500l-5 5" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/>',loud:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15 9.200a4 4 0 0 1 0 5.600M17.600 6.800a7.300 7.300 0 0 1 0 10.400" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/>',full:'<path d="M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z"/>'},E=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${J[n]}</svg>`,w=n=>(n=Math.floor(n+.05),Math.floor(n/60)+":"+String(n%60).padStart(2,"0")),c=[],b=!1,U=navigator.connection||{},H=U.saveData||/2g/.test(U.effectiveType||"");var z=n=>c.forEach(e=>{e!==n&&!e.v.paused&&(e.away=!0,e.v.pause())});function V(n,e,M,W=59){let a={v:e,used:!1,away:!0,seen:!1},i=document.createElement("div");c.push(a),n.classList.add("fp-film"),e.controls=!1,e.muted=!0,e.defaultMuted=!0,e.loop=!0,e.setAttribute("playsinline",""),e.tabIndex=-1;let m=document.createElement("span");m.className="fp-big",m.innerHTML=E("play"),m.setAttribute("aria-hidden","true"),n.append(m);let p=document.createElement("button");p.type="button",p.className="fp-snd",n.append(p),H||n.classList.add("auto"),i.className="fp",i.innerHTML=`<button class="fp-p" type="button"></button><span class="fp-now" aria-hidden="true"></span><div class="fp-s" role="slider" tabindex="0" aria-label="Place in the ${M} film" aria-valuemin="0"><i></i><b></b></div><span class="fp-len" aria-hidden="true"></span><button class="fp-f" type="button" aria-label="${M} film, full screen">${E("full")}</button>`,n.after(i);let[k,X,r,j,G]=i.children,d=()=>isFinite(e.duration)&&e.duration?e.duration:W,f=null,g=null,T=!1,x=0,D="",S=0,P=()=>f??e.currentTime,y=()=>{let t=Math.min(P(),d());r.style.setProperty("--p",(t/d()).toFixed(4)),X.textContent=w(t),j.textContent=w(d()),r.setAttribute("aria-valuemax",Math.round(d())),r.setAttribute("aria-valuenow",Math.round(t)),r.setAttribute("aria-valuetext",w(t)+" of "+w(d()))},l=()=>{let t=e.error?"play":e.ended?"again":e.paused?"play":"pause";t!==D&&(D=t,k.innerHTML=E(t),k.setAttribute("aria-label",{play:"Play",pause:"Pause",again:"Play again"}[t]+", "+M+" film"),n.classList.toggle("on",t==="pause"),m.innerHTML=E(t==="again"?"again":"play"))},q=()=>{x=0,y(),e.paused||(x=requestAnimationFrame(q))},h=t=>{a.used=!0,g=null,t=Math.max(0,Math.min(d()-.05,t)),e.readyState>=1?(f=null,e.currentTime=t):(f=t,e.preload!=="auto"&&e.paused&&(e.preload="auto",e.load())),y()},L=(t,s=0)=>{clearTimeout(S);let u=()=>{n.classList.toggle("wait",t),i.classList.toggle("wait",t)};t&&s?S=setTimeout(u,s):u()},C=()=>{let t=!e.muted;p.innerHTML=E(t?"loud":"mute")+(t?"":"<span>Sound</span>"),p.setAttribute("aria-label","Turn the sound "+(t?"off":"on"))},o=t=>{i.classList.remove("bad"),z(a),a.away=a.held=!1,t&&(a.used=!0),e.muted=!b,e.readyState<3&&L(!0,t?0:900);let s=e.play();s&&s.catch&&s.catch(u=>{if(!(!u||u.name==="AbortError"))if(e.muted)I();else{e.muted=!0;let F=e.play();F&&F.catch&&F.catch(I)}})},I=()=>{L(!1),n.classList.remove("auto"),l()},$=()=>{e.paused||e.ended?o(!0):(a.used=a.held=!0,a.away=!1,n.classList.remove("auto"),e.pause())},A=()=>{H||!a.seen||!a.away||!e.paused||document.hidden||c.some(t=>t!==a&&!t.v.paused)||o(!1)};a.itself=A,a.now=()=>{a.seen=!0,A()},a.start=t=>{h(t),o(!0)},a.warm=()=>{!H&&!a.used&&e.paused&&e.readyState===0&&e.preload==="none"&&(e.preload="auto",e.load())};let B=()=>{if(innerWidth>759||e.paused||e.readyState<4)return;let t=c[c.indexOf(a)+1];t&&t.warm()};e.addEventListener("canplaythrough",()=>setTimeout(B,800)),e.addEventListener("playing",()=>setTimeout(B,800)),p.addEventListener("click",t=>{t.stopPropagation(),b=e.muted,a.used=!0,e.muted=!b,e.paused&&o(!0)}),e.addEventListener("volumechange",()=>{e.paused||(b=!e.muted),C()}),k.addEventListener("click",$),n.addEventListener("click",$),e.addEventListener("loadedmetadata",()=>{f!==null&&(e.currentTime=f,f=null),y()}),e.addEventListener("play",()=>{z(a),l(),x||q()}),e.addEventListener("playing",()=>n.classList.add("auto")),["pause","ended","seeked","timeupdate","durationchange"].forEach(t=>e.addEventListener(t,()=>{l(),y()})),e.addEventListener("waiting",()=>{e.paused||L(!0,600)}),["playing","pause","error","ended","emptied"].forEach(t=>e.addEventListener(t,()=>{L(!1),l()})),e.addEventListener("timeupdate",()=>{e.readyState>=3&&L(!1)}),e.addEventListener("error",()=>{i.classList.add("bad"),l()},!0);let N=t=>{let s=r.getBoundingClientRect(),u=8;return Math.max(0,Math.min(1,(t.clientX-s.left-u)/(s.width-2*u)))*d()};r.addEventListener("pointerdown",t=>{if(!t.button){T=!0;try{r.setPointerCapture(t.pointerId)}catch{}i.classList.add("held"),h(N(t))}}),r.addEventListener("pointermove",t=>{T&&h(N(t))}),["pointerup","pointercancel","lostpointercapture"].forEach(t=>r.addEventListener(t,()=>{T=!1,i.classList.remove("held")})),r.addEventListener("touchstart",t=>t.preventDefault(),{passive:!1}),r.addEventListener("keydown",t=>{let s={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5}[t.key];s?(t.preventDefault(),h(P()+s)):t.key==="Home"?(t.preventDefault(),h(0)):t.key==="End"&&(t.preventDefault(),h(d()))}),G.addEventListener("click",()=>{if(e.webkitEnterFullscreen&&!e.requestFullscreen){let t=()=>{try{e.webkitEnterFullscreen()}catch{}};e.readyState>=1?t():e.addEventListener("loadedmetadata",t,{once:!0}),e.paused&&o(!0),a.used=!0}else if(e.requestFullscreen){let t=e.requestFullscreen();t&&t.catch&&t.catch(()=>{}),e.paused&&o(!0),a.used=!0}}),document.addEventListener("fullscreenchange",()=>{e.controls=document.fullscreenElement===e});let R=0;e.addEventListener("pause",()=>{R=performance.now(),a.away||n.classList.remove("auto")}),e.addEventListener("webkitendfullscreen",()=>{if(e.paused&&performance.now()-R>900){l();return}[250,700,1400].forEach(t=>setTimeout(()=>{e.paused&&!e.webkitDisplayingFullscreen&&a.seen&&!(a.used&&a.held)&&o(!1)},t))}),a.pause=()=>{!e.paused&&!e.webkitDisplayingFullscreen&&document.fullscreenElement!==e&&(a.away=!0,g=e.currentTime,e.pause())},e.addEventListener("playing",()=>{let t=g;g=null,t!==null&&Math.abs(e.currentTime-t)>.3&&(e.currentTime=t)});let O=0;return new IntersectionObserver(t=>t.forEach(s=>{a.seen=s.isIntersecting&&s.intersectionRatio>=.6,s.isIntersecting||a.pause(),clearTimeout(O),a.seen&&(O=setTimeout(A,250))}),{threshold:[0,.6]}).observe(n),C(),l(),y(),a}document.addEventListener("visibilitychange",()=>{c.forEach(n=>{document.hidden?n.pause():n.itself()})});addEventListener("pageshow",n=>{n.persisted&&c.forEach(e=>e.itself())});addEventListener("pagehide",()=>z());matchMedia("(prefers-reduced-motion: reduce)").matches||(window.filmPlayer=(n,e)=>V(n.parentElement,n,e));})();

/* AgentOS page. No library. The stage: my phone, the empty distance, my Mac with its power switch.
   One state object S; render() draws any S at once with no motion; timed steps only change S and call render().
   Rules it keeps: an off press while Q1 and Q2 are still being written waits for Q2; the Mac never wakes before its waiting message
   is on screen; one waiting message per time off; "Picked up again" shows at least 600 ms before "Let it finish" can be pressed;
   the task's own steps freeze while the Mac is off; one number per run; an earlier message can be sent again only while the Mac is idle;
   "Start again" cancels everything. Every press changes the screen at once. */
(() => {
  const D = document.documentElement;
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => RM.matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const pressFx = b => { if (!b || reduced()) return; b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 110); };

  try {
    folds(); film();
    const stage = stageInit();
    coralAct(stage);
    D.classList.add('ag-ready');
  } catch (err) {
    D.classList.remove('ag-ready'); D.classList.add('ag-fail');
    if (window.console) console.error(err);
  }

  /* ---------- the two folds: a link or an address opens its section ---------- */
  function folds() {
    const openFold = id => { const d = document.getElementById(id); if (d && d.tagName === 'DETAILS') d.open = true; };
    const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (id === 'tested' || id === 'works') openFold(id); };
    fromHash(); addEventListener('hashchange', fromHash);
  }

  /* ---------- the film: one press plays it with sound; a beat jumps to its place and stays marked while it plays ---------- */
  function film() {
    const video = $('#ag-video'), play = $('.film-play');
    if (!video || !play) return;
    const fp = window.filmPlayer ? window.filmPlayer(video, 'AgentOS') : null;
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

  /* ---------- coral below the first screen: the end's "Ask for early access", only while the stage's own coral is not in view ---------- */
  function coralAct(stage) {
    const cta = $('.ag-end .cta');
    if (!cta) return;
    const inView = el => { if (!el || !el.getClientRects().length) return false; const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
    // read where things are on every change, so a jump in scroll can never leave two corals on one screen
    const pick = () => { const c = stage && stage.coral(); cta.classList.toggle('on', inView(cta) && !(c && inView(c))); };
    let raf = 0; const soon = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; pick(); }); };
    addEventListener('scroll', soon, { passive: true }); addEventListener('resize', soon); addEventListener('ag-coral', pick);
    pick();
    D.classList.add('ag-coral');
  }

  /* ---------- the stage ---------- */
  function stageInit() {
    const stage = $('#stage'), mac = $('#mac'), macW = $('#mac-w'), sw = $('#sw'), swL = $('#sw-l'), macLab = $('#mac-lab'), macSt = $('#mac-st'), macSt2 = $('#mac-st2'), scr = $('#scr'), readout = $('#readout');
    const thread = $('#thread'), compose = $('#compose'), cmp = $('#cmp'), cmpT = $('#cmp-t'), send = $('#send'), pill = $('#pill'), finishB = $('#finish');
    const again = $('#again'), phSt = $('#ph-st'), live = $('#live'), dot = $('#dot'), gap = $('#gap'), phone = $('#phone');
    const views = { apple: $('#v-apple'), files: $('#v-files'), friday: $('#v-fri') };
    const LINES = {}; $$('#say > div').forEach(d => { LINES[d.dataset.k] = d; });
    if (!stage || !mac || !sw || !thread || !send) return null;

    /* on phones the block under the stage is as tall as the line on show. It grows smoothly, and a line that comes
       while the visitor reads further down waits until the block is back on screen, so the text being read never moves */
    const say = $('#say'), PHONE = matchMedia('(max-width: 759px)');
    let shown = null, sayA = null;
    const showLine = () => {
      if (S.line === shown) return;
      const first = shown === null, ph = PHONE.matches && !!say;
      if (ph && !first && say.getBoundingClientRect().top < 0) return;
      const h0 = ph ? say.offsetHeight : 0;
      if (sayA) { sayA.cancel(); sayA = null; }
      shown = S.line;
      Object.keys(LINES).forEach(k => LINES[k].classList.toggle('on', k === shown));
      if (!ph || first || RM.matches || !say.animate) return;
      const h1 = say.offsetHeight;
      if (h1 !== h0) sayA = say.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 220, easing: 'cubic-bezier(.23,1,.32,1)' });
    };
    addEventListener('scroll', () => { if (S && S.line !== shown) showLine(); }, { passive: true });

    const WAVE = '<svg viewBox="0 0 46 14" aria-hidden="true"><g fill="currentColor"><rect x="0" y="5" width="2" height="4" rx="1"/><rect x="5" y="3" width="2" height="8" rx="1"/><rect x="10" y="1" width="2" height="12" rx="1"/><rect x="15" y="4" width="2" height="6" rx="1"/><rect x="20" y="2" width="2" height="10" rx="1"/><rect x="25" y="5" width="2" height="4" rx="1"/><rect x="30" y="3" width="2" height="8" rx="1"/><rect x="35" y="5" width="2" height="4" rx="1"/><rect x="40" y="6" width="2" height="2" rx="1"/></g></svg>';
    const TASKS = [
      { key: 'apple', text: 'Pull four quarters of revenue for Apple.' },
      { key: 'files', text: 'Find big files I could move to Trash.', voice: 'Voice note, 0:04' },
      { key: 'friday', text: 'Add “renew passport” to my Friday to-do list.' }
    ];
    const MSG = {
      wait: 'Waiting for the Mac. I will carry on when it is back.', waitCount: 'Messages while waiting: 1',
      q3: 'Q3 revenue was missing. I found it in Apple’s results of 31 Jul 2025 and added the source.',
      doneA: 'Done. Four quarters of revenue, each with its source.',
      look: 'Looking for big files you could move to Trash.', which: 'Which one should I move? Reply with its number.',
      moved: 'One file moved to Trash.', fri: 'Added to Friday.'
    };
    const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

    /* ---------- state ---------- */
    let S;
    const fresh = () => ({
      want: 'on', mac: 'on', busy: 'none', busyId: 0, offer: 0, act: 'none', view: 'none', phase: 'idle', started: false, held: false,
      outage: null, outages: 0, thread: [], nid: 0, status: '', line: 'rest', touched: false,
      rows: { 1: 'empty', 2: 'empty', 3: 'empty', 4: 'empty' }, cuts: [], files: { shown: 0, s: {} }, fri: 0,
      finishReady: false, finishAt: 0, pickedAt: 0, pillLive: false, picked: 0, letPressed: false, resumed: false, run: 0, log: []
    });
    S = fresh();
    const idle = () => S.mac === 'on' && S.want === 'on' && S.busy === 'none' && (S.phase === 'idle' || S.phase === 'done') && !Q.st.length;
    const taskOpen = () => !(S.phase === 'idle' || S.phase === 'done');

    /* ---------- timers. "sys" steps belong to the switch and the phone; the task's own steps (Q) freeze while the Mac is off ---------- */
    const sysT = new Set();
    const later = (ms, fn) => { const id = setTimeout(() => { sysT.delete(id); fn(); }, ms); sysT.add(id); return id; };
    const Q = { st: [], frozen: false };
    const arm = s => { s.id = setTimeout(() => { if (Q.frozen || S.mac === 'off') return; Q.st = Q.st.filter(x => x !== s); s.fn(); }, Math.max(0, s.due - performance.now())); };   // a task step never runs while the Mac is off
    const qAdd = (steps, offset = 0) => { const now = performance.now(); steps.forEach(([ms, fn, tag]) => { const s = { due: now + offset + ms, rem: offset + ms, fn, tag }; Q.st.push(s); if (!Q.frozen) arm(s); }); };
    const qDrop = tag => { Q.st.filter(s => s.tag === tag).forEach(s => clearTimeout(s.id)); Q.st = Q.st.filter(s => s.tag !== tag); };
    const qFreeze = () => { const now = performance.now(); Q.frozen = true; Q.st.forEach(s => { clearTimeout(s.id); s.rem = Math.max(0, s.due - now); }); };
    const qResume = offset => { if (S.mac === 'off') return; const now = performance.now(); Q.frozen = false; Q.st.forEach(s => { s.due = now + offset + s.rem; arm(s); }); };
    const qClear = () => { Q.st.forEach(s => clearTimeout(s.id)); Q.st = []; Q.frozen = false; };
    let clockT = 0;

    /* ---------- the live region: each arriving message is read once ---------- */
    const announce = t => {
      if (!live) return;
      const p = document.createElement('span'); p.textContent = t + ' ';
      live.appendChild(p); setTimeout(() => p.remove(), 6000);
    };

    /* ---------- the dot: one small dot across the gap, once per message, both ways ---------- */
    let dotAnim = null;
    const dotStop = () => { if (dotAnim) { dotAnim.cancel(); dotAnim = null; } };
    const dotGo = (dir, half) => {
      if (reduced() || !dot || !gap) return;
      dotStop();
      const g = gap.getBoundingClientRect(), m = $('.screen', mac).getBoundingClientRect(), p = (phone || thread).getBoundingClientRect(), t = thread.getBoundingClientRect();
      const lastEl = thread.lastElementChild, last = lastEl ? lastEl.getBoundingClientRect() : t;
      let from, to;
      if (m.left >= p.right - 1) {                     // side by side: straight across the empty distance
        const y = Math.min(Math.max(dir === 'out' ? last.top + last.height / 2 : t.bottom - 20, m.top + 24), m.bottom - 24);
        from = [p.right + 8, y]; to = [m.left - 8, y];
      } else {                                         // stacked on a phone: between the thread and the Mac above it
        const x = dir === 'out' ? Math.max(t.left + 24, last.right - 28) : t.left + 32;
        from = [x, Math.max(t.top + 6, Math.min(t.bottom - 10, dir === 'out' ? last.top + 6 : t.bottom - 10))]; to = [x, m.bottom - 8];
      }
      if (dir === 'in') [from, to] = [to, from];
      if (half) to = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
      const tr = q => `translate(${(q[0] - g.left).toFixed(1)}px, ${(q[1] - g.top).toFixed(1)}px)`;
      dotAnim = dot.animate([
        { transform: tr(from), opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: half ? .5 : 1, offset: half ? .6 : .88 }, { transform: tr(to), opacity: 0 }
      ], { duration: half ? 420 : 340, easing: 'cubic-bezier(.77,0,.175,1)' });
      dotAnim.onfinish = () => { dotAnim = null; };
    };

    /* ---------- the thread ---------- */
    const push = m => { m.id = ++S.nid; S.thread.push(m); if (m.who === 'it') { announce(m.text); S.log.push(['msg', m.text, performance.now(), S.mac]); } return m; };
    const itMsg = (text, extra) => push(Object.assign({ who: 'it', text }, extra || {}));
    const keepNewest = smooth => {
      let to = thread.scrollHeight - thread.clientHeight; if (to <= 0) return;
      const last = thread.lastElementChild, cs = getComputedStyle(thread), pt = parseFloat(cs.paddingTop) || 0, pb = parseFloat(cs.paddingBottom) || 0;
      if (last && last.offsetHeight > thread.clientHeight - pt - pb) to = Math.min(to, last.offsetTop - pt);   // taller than the thread: start at its first line
      if (smooth && !reduced() && thread.scrollTo) thread.scrollTo({ top: to, behavior: 'smooth' }); else thread.scrollTop = to;
      edgeThread();
    };
    // An older message the thread's top edge would cut is faded out whole, so no message starts in the middle of a sentence or a label
    const edgeThread = () => {
      const tr = thread.getBoundingClientRect(), top = tr.top + (parseFloat(getComputedStyle(thread).paddingTop) || 0), last = thread.lastElementChild;
      $$('#thread > li', thread).forEach(li => { const r = li.getBoundingClientRect(); li.classList.toggle('part', li !== last && r.top < top - 0.5); });
    };
    let tf = 0; thread.addEventListener('scroll', () => { cancelAnimationFrame(tf); tf = requestAnimationFrame(edgeThread); }, { passive: true });
    // The Mac screen shows whole rows only: it scrolls to a row boundary, and a row the edge would cut is faded out until it fits
    const ROWS = '.view:not([hidden]) .v-top, .view:not([hidden]) thead tr, .view:not([hidden]) tbody tr, .view:not([hidden]) li';
    const keepInScreen = target => {
      if (!scr) return;
      const sr = scr.getBoundingClientRect(), st = scr.scrollTop, cs = getComputedStyle(scr), pt = parseFloat(cs.paddingTop) || 0, pb = parseFloat(cs.paddingBottom) || 0, H = sr.height;
      const pos = $$(ROWS, scr).filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(); return { e, top: r.top - sr.top + st, bot: r.bottom - sr.top + st }; });
      let s = st;
      const t = target && pos.find(q => q.e === target);
      if (t) { if (t.bot > s + H - pb) s = t.bot - (H - pb); if (t.top < s + pt) s = t.top - pt; }
      const max = Math.max(0, scr.scrollHeight - H);
      s = Math.min(Math.max(0, s), max);
      if (s > 0.5) { const n = pos.find(q => q.top - pt >= s - 0.5); if (n) s = Math.min(n.top - pt, max); }
      if (Math.abs(s - st) > 0.5) scr.scrollTop = s;
      s = scr.scrollTop;
      pos.forEach(q => { const a = q.top - s, b = q.bot - s; q.e.classList.toggle('part', (a < -0.25 && b > 0.25) || (a < H - 0.25 && b > H + 0.25)); });
    };

    /* ---------- the Mac's views ---------- */
    const status = t => { S.status = t; if (t) S.log.push(['status', t, performance.now(), S.mac]); };
    const setLine = k => { S.line = k; };
    const showView = k => { S.view = k; S.started = true; };
    const row = (q, s = 'full') => { S.rows[q] = s; };
    const lastRow = () => [4, 3, 2, 1].find(q => S.rows[q] !== 'empty') || 0;

    const APPLE = [
      [0, () => { showView('apple'); S.phase = 'rows'; status(S.resumed ? 'Picked up again' : 'Working'); render(); }],
      [300, () => { row(1); render(); }],
      [800, () => {
        row(2);
        // the Mac has already been off and back on during this task: no need to ask for the switch again
        if (S.resumed) { S.phase = 'picked'; qAdd([[300, () => { S.finishReady = true; render(); }, 'reveal']]); }
        else { S.phase = 'paused'; setLine('whatif'); }
        render(); if (S.held) { S.held = false; beginOutage(); }
      }]
    ];
    const FILES = [
      [0, () => { showView('files'); S.phase = 'looking'; status('Working'); render(); dotGo('in'); }],
      [250, () => { itMsg(MSG.look); S.files.shown = 1; render(); }],
      [330, () => { S.files.shown = 2; render(); }],
      [410, () => { S.files.shown = 3; render(); }],
      [450, () => dotGo('in')],
      [700, () => { itMsg(MSG.which); status('Asking me'); S.phase = 'asking'; S.pillLive = true; setLine('ask'); render(); }]
    ];
    const FRIDAY = [
      [0, () => { showView('friday'); S.phase = 'adding'; S.fri = 1; status('Working'); render(); }],
      [250, () => { S.fri = 2; render(); dotGo('in'); }],
      [500, () => { itMsg(MSG.fri); status('Done'); S.phase = 'done'; S.offer = Math.max(S.offer, 3); setLine('small'); render(); }]
    ];

    /* ---------- presses ---------- */
    const startTask = (k, b) => {
      S.touched = true; S.run++;
      const t = TASKS[k];
      // the Mac's view of this task starts fresh
      if (t.key === 'apple') { S.rows = { 1: 'empty', 2: 'empty', 3: 'empty', 4: 'empty' }; S.letPressed = false; S.finishReady = false; S.resumed = false; }
      if (t.key === 'files') { S.files = { shown: 0, s: {} }; S.picked = 0; S.pillLive = false; }
      if (t.key === 'friday') S.fri = 0;
      S.cuts = S.cuts.filter(c => c.act !== t.key);
      S.act = t.key; S.started = false; S.phase = 'sending';
      const m = push({ who: 'me', task: k, text: t.text, voice: t.voice, meta: '' });   // 0 to 120 ms: the message rises
      const off = S.mac === 'off';
      render(true);
      if (b && document.activeElement === b) compose.focus({ preventScroll: true });
      later(250, () => { m.meta = 'Sent'; render(); dotGo('out', off || S.mac === 'off'); });   // 250: "Sent"; 250 to 600: the dot crosses
      const steps = t.key === 'apple' ? APPLE : t.key === 'files' ? FILES : FRIDAY;
      if (!off) qAdd(steps, 600);
      else {
        qAdd(steps, 0);                                                   // stored; the Mac is off, so no work starts
        if (S.outage && !S.outage.msg && S.busy !== 'wake') { const my = busy('outage'); later(400, () => { waitMsg(); free(my); }); }
      }
    };

    const onSend = () => {
      if (!((S.phase === 'idle' || S.phase === 'done') && S.offer < 3 && Q.st.length === 0)) return;
      pressFx(send); startTask(S.offer, send);
    };

    const onFinish = () => {
      if (!(S.phase === 'picked' && S.finishReady && S.mac === 'on' && S.busy === 'none')) return;
      pressFx(finishB);
      S.letPressed = true; S.finishReady = false; S.phase = 'finishing'; S.finishAt = performance.now(); status('Working');
      S.log.push(['finish', performance.now(), S.pickedAt]);
      render(); // within 120 ms: the button is an outline and the status reads "Working"
      qAdd([
        [120, () => { row(3, 'miss'); render(); dotGo('in'); }],
        [370, () => { itMsg(MSG.q3); render(); }],
        [560, () => { row(3); render(); }],
        [700, () => dotGo('in')],
        [740, () => { row(4); render(); }],
        [950, () => { itMsg(MSG.doneA); status('Done'); S.phase = 'done'; S.offer = Math.max(S.offer, 1); setLine('checked'); render(); }]
      ]);
    };

    const onPick = n => {
      if (!(S.phase === 'asking' && S.pillLive && S.mac === 'on' && S.busy === 'none' && !S.picked)) return;
      S.picked = n; S.pillLive = false; S.phase = 'moving';
      push({ who: 'me', text: String(n), num: true });
      const had = pill.contains(document.activeElement);
      render(true);
      if (had) compose.focus({ preventScroll: true });
      qAdd([
        [120, () => dotGo('out')],
        [370, () => { S.files.s[n] = 'moved'; render(); }],
        [600, () => { [1, 2, 3].forEach(i => { if (i !== n) S.files.s[i] = 'kept'; }); render(); dotGo('in'); }],
        [850, () => { itMsg(MSG.moved); status('Done'); S.phase = 'done'; S.offer = Math.max(S.offer, 2); setLine('moved'); render(); }]
      ]);
    };

    const onReplay = (k, b) => { if (!idle()) return; pressFx(b); startTask(k, null); };

    /* ---------- the switch ---------- */
    const onSwitch = () => {
      S.touched = true;
      S.want = S.want === 'on' ? 'off' : 'on';     // the switch shows the press at once
      S.log.push(['press', S.want, performance.now()]);
      pressFx(sw); render(); settle();
    };
    // the Mac follows the switch only when the change under way has played to its end
    function settle() {
      if (S.busy !== 'none' || S.held) return;
      if (S.want === 'off' && S.mac === 'on') {
        if (S.act === 'apple' && (S.phase === 'sending' || S.phase === 'rows')) { S.held = true; render(); return; }   // Q2 first
        beginOutage();
      } else if (S.want === 'on' && S.mac === 'off') beginWake();
    }
    // a change under way owns the busy flag; only its owner can end it, so a later step can never cut another change short
    function busy(kind) { S.busy = kind; return ++S.busyId; }
    function free(my) { if (S.busyId !== my) return; S.busy = 'none'; render(); settle(); }
    function waitMsg() {
      if (!S.outage || S.outage.msg || S.mac !== 'off') return;
      S.outage.msg = true;
      itMsg(MSG.wait, { wait: true, meta: MSG.waitCount, outage: S.outage.id });
      setLine('waits'); render(); keepNewest(true);
    }
    function beginOutage() {
      const my = busy('outage'); S.mac = 'off'; S.outage = { id: ++S.outages, t0: Date.now(), msg: false };
      S.log.push(['off', performance.now()]);
      qFreeze(); dotStop(); S.finishReady = false; S.pillLive = false;
      render(); announce('My Mac, off');
      clearInterval(clockT); clockT = setInterval(() => render(), 1000);
      if (taskOpen()) later(400, () => { waitMsg(); free(my); });                                  // 400: the one waiting message
      else later(200, () => free(my));                                                            // nothing held: an idle Mac sends nothing
    }
    function beginWake() {
      const my = busy('wake');
      const o = S.outage, secs = o ? Math.round((Date.now() - o.t0) / 1000) : 0;
      clearInterval(clockT); S.frozenOff = secs;
      later(150, () => { S.mac = 'on'; S.outage = null; render(); });                                // 150: the window lights
      later(200, () => { status('Back online'); render(); announce('Back online'); });              // 200
      later(900, () => {                                                                             // 900
        const open = taskOpen() || Q.st.length > 0;
        if (open && S.started) {
          status('Picked up again'); announce('Picked up again'); S.pickedAt = performance.now();
          S.cuts.push({ id: o ? o.id : 0, act: S.act, after: S.act === 'apple' ? lastRow() : 0, secs });
          if (S.act === 'apple') setLine('test');
          qDrop('reveal');   // a reveal left from an earlier wake would come too soon
          if (S.phase === 'paused' || S.phase === 'picked') { S.phase = 'picked'; qAdd([[0, () => { S.finishReady = true; render(); }, 'reveal']]); }   // stored while frozen; runs at +600
          if (S.phase === 'asking') qAdd([[0, () => { S.pillLive = true; status('Asking me'); setLine('ask'); render(); }, 'reveal']]);
          qResume(620);                                                                                // 1,520 (a frame of margin past 600 ms): "Let it finish", the pill, or the rest of the task
        } else if (open && S.act === 'apple') {                                                        // the Apple task was sent while it was off: off and on once is enough
          S.resumed = true; status('Picked up again'); announce('Picked up again'); S.pickedAt = performance.now();
          S.cuts.push({ id: o ? o.id : 0, act: 'apple', after: 0, secs }); setLine('test');
          qResume(0);
        } else if (open) { status('Working'); qResume(0); }                                           // a task sent while it was off starts now
        else { status(S.phase === 'done' ? 'Done' : ''); qResume(0); }
        free(my);
      });
      render();
    }

    /* ---------- start again ---------- */
    const startAgain = () => {
      sysT.forEach(clearTimeout); sysT.clear(); qClear(); dotStop(); clearInterval(clockT);
      S = fresh(); render(true);
      thread.scrollTop = 0; if (scr) scr.scrollTop = 0;
      send.focus({ preventScroll: true });
    };

    /* ---------- render: any state, at once ---------- */
    const coralEl = () => {
      if ((S.phase === 'idle' || S.phase === 'done') && S.offer < 3 && !Q.st.length) return send;
      if (S.phase === 'asking' && S.pillLive && S.mac === 'on') return pill;
      if (S.phase === 'picked' && S.finishReady && S.mac === 'on') return finishB;
      if (S.held || S.busy !== 'none') return null;
      if (S.phase === 'paused' && S.mac === 'on' && S.want === 'on') return sw;
      if (taskOpen() && S.mac === 'off' && S.want === 'off') return sw;
      return null;
    };
    let lastCoral = null;
    function render(instant) {
      // the switch and the Mac
      sw.setAttribute('aria-checked', S.want === 'on' ? 'true' : 'false');
      swL.textContent = S.want === 'on' ? 'Switch the Mac off' : 'Switch the Mac back on';
      mac.classList.toggle('off', S.mac === 'off'); mac.classList.toggle('on', S.mac === 'on'); macW.classList.toggle('dark', S.mac === 'off');
      mac.dataset.act = S.view;
      macLab.textContent = S.mac === 'off' ? 'My Mac, off' : S.view === 'friday' ? 'My Mac, in Life-OS' : 'My Mac';
      Object.keys(views).forEach(k => { views[k].hidden = k !== S.view; });
      $$('#v-apple tbody tr[data-q]').forEach(tr => { tr.dataset.s = S.rows[tr.dataset.q]; });
      views.apple.classList.toggle('done', S.view === 'apple' && S.phase === 'done');
      $$('#v-files li[data-f]').forEach(li => {
        const i = +li.dataset.f, s = S.files.s[i];
        li.classList.toggle('in', i <= S.files.shown);
        if (s) li.dataset.s = s; else li.removeAttribute('data-s');
        $('.ftag', li).textContent = s === 'moved' ? 'Moved to Trash' : s === 'kept' ? 'Untouched' : '';
      });
      $$('#v-fri li[data-i]').forEach(li => li.classList.toggle('in', +li.dataset.i <= S.fri));
      renderCuts(instant);
      macSt.textContent = S.status; macSt.classList.toggle('on', !!S.status && S.mac === 'on'); macSt2.textContent = S.mac === 'on' ? S.status : ''; macSt.dataset.s = S.status === 'Done' ? 'done' : '';
      if (phSt) phSt.textContent = S.mac === 'off' ? (S.outage && S.outage.msg ? 'Waiting' : '') : S.status;
      const offFor = S.outage ? Math.floor((Date.now() - S.outage.t0) / 1000) : (S.frozenOff || 0);
      readout.textContent = fmt(offFor) + ' off, in this demo';
      readout.classList.toggle('on', S.mac === 'off');
      // the thread
      renderThread(instant);
      // the compose bar holds the next thing to do
      const mode = S.phase === 'asking' ? 'pill' : (S.phase === 'picked' && S.finishReady) || S.phase === 'finishing' ? 'finish'
        : (S.phase === 'idle' || S.phase === 'done') && S.offer < 3 && !Q.st.length ? 'send' : 'empty';
      if (compose.dataset.mode !== mode) {
        const hadFocus = compose.contains(document.activeElement) && document.activeElement !== compose;
        compose.dataset.mode = mode;
        cmp.hidden = !(mode === 'send' || mode === 'empty'); pill.hidden = mode !== 'pill'; finishB.hidden = mode !== 'finish';
        cmp.classList.toggle('empty', mode === 'empty'); send.hidden = mode !== 'send';
        if (mode === 'send') { const t = TASKS[S.offer]; cmpT.innerHTML = ''; if (t.voice) { const v = document.createElement('span'); v.className = 'vn'; v.innerHTML = WAVE; v.appendChild(document.createTextNode(t.voice)); cmpT.appendChild(v); } cmpT.appendChild(document.createTextNode(t.text)); }
        else if (mode === 'empty') cmpT.textContent = '';
        // a control that left takes the focus with it to the next one
        const fa = document.activeElement;
        if (hadFocus || fa === compose || fa === document.body) {
          const next = mode === 'send' ? send : mode === 'pill' ? $('button', pill) : mode === 'finish' ? finishB : null;
          if (next && (fa === compose || hadFocus)) next.focus({ preventScroll: true });
          else if (!next && hadFocus) compose.focus({ preventScroll: true });
        }
        keepNewest(false);
      }
      const pillOff = !(S.pillLive && S.mac === 'on');
      pill.setAttribute('aria-disabled', pillOff ? 'true' : 'false');
      finishB.setAttribute('aria-disabled', S.phase === 'finishing' ? 'true' : 'false');
      // one coral
      const c = coralEl();
      [send, pill, finishB, sw].forEach(el => el.classList.toggle('on', el === c));
      if (c !== lastCoral) { lastCoral = c; dispatchEvent(new Event('ag-coral')); }
      again.hidden = !S.touched;
      showLine();
      $$('button.b', thread).forEach(b => b.setAttribute('aria-disabled', idle() ? 'false' : 'true'));
      if (window.__agHook) window.__agHook(S);
    }

    function renderThread(instant) {
      const have = new Map($$('li', thread).map(li => [+li.dataset.id, li]));
      const ids = new Set(S.thread.map(m => m.id));
      have.forEach((li, id) => { if (!ids.has(id)) li.remove(); });
      let added = false;
      S.thread.forEach(m => {
        let li = have.get(m.id);
        if (!li) {
          li = document.createElement('li'); li.dataset.id = m.id; li.className = m.who + (m.wait ? ' wait' : '');
          let b;
          if (m.who === 'me' && m.task != null) {
            b = document.createElement('button'); b.type = 'button'; b.className = 'b'; b.dataset.task = m.task;
            if (m.voice) { const v = document.createElement('span'); v.className = 'vn'; v.innerHTML = WAVE; v.appendChild(document.createTextNode(m.voice + ' ')); b.appendChild(v); }
            b.appendChild(document.createTextNode(m.text));
            b.setAttribute('aria-describedby', 'again-tip');
            b.addEventListener('click', () => onReplay(m.task, b));
          } else { b = document.createElement('p'); b.className = 'b' + (m.num ? ' num' : ''); b.textContent = m.text; }
          const meta = document.createElement('span'); meta.className = 'meta';
          li.append(b, meta);
          if (!instant || m.who === 'me') li.classList.add('new');
          li.addEventListener('animationend', () => li.classList.remove('new'), { once: true });
          thread.appendChild(li); added = true;
        }
        const meta = $('.meta', li); if (meta.textContent !== (m.meta || '')) meta.textContent = m.meta || '';
      });
      if (added) keepNewest(!instant);
    }

    function renderCuts(instant) {
      $$('[data-cut]', scr).forEach(el => { if (!S.cuts.some(c => String(c.id) === el.dataset.cut && c.act === el.dataset.act)) el.remove(); });
      S.cuts.forEach(c => {
        if ($(`[data-cut="${c.id}"][data-act="${c.act}"]`, scr)) return;
        const words = [`Mac off, ${fmt(c.secs)} in this demo`, 'Picked up again'];
        let el;
        if (c.act === 'apple') {
          el = document.createElement('tr'); el.className = 'cut';
          const td = document.createElement('td'); td.colSpan = 3; const d = document.createElement('span'); d.className = 'cut-in';
          words.forEach(w => { const s = document.createElement('span'); s.textContent = w; d.appendChild(s); });
          td.appendChild(d); el.appendChild(td);
          const tb = $('#v-apple tbody'), after = c.after ? $(`tr[data-q="${c.after}"]`, tb) : null;
          let ref = after ? after.nextElementSibling : tb.firstElementChild;
          while (ref && ref.classList.contains('cut')) ref = ref.nextElementSibling;   // after any earlier line at the same place
          tb.insertBefore(el, ref);
        } else {
          el = document.createElement('li'); el.className = 'cut';
          const d = document.createElement('span'); d.className = 'cut-in'; words.forEach(w => { const s = document.createElement('span'); s.textContent = w; d.appendChild(s); });
          el.appendChild(d);
          (c.act === 'files' ? $('#v-files ol') : $('#v-fri ul')).appendChild(el);
        }
        el.dataset.cut = c.id; el.dataset.act = c.act;
        if (!instant) el.classList.add('in');
        requestAnimationFrame(() => keepInScreen(c.act === 'files' && S.phase === 'asking' ? null : el));   // while the Mac asks for a number, the three files stay in view first
      });
    }

    /* ---------- wire up ---------- */
    sw.addEventListener('click', onSwitch);
    send.addEventListener('click', onSend);
    finishB.addEventListener('click', onFinish);
    $$('button', pill).forEach(b => b.addEventListener('click', () => { if (pill.getAttribute('aria-disabled') === 'true') return; pressFx(b); onPick(+b.dataset.n); }));
    again.addEventListener("click", startAgain);
    const tip = document.createElement('span'); tip.id = 'again-tip'; tip.className = 'vh'; tip.textContent = 'Sends this task again.'; stage.appendChild(tip);
    // the newest change on the Mac stays in view inside its screen
    new MutationObserver(() => { const el = $$('#scr .view:not([hidden]) tr[data-s="full"], #scr .view:not([hidden]) tr[data-s="miss"], #scr .view:not([hidden]) li.in:not(.cut)').pop(); keepInScreen(el); })
      .observe(scr, { subtree: true, attributes: true, attributeFilter: ['data-s', 'class'] });
    let sf = 0; scr.addEventListener('scroll', () => { cancelAnimationFrame(sf); sf = requestAnimationFrame(() => keepInScreen(null)); }, { passive: true });

    /* ---------- size changes keep the state: a turned phone, a resized window, larger text ---------- */
    let rz = 0;
    addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { dotStop(); render(true); keepNewest(false); keepInScreen(null); }, 140); });
    RM.addEventListener && RM.addEventListener('change', () => { dotStop(); render(true); });

    render(true);
    // a read-only view for automated tests
    window.__ag = { get S() { return S; }, get Q() { return Q.st.length; }, get frozen() { return Q.frozen; }, get sys() { return sysT.size; }, coral: () => { const c = coralEl(); return c ? c.id || c.className : null; } };
    return { coral: () => coralEl() };
  }
})();
