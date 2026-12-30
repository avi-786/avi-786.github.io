(()=>{var J={play:'<path d="M8 5.6v12.8l10.4-6.4z"/>',pause:'<path d="M7 5.500h3.600v13H7zM13.400 5.500H17v13h-3.600z"/>',again:'<path d="M12 5a7 7 0 1 1-6.700 5h2.100A5 5 0 1 0 12 7v3L7.500 6 12 2z"/>',mute:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15 9.500l5 5M20 9.500l-5 5" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/>',loud:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15 9.200a4 4 0 0 1 0 5.600M17.600 6.800a7.300 7.300 0 0 1 0 10.400" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/>',full:'<path d="M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z"/>'},E=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${J[n]}</svg>`,w=n=>(n=Math.floor(n+.05),Math.floor(n/60)+":"+String(n%60).padStart(2,"0")),c=[],b=!1,U=navigator.connection||{},H=U.saveData||/2g/.test(U.effectiveType||"");var z=n=>c.forEach(e=>{e!==n&&!e.v.paused&&(e.away=!0,e.v.pause())});function V(n,e,M,W=59){let a={v:e,used:!1,away:!0,seen:!1},i=document.createElement("div");c.push(a),n.classList.add("fp-film"),e.controls=!1,e.muted=!0,e.defaultMuted=!0,e.loop=!0,e.setAttribute("playsinline",""),e.tabIndex=-1;let m=document.createElement("span");m.className="fp-big",m.innerHTML=E("play"),m.setAttribute("aria-hidden","true"),n.append(m);let p=document.createElement("button");p.type="button",p.className="fp-snd",n.append(p),H||n.classList.add("auto"),i.className="fp",i.innerHTML=`<button class="fp-p" type="button"></button><span class="fp-now" aria-hidden="true"></span><div class="fp-s" role="slider" tabindex="0" aria-label="Place in the ${M} film" aria-valuemin="0"><i></i><b></b></div><span class="fp-len" aria-hidden="true"></span><button class="fp-f" type="button" aria-label="${M} film, full screen">${E("full")}</button>`,n.after(i);let[k,X,r,j,G]=i.children,d=()=>isFinite(e.duration)&&e.duration?e.duration:W,f=null,g=null,T=!1,x=0,D="",S=0,P=()=>f??e.currentTime,y=()=>{let t=Math.min(P(),d());r.style.setProperty("--p",(t/d()).toFixed(4)),X.textContent=w(t),j.textContent=w(d()),r.setAttribute("aria-valuemax",Math.round(d())),r.setAttribute("aria-valuenow",Math.round(t)),r.setAttribute("aria-valuetext",w(t)+" of "+w(d()))},l=()=>{let t=e.error?"play":e.ended?"again":e.paused?"play":"pause";t!==D&&(D=t,k.innerHTML=E(t),k.setAttribute("aria-label",{play:"Play",pause:"Pause",again:"Play again"}[t]+", "+M+" film"),n.classList.toggle("on",t==="pause"),m.innerHTML=E(t==="again"?"again":"play"))},q=()=>{x=0,y(),e.paused||(x=requestAnimationFrame(q))},h=t=>{a.used=!0,g=null,t=Math.max(0,Math.min(d()-.05,t)),e.readyState>=1?(f=null,e.currentTime=t):(f=t,e.preload!=="auto"&&e.paused&&(e.preload="auto",e.load())),y()},L=(t,s=0)=>{clearTimeout(S);let u=()=>{n.classList.toggle("wait",t),i.classList.toggle("wait",t)};t&&s?S=setTimeout(u,s):u()},C=()=>{let t=!e.muted;p.innerHTML=E(t?"loud":"mute")+(t?"":"<span>Sound</span>"),p.setAttribute("aria-label","Turn the sound "+(t?"off":"on"))},o=t=>{i.classList.remove("bad"),z(a),a.away=a.held=!1,t&&(a.used=!0),e.muted=!b,e.readyState<3&&L(!0,t?0:900);let s=e.play();s&&s.catch&&s.catch(u=>{if(!(!u||u.name==="AbortError"))if(e.muted)I();else{e.muted=!0;let F=e.play();F&&F.catch&&F.catch(I)}})},I=()=>{L(!1),n.classList.remove("auto"),l()},$=()=>{e.paused||e.ended?o(!0):(a.used=a.held=!0,a.away=!1,n.classList.remove("auto"),e.pause())},A=()=>{H||!a.seen||!a.away||!e.paused||document.hidden||c.some(t=>t!==a&&!t.v.paused)||o(!1)};a.itself=A,a.now=()=>{a.seen=!0,A()},a.start=t=>{h(t),o(!0)},a.warm=()=>{!H&&!a.used&&e.paused&&e.readyState===0&&e.preload==="none"&&(e.preload="auto",e.load())};let B=()=>{if(innerWidth>759||e.paused||e.readyState<4)return;let t=c[c.indexOf(a)+1];t&&t.warm()};e.addEventListener("canplaythrough",()=>setTimeout(B,800)),e.addEventListener("playing",()=>setTimeout(B,800)),p.addEventListener("click",t=>{t.stopPropagation(),b=e.muted,a.used=!0,e.muted=!b,e.paused&&o(!0)}),e.addEventListener("volumechange",()=>{e.paused||(b=!e.muted),C()}),k.addEventListener("click",$),n.addEventListener("click",$),e.addEventListener("loadedmetadata",()=>{f!==null&&(e.currentTime=f,f=null),y()}),e.addEventListener("play",()=>{z(a),l(),x||q()}),e.addEventListener("playing",()=>n.classList.add("auto")),["pause","ended","seeked","timeupdate","durationchange"].forEach(t=>e.addEventListener(t,()=>{l(),y()})),e.addEventListener("waiting",()=>{e.paused||L(!0,600)}),["playing","pause","error","ended","emptied"].forEach(t=>e.addEventListener(t,()=>{L(!1),l()})),e.addEventListener("timeupdate",()=>{e.readyState>=3&&L(!1)}),e.addEventListener("error",()=>{i.classList.add("bad"),l()},!0);let N=t=>{let s=r.getBoundingClientRect(),u=8;return Math.max(0,Math.min(1,(t.clientX-s.left-u)/(s.width-2*u)))*d()};r.addEventListener("pointerdown",t=>{if(!t.button){T=!0;try{r.setPointerCapture(t.pointerId)}catch{}i.classList.add("held"),h(N(t))}}),r.addEventListener("pointermove",t=>{T&&h(N(t))}),["pointerup","pointercancel","lostpointercapture"].forEach(t=>r.addEventListener(t,()=>{T=!1,i.classList.remove("held")})),r.addEventListener("touchstart",t=>t.preventDefault(),{passive:!1}),r.addEventListener("keydown",t=>{let s={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5}[t.key];s?(t.preventDefault(),h(P()+s)):t.key==="Home"?(t.preventDefault(),h(0)):t.key==="End"&&(t.preventDefault(),h(d()))}),G.addEventListener("click",()=>{if(e.webkitEnterFullscreen&&!e.requestFullscreen){let t=()=>{try{e.webkitEnterFullscreen()}catch{}};e.readyState>=1?t():e.addEventListener("loadedmetadata",t,{once:!0}),e.paused&&o(!0),a.used=!0}else if(e.requestFullscreen){let t=e.requestFullscreen();t&&t.catch&&t.catch(()=>{}),e.paused&&o(!0),a.used=!0}}),document.addEventListener("fullscreenchange",()=>{e.controls=document.fullscreenElement===e});let R=0;e.addEventListener("pause",()=>{R=performance.now(),a.away||n.classList.remove("auto")}),e.addEventListener("webkitendfullscreen",()=>{if(e.paused&&performance.now()-R>900){l();return}[250,700,1400].forEach(t=>setTimeout(()=>{e.paused&&!e.webkitDisplayingFullscreen&&a.seen&&!(a.used&&a.held)&&o(!1)},t))}),a.pause=()=>{!e.paused&&!e.webkitDisplayingFullscreen&&document.fullscreenElement!==e&&(a.away=!0,g=e.currentTime,e.pause())},e.addEventListener("playing",()=>{let t=g;g=null,t!==null&&Math.abs(e.currentTime-t)>.3&&(e.currentTime=t)});let O=0;return new IntersectionObserver(t=>t.forEach(s=>{a.seen=s.isIntersecting&&s.intersectionRatio>=.6,s.isIntersecting||a.pause(),clearTimeout(O),a.seen&&(O=setTimeout(A,250))}),{threshold:[0,.6]}).observe(n),C(),l(),y(),a}document.addEventListener("visibilitychange",()=>{c.forEach(n=>{document.hidden?n.pause():n.itself()})});addEventListener("pageshow",n=>{n.persisted&&c.forEach(e=>e.itself())});addEventListener("pagehide",()=>z());matchMedia("(prefers-reduced-motion: reduce)").matches||(window.filmPlayer=(n,e)=>V(n.parentElement,n,e));})();

/* Life-OS page. No library. The first screen is one long sheet of paper that rolls through the years and stops on a line.
   One state object (S) decides what is on screen; render() draws any state at once with no motion, and every act ends by calling it.
   A token is raised by every valid action, so a timer, a frame or an announcement from an older action never lands. */
(() => {
  const D = document.documentElement;
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => RM.matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const press = b => { if (!b || reduced()) return; b.classList.remove('press'); void b.offsetWidth; b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 120); };
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  // a cubic-bezier curve for the roll: a slow start (the sheet has weight) and a long, soft stop
  const bez = (x1, y1, x2, y2) => {
    const A = (a, b) => 1 - 3 * b + 3 * a, B = (a, b) => 3 * b - 6 * a, C = a => 3 * a;
    const f = (t, a, b) => ((A(a, b) * t + B(a, b)) * t + C(a)) * t, df = (t, a, b) => 3 * A(a, b) * t * t + 2 * B(a, b) * t + C(a);
    return x => { if (x <= 0) return 0; if (x >= 1) return 1; let t = x; for (let i = 0; i < 8; i++) { const d = df(t, x1, x2); if (Math.abs(d) < 1e-6) break; t -= (f(t, x1, x2) - x) / d; } return f(clamp(t, 0, 1), y1, y2); };
  };
  const ROLL = bez(0.6, 0, 0.18, 1), WRITE = bez(0.23, 1, 0.32, 1);

  // the page's today: the visitor's date, never earlier than 12 Dec 2026, so no age is ever negative
  const today = () => { const n = new Date(), f = new Date(2026, 11, 12); const d = n < f ? f : n; return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const ago = (from, to) => {
    let m = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth()); if (to.getDate() < from.getDate()) m--;
    m = Math.max(0, m); const y = Math.floor(m / 12), mo = m % 12, p = [];
    if (y) p.push(y + (y === 1 ? ' year' : ' years')); if (mo) p.push(mo + (mo === 1 ? ' month' : ' months'));
    return p.length ? p.join(' and ') + ' ago' : 'This month';
  };
  const monthOf = d => MONTHS[d.getMonth()] + ' ' + d.getFullYear();

  let nb = null;
  try {
    folds(); film();
    nb = notebook();
    const dayApi = day();
    if (nb && dayApi) nb.onReset(dayApi.reset);
    coralBelow();
    D.classList.add('lo-ready');
    if (nb) nb.start();
  } catch (err) {
    D.classList.remove('lo-ready'); D.classList.add('lo-fail');
    if (window.console) console.error(err);
  }

  /* ---------- the two folds: a link or an address opens its section ---------- */
  function folds() {
    const openFold = id => { const d = document.getElementById(id); if (d && d.tagName === 'DETAILS') d.open = true; };
    const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (id === 'tested' || id === 'works') openFold(id); };
    fromHash(); addEventListener('hashchange', fromHash);
    $$('a[href="#tested"], a[href="#works"]').forEach(a => a.addEventListener('click', () => openFold(a.getAttribute('href').slice(1))));
  }

  /* ---------- the film: one press plays it with sound; a beat jumps to its place and stays marked while it plays ---------- */
  function film() {
    const video = $('#lo-video'), play = $('.film-play');
    if (!video || !play) return;
    const fp = window.filmPlayer ? window.filmPlayer(video, 'Life-OS') : null;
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

  /* ---------- the notebook ---------- */
  function notebook() {
    const stage = $('#stage'), sheet = $('#sheet'), win = $('#win'), list = $('#rows');
    if (!stage || !sheet || !win || !list) return null;
    const form = $('#wl'), input = $('#wl-in'), save = $('#save'), q1 = $('#q1'), q2 = $('#q2'), q3 = $('#q3'), again = $('#again');
    const a1 = $('#a1'), a2 = $('#a2'), a3 = $('#a3'), a3t = $('#a3-t'), src = $('#src'), ans = $('#ans');
    const roM = $('#ro-m'), roL = $('#ro-l'), live = $('#live'), yrs = $$('.yr'), row23 = $('#n2023'), endRow = $('.r.end', list);
    const LINES = {}; $$('#say > p').forEach(p => { LINES[p.dataset.k] = p; });
    const NOTES = {}; $$('#wl-note .wn').forEach(p => { NOTES[p.dataset.k] = p; });
    const LABEL = { rest: '', used: 'The note it used', none: 'No matching note found' };
    const TODAY = today();
    const AGE23 = ago(parse('2023-03-14'), TODAY);
    const SAY1 = 'Write the conclusion first. From the note saved on 14 Mar 2023, ' + AGE23 + ': “Mentor: write the conclusion first.”';
    const SAY2 = 'Your notes don’t cover this.';

    // ages beside every dated note, from the page's today
    $$('.r.n[data-d]', list).forEach(r => { const a = $('.age', r); if (a) a.textContent = ago(parse(r.dataset.d), TODAY); });

    /* ---------- state ---------- */
    const S = { goal: 'rest', chip: null, lit: 'none', to: 'top', notes: [], pressed: new Set(), lastSave: false, label: 'rest', line: 'rest', note: 'where', busy: false };
    let token = 0, y = 0, anim = null, resetHook = null, liveT = 0;
    let geo = { tops: [], rows: [], winH: 300, rowH: 64, fillH: 32, phone: false, run: false };

    const setLine = k => { S.line = k; Object.keys(LINES).forEach(n => LINES[n].classList.toggle('on', n === k)); };
    const setNote = k => { S.note = k; Object.keys(NOTES).forEach(n => NOTES[n].classList.toggle('on', n === k)); };
    const setLabel = k => { S.label = k; if (roL.textContent !== LABEL[k]) roL.textContent = LABEL[k]; };
    const say = (t, my) => { clearTimeout(liveT); live.textContent = ''; if (!t) return; liveT = setTimeout(() => { if (my === token) live.textContent = t; }, 40); };
    const showA = which => { [a1, a2, a3].forEach(a => a.classList.toggle('on', a === which)); ans.dataset.on = which ? which.id : ''; };
    const chipOn = n => { [q1, q2, q3].forEach((c, i) => c.setAttribute('aria-pressed', n === i + 1 ? 'true' : 'false')); };

    // the coral control on the stage: the next thing to press. Nothing while an act is running
    const next = () => {
      if (S.busy) return null;
      if (S.lastSave && S.notes.length && !S.pressed.has('q3')) return q3;
      const order = [['q1', q1], ['q2', q2], ['save', save]]; if (S.notes.length) order.push(['q3', q3]);
      const f = order.find(([k]) => !S.pressed.has(k)); return f ? f[1] : null;
    };
    const coral = () => {
      const c = next();
      [q1, q2, q3, save].forEach(b => b.classList.toggle('on', b === c));
      [['q1', q1], ['q2', q2], ['q3', q3]].forEach(([k, b]) => b.classList.toggle('done', S.pressed.has(k)));
      dispatchEvent(new Event('lo-coral'));
    };

    /* ---------- geometry ---------- */
    const rowsAll = () => $$('.r', list);
    const measure = () => { geo.rows = rowsAll(); geo.tops = geo.rows.map(r => r.offsetTop); };
    const rowAt = yy => { const t = geo.tops; let lo = 0, hi = t.length - 1, k = 0; while (lo <= hi) { const m = (lo + hi) >> 1; if (t[m] <= yy + 0.5) { k = m; lo = m + 1; } else hi = m - 1; } return geo.rows[k]; };
    const dateOfRow = r => {
      if (!r) return TODAY;
      if (r.classList.contains('end')) return parse(row23.dataset.d);
      if (r.classList.contains('mine')) return TODAY;
      return parse(r.dataset.d);
    };
    const firstOfYear = yr => geo.rows.find(r => r.dataset.d && r.dataset.d.startsWith(yr + '-'));
    const snap = v => { const p = geo.fillH; return Math.round(v / p) * p; };
    const maxY = () => endRow.offsetTop;
    const stopY = to => {
      if (to === 'top') return 0;
      if (to === 'n2023') return clamp(row23.offsetTop, 0, maxY());
      if (to === 'end') return clamp(geo.phone ? row23.offsetTop : snap(row23.offsetTop + geo.rowH - geo.winH * 0.5), 0, maxY());
      const yr = { y2025: '2025', y2024: '2024', y2023: '2023' }[to];
      const r = yr && firstOfYear(yr); return r ? clamp(r.offsetTop, 0, maxY()) : 0;
    };
    // the month at the top of the window, and the year tab that matches it: one truth for both
    const readout = () => {
      const d = dateOfRow(rowAt(y)); const m = monthOf(d);
      if (roM.textContent !== m) roM.textContent = m;
      const yr = String(d.getFullYear()), top = yr >= '2026' ? '2026' : yr;
      yrs.forEach(b => b.classList.toggle('cur', b.textContent === top));
    };
    const place = v => { y = v; list.style.transform = 'translate3d(0,' + (-v) + 'px,0)'; readout(); };

    const layout = () => {
      const phone = matchMedia('(max-width: 759px)').matches, land = matchMedia('(min-width: 700px) and (max-height: 560px) and (orientation: landscape)').matches;
      geo.phone = phone;
      const cs = getComputedStyle(sheet);
      geo.rowH = phone ? parseFloat(cs.getPropertyValue('--rowh')) || 70 : (parseFloat(cs.getPropertyValue('--P')) || 32) * 2;
      geo.fillH = phone ? parseFloat(cs.getPropertyValue('--fh')) || 35 : (parseFloat(cs.getPropertyValue('--P')) || 32);
      let h;
      if (phone) {
        // two whole rows, and more on a tall phone while the questions and his line still fit above the fold
        win.style.setProperty('--win-h', 2 * geo.rowH + 'px');
        const sayEl = $('#say'), bottom = sayEl.getBoundingClientRect().bottom + scrollY;
        const spare = innerHeight - 12 - bottom;
        const extra = clamp(Math.floor(spare / geo.rowH), 0, 3);
        h = 2 * geo.rowH + extra * geo.rowH;
        geo.run = false; geo.fade = extra > 0;   // on a tall phone the rows run on and fade at the window's foot
      
      } else if (land) {
        h = 2 * geo.rowH; geo.run = false; geo.fade = false;
      } else {
        // the sheet runs past the bottom of the window, so it reads as longer than the screen; its foot fades out
        const top = win.getBoundingClientRect().top + scrollY;
        h = Math.max(4 * geo.fillH * 2, Math.round(innerHeight - top + 40));
        geo.run = true; geo.fade = false;
      }
      geo.winH = h;
      win.style.setProperty('--win-h', h + 'px');
      endRow.style.setProperty('--end-h', h + 'px');
      sheet.classList.toggle('run', geo.run); sheet.classList.toggle('fade', !!geo.fade);
      const hd = $('.sh-hd', sheet); sheet.style.setProperty('--ml-top', phone && hd ? hd.offsetTop + 'px' : '0px');
      measure();
      // the phone's answer band covers the rows under the top one
      const sr = stage.getBoundingClientRect(), wr = win.getBoundingClientRect();
      stage.style.setProperty('--band-top', Math.round(wr.top - sr.top + geo.rowH) + 'px');
      stage.style.setProperty('--band-h', Math.round(h - geo.rowH) + 'px');
      stage.classList.toggle('tall', phone && h - geo.rowH >= 2 * geo.rowH);
    };

    /* ---------- the roll ---------- */
    const fullDist = () => Math.max(1, stopY('n2023'));
    // roll the sheet to v; resolves true on arrival, false if something newer took over
    const roll = (v, maxMs, my) => new Promise(res => {
      if (anim) { anim.dead = true; anim = null; }
      win.getAnimations().forEach(a => a.cancel());
      const from = y, dist = Math.abs(v - from);
      if (dist < 1) { place(v); res(my === token); return; }
      if (reduced()) {
        // no roll: the rows fade out, the sheet jumps, the rows fade back in (180 ms)
        const me = { dead: false }; anim = me;
        win.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: 'ease', fill: 'forwards' });
        setTimeout(() => {
          if (me.dead || my !== token) { res(false); return; }
          place(v); win.getAnimations().forEach(a => a.cancel());
          win.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 90, easing: 'ease' });
          setTimeout(() => { if (anim === me) anim = null; res(!me.dead && my === token); }, 90);
        }, 90);
        return;
      }
      const dur = Math.round(maxMs * clamp(Math.sqrt(dist / fullDist()), 0.42, 1));
      const me = { dead: false, t0: performance.now() }; anim = me;
      const step = now => {
        if (me.dead) { res(false); return; }
        const k = clamp((now - me.t0) / dur, 0, 1);
        place(from + (v - from) * ROLL(k));
        if (k < 1) requestAnimationFrame(step); else { anim = null; res(my === token); }
      };
      requestAnimationFrame(step);
    });
    const stopRoll = () => { if (anim) { anim.dead = true; anim = null; } win.getAnimations().forEach(a => a.cancel()); };

    /* ---------- drawing a state at once ---------- */
    const light = which => {
      geo.rows.forEach(r => r.classList.remove('lit'));
      if (which === 'n2023') row23.classList.add('lit');
      if (which === 'mine') $$('.r.mine', list).forEach(r => r.classList.add('lit'));
      list.classList.toggle('dim', which !== 'none');
      S.lit = which;
    };
    const mineRow = t => {
      const li = document.createElement('li'); li.className = 'r n mine';
      const d = document.createElement('span'); d.className = 'r-d';
      const dt = document.createElement('span'); dt.className = 'dt'; dt.textContent = 'Today';
      const k = document.createElement('span'); k.className = 'k'; k.textContent = 'My note';
      d.append(dt, k);
      const x = document.createElement('span'); x.className = 'r-x';
      const tt = document.createElement('span'); tt.className = 't'; tt.textContent = t;   // plain text, never markup
      x.append(tt);
      const app = document.createElement('span'); app.className = 'r-app';
      li.append(d, x, app); return li;
    };
    const syncMine = () => {
      $$('.r.mine', list).forEach(r => r.remove());
      const frag = document.createDocumentFragment(); S.notes.forEach(t => frag.append(mineRow(t)));
      list.prepend(frag); measure();
    };
    const fillA3 = () => { const t = S.notes[0] || ''; a3t.textContent = '“' + t + '”'; a3t.classList.toggle('long', t.length > 60); };

    const render = () => {
      stopRoll();
      if ($$('.r.mine', list).length !== S.notes.length) syncMine();
      if (S.goal === 'answered') { light('n2023'); showA(a1); setLabel('used'); chipOn(1); setLine('ans'); }
      else if (S.goal === 'refused') { light('none'); showA(a2); setLabel('rest'); chipOn(2); setLine('save'); }
      else if (S.goal === 'mine') { light('mine'); fillA3(); showA(a3); setLabel('rest'); chipOn(3); }
      else { light('none'); showA(null); setLabel('rest'); chipOn(0); }
      if (S.goal === 'rest' && !S.pressed.size && !S.notes.length) setLine('rest');
      q3.hidden = !S.notes.length;
      again.hidden = !(S.pressed.size || S.notes.length);
      S.busy = false;
      place(stopY(S.to));
      coral();
    };

    /* ---------- the acts ---------- */
    // what every valid action does first, within the same frame: anything older stops, the old reply goes
    const begin = () => {
      const my = ++token;
      stopRoll(); say('', my);
      if ($$('.r.mine', list).length !== S.notes.length) syncMine();   // a save cut short by this action still keeps its line
      light('none'); showA(null); chipOn(0);
      again.hidden = false;
      return my;
    };

    // a short landscape window cannot hold the hero and the stage: bring the reply into view with the press
    const inView = () => {
      if (innerHeight >= 560) return;
      const r = $('.ans').getBoundingClientRect(), need = r.top + Math.max(r.height, 64) + 16 - innerHeight;
      if (need > 0) scrollBy({ top: need, behavior: reduced() ? 'auto' : 'smooth' });
    };

    const ask1 = async () => {
      press(q1);
      if (S.chip === 1) return;                                   // its answer is showing or coming: feedback only
      const my = begin();
      Object.assign(S, { goal: 'answered', chip: 1, to: 'n2023', lastSave: false, busy: true });
      inView(); S.pressed.add('q1'); chipOn(1); coral(); setLabel('rest');
      // 0 to about 900 ms: the sheet rolls back through the years, the margin month running with it
      if (!(await roll(stopY('n2023'), 880, my))) return;
      light('n2023'); setLabel('used');                           // arrival: the line lit, every other row drops back
      await wait(reduced() ? 0 : 50); if (my !== token) return;
      showA(a1);                                                  // +50 to +230 ms: the answer, with its mark 1
      say(SAY1, my);
      await wait(reduced() ? 0 : 300); if (my !== token) return;
      setLine('ans'); render();                                   // then his line, and coral moves on
    };

    const ask2 = async () => {
      press(q2);
      if (S.chip === 2) return;
      const my = begin();
      Object.assign(S, { goal: 'refused', chip: 2, to: 'top', lastSave: false, busy: true });
      inView(); S.pressed.add('q2'); chipOn(2); coral(); setLabel('rest');
      if (!(await roll(stopY('end'), 650, my))) return;           // 0 to about 650 ms: to the oldest end. No row lights
      setLabel('none');
      await wait(reduced() ? 0 : 150); if (my !== token) return;
      showA(a2); say(SAY2, my);                                   // the refusal, readable while the sheet goes back
      await wait(reduced() ? 0 : 100); if (my !== token) return;
      if (!(await roll(0, 500, my))) return;                      // the sheet returns to the newest row
      setLabel('rest'); render();
    };

    const ask3 = async () => {
      press(q3);
      if (S.chip === 3 || !S.notes.length) return;
      const my = begin();
      Object.assign(S, { goal: 'mine', chip: 3, to: 'top', lastSave: false, busy: true });
      inView(); S.pressed.add('q3'); chipOn(3); coral(); setLabel('rest');
      if (!(await roll(0, 500, my))) return;
      light('mine'); fillA3(); showA(a3);
      say('Your note, saved today: ' + S.notes[0], my);
      render();
    };

    let composing = false;
    input.addEventListener('compositionstart', () => { composing = true; });
    input.addEventListener('compositionend', () => { composing = false; });
    // a line that no longer fits on one row of paper moves up to use two
    const fit = () => { input.classList.remove('two'); if (input.value && input.scrollHeight > 46) input.classList.add('two'); };
    input.addEventListener('input', fit);
    input.addEventListener('input', () => { if (S.note === 'empty' && input.value.trim()) setNote(S.notes.length ? 'saved' : 'where'); });
    // Enter saves; while accents or Hindi input are still being composed, Enter only finishes them
    input.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      if (e.isComposing || composing || e.keyCode === 229) return;
      if (form.requestSubmit) form.requestSubmit(); else doSave();
    });

    const doSave = async e => {
      if (e) e.preventDefault();
      if (composing) return;
      press(save);
      const text = input.value.replace(/\s+/g, ' ').trim().slice(0, 140);
      if (!text) { if (S.note !== 'saved') setNote('empty'); input.focus({ preventScroll: true }); return; }   // right after a save, an empty Save keeps "Saved."; otherwise it asks for words. Nothing else stops
      const my = begin();
      Object.assign(S, { goal: 'rest', chip: null, to: 'top', lastSave: true, busy: true });
      S.notes.unshift(text);                                      // kept at once: a newer action cannot lose it
      S.pressed.add('save'); coral(); setLabel('rest');
      input.value = ''; fit(); setNote('saved'); setLine('save');
      if (!(await roll(0, 500, my))) return;
      // the line is written on top: the rows slide down one row and the new line fades in
      syncMine();
      const first = $('.r.mine', list); if (first) first.classList.add('new');
      q3.hidden = false; if (!q3.dataset.seen) { q3.dataset.seen = '1'; q3.classList.add('new'); }
      setNote('saved'); setLine('save');
      if (!reduced()) {
        const h = geo.rowH, t0 = performance.now(), me = { dead: false }; anim = me;
        await new Promise(res => { const step = now => { if (me.dead) return res(); const k = clamp((now - t0) / 240, 0, 1); place(h * (1 - WRITE(k))); if (k < 1) requestAnimationFrame(step); else { anim = null; res(); } };
          place(h); requestAnimationFrame(step); });
        if (my !== token) return;
      }
      render();
    };
    form.addEventListener('submit', doSave);

    const toYear = async b => {
      press(b);
      const my = begin();
      Object.assign(S, { goal: 'year', chip: null, to: b.dataset.to, lastSave: false, busy: false });
      S.pressed.add('year'); coral(); setLabel('rest');
      if (S.line === 'ans') setLine(S.notes.length ? 'save' : 'rest');
      if (!(await roll(stopY(b.dataset.to), 600, my))) return;
      render();
    };

    const restart = async () => {
      press(again);
      const my = ++token;
      stopRoll(); say('', my);
      Object.assign(S, { goal: 'rest', chip: null, to: 'top', notes: [], lastSave: false, busy: false });
      S.pressed.clear();
      syncMine(); input.value = ''; fit(); setNote('where'); setLine('rest'); setLabel('rest');
      q3.hidden = true; delete q3.dataset.seen; q3.classList.remove('new');
      light('none'); showA(null); chipOn(0);
      if (resetHook) resetHook();
      coral();
      q1.focus({ preventScroll: true });
      if (!(await roll(0, 400, my))) return;
      render();
    };

    // the mark 1 is a link to its source: the lit row takes the focus
    row23.addEventListener('blur', () => row23.classList.remove('to'));
    src.addEventListener('click', e => {
      e.preventDefault();
      if (S.lit !== 'n2023') return;
      row23.classList.add('to'); row23.focus({ preventScroll: true });   // the ring shows for a tap or a click too, not only for keys
      const r = row23.getBoundingClientRect(), bar = ($('header.bar') || { getBoundingClientRect: () => ({ bottom: 0 }) }).getBoundingClientRect().bottom;
      if (r.top < bar || r.bottom > innerHeight) window.scrollBy({ top: r.top - bar - 80, behavior: reduced() ? 'auto' : 'smooth' });
    });

    q1.addEventListener('click', ask1);
    q2.addEventListener('click', ask2);
    q3.addEventListener('click', ask3);
    yrs.forEach(b => b.addEventListener('click', () => toYear(b)));
    again.addEventListener('click', restart);

    /* ---------- size changes keep the state: a turned phone, a resized window, larger text ---------- */
    const relayout = () => {
      ++token;
      if (S.goal === 'rest' && S.lastSave) { setNote('saved'); setLine('save'); }
      layout(); render();
    };
    let rz = 0, lw = innerWidth, lh = innerHeight;
    addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => {
      if (innerWidth === lw && Math.abs(innerHeight - lh) < 100) return;   // a phone's browser bar showing or hiding is not a new layout
      lw = innerWidth; lh = innerHeight; relayout();
    }, 140); });
    if ('ResizeObserver' in window) {
      let roT = 0, sizes = '';
      const watch = [$('.q'), $('.one'), $('.st-label'), q1, $('.r-x', list)].filter(Boolean);
      const ro = new ResizeObserver(() => { clearTimeout(roT); roT = setTimeout(() => {
        const k = watch.map(e => e.offsetHeight).join(','); if (k === sizes) return;
        const first = !sizes; sizes = k; if (first) return;
        relayout();
      }, 120); });
      watch.forEach(e => ro.observe(e));
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!S.busy) { layout(); render(); } });

    layout(); render();
    // a read-only view for the automated checks
    window.__lo = {
      get S() { return { goal: S.goal, chip: S.chip, lit: S.lit, to: S.to, notes: S.notes.slice(), pressed: [...S.pressed], line: S.line, note: S.note, label: S.label, busy: S.busy, lastSave: S.lastSave }; },
      get y() { return y; }, get token() { return token; }, get rolling() { return !!anim; }, geo: () => ({ winH: geo.winH, rowH: geo.rowH, fillH: geo.fillH, phone: geo.phone, run: geo.run, fade: !!geo.fade }),
      stopY, today: () => TODAY.getFullYear() + '-' + String(TODAY.getMonth() + 1).padStart(2, '0') + '-' + String(TODAY.getDate()).padStart(2, '0'), age23: AGE23, monthAtTop: () => monthOf(dateOfRow(rowAt(y))), coral: () => (next() || {}).id || null
    };
    return {
      onReset(f) { resetHook = f; },
      start() {
        layout(); render();
        // the paper waits for the site's light, so its first frame already has it; never longer than 900 ms
        const t0 = performance.now(), noLight = matchMedia('(prefers-reduced-transparency: reduce)').matches;
        const look = () => {
          const l = document.getElementById('light');
          if (noLight || (l && l.classList.contains('on')) || performance.now() - t0 > 900) D.classList.add('lo-lit'); else requestAnimationFrame(look);
        };
        look();
      }
    };
  }

  /* ---------- the day sheet ---------- */
  function day() {
    const sh = $('#dsheet'), btn = $('#ds-btn'); if (!sh || !btn) return null;
    const LINES = {}; $$('#day-say > p').forEach(p => { LINES[p.dataset.k] = p; });
    const tds = $$('.ds-todo [data-day="today"] .td', sh), rts = $$('.ds-rout [data-day="today"] .rt', sh), past = $$('.ds-rout [data-day="past"] .rt', sh);
    const WORD = { done: 'done', missed: 'missed', none: 'not reported' }, NEXT = { done: 'missed', missed: 'none', none: 'done' };
    const START = ['done', 'none', 'none'];
    const D2 = { day: 'today', todo: [false, false], rout: START.slice(), line: null };
    let tok = 0;
    const setLine = k => { D2.line = k; Object.keys(LINES).forEach(n => LINES[n].classList.toggle('on', n === k)); };
    const draw = () => {
      sh.dataset.day = D2.day; sh.classList.remove('swap');
      tds.forEach((b, i) => b.setAttribute('aria-pressed', D2.todo[i] ? 'true' : 'false'));
      rts.forEach((b, i) => { b.dataset.s = D2.rout[i]; $('.rw', b).textContent = WORD[D2.rout[i]]; b.setAttribute('aria-label', $('.rn', b).textContent + ': ' + WORD[D2.rout[i]] + '. Press to change.'); });
      // that day keeps what it said; beside it, today's mark where the two differ
      past.forEach((li, i) => { const w = $('.was', li); w.textContent = D2.rout[i] !== li.dataset.s ? 'Today: ' + WORD[D2.rout[i]] : ''; });
    };
    tds.forEach((b, i) => b.addEventListener('click', () => { if (D2.day !== 'today') return; D2.todo[i] = !D2.todo[i]; draw(); }));
    rts.forEach((b, i) => b.addEventListener('click', () => { if (D2.day !== 'today') return; D2.rout[i] = NEXT[D2.rout[i]]; draw(); setLine('routine'); }));
    btn.addEventListener('click', () => {
      press(btn); btn.dataset.done = '1'; dispatchEvent(new Event('lo-coral'));
      const go = D2.day === 'today' ? 'past' : 'today', my = ++tok;
      D2.day = go;                                                  // the state changes now; the sheet shows it after 180 ms
      sh.classList.add('swap');
      setTimeout(() => {
        if (my !== tok) return;
        draw(); if (go === 'past') setLine('back');
      }, reduced() ? 90 : 180);
    });
    draw();
    return { reset() { tok++; D2.day = 'today'; D2.todo = [false, false]; D2.rout = START.slice(); setLine(null); delete btn.dataset.done; draw(); dispatchEvent(new Event('lo-coral')); },
      get state() { return { day: D2.day, todo: D2.todo.slice(), rout: D2.rout.slice(), line: D2.line }; } };
  }

  /* ---------- coral below the first screen: only the top-most control in view not yet pressed, and only when the stage shows none ---------- */
  function coralBelow() {
    const list = [$('#ds-btn'), $('.lo-end .cta')].filter(Boolean), hero = $$('#q1, #q2, #q3, #save');
    if (!list.length || !('IntersectionObserver' in window)) { const b = $('#ds-btn'); if (b) b.classList.add('on'); return; }
    const seen = new Map();
    const pick = () => {
      let top = null;
      if (!hero.some(b => b.classList.contains('on') && seen.get(b))) top = list.find(el => el.dataset.done !== '1' && seen.get(el)) || null;
      list.forEach(el => el.classList.toggle('on', el === top));
    };
    const io = new IntersectionObserver(es => { es.forEach(e => seen.set(e.target, e.isIntersecting)); pick(); });
    hero.concat(list).forEach(el => io.observe(el));
    addEventListener('lo-coral', pick);
    $('.lo-end .cta').addEventListener('click', e => { e.currentTarget.dataset.done = '1'; });
    D.classList.add('lo-coral');
  }
})();
