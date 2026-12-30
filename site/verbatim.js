(()=>{var J={play:'<path d="M8 5.6v12.8l10.4-6.4z"/>',pause:'<path d="M7 5.500h3.600v13H7zM13.400 5.500H17v13h-3.600z"/>',again:'<path d="M12 5a7 7 0 1 1-6.700 5h2.100A5 5 0 1 0 12 7v3L7.500 6 12 2z"/>',mute:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15 9.500l5 5M20 9.500l-5 5" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/>',loud:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15 9.200a4 4 0 0 1 0 5.600M17.600 6.800a7.300 7.300 0 0 1 0 10.400" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/>',full:'<path d="M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z"/>'},E=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${J[n]}</svg>`,w=n=>(n=Math.floor(n+.05),Math.floor(n/60)+":"+String(n%60).padStart(2,"0")),c=[],b=!1,U=navigator.connection||{},H=U.saveData||/2g/.test(U.effectiveType||"");var z=n=>c.forEach(e=>{e!==n&&!e.v.paused&&(e.away=!0,e.v.pause())});function V(n,e,M,W=59){let a={v:e,used:!1,away:!0,seen:!1},i=document.createElement("div");c.push(a),n.classList.add("fp-film"),e.controls=!1,e.muted=!0,e.defaultMuted=!0,e.loop=!0,e.setAttribute("playsinline",""),e.tabIndex=-1;let m=document.createElement("span");m.className="fp-big",m.innerHTML=E("play"),m.setAttribute("aria-hidden","true"),n.append(m);let p=document.createElement("button");p.type="button",p.className="fp-snd",n.append(p),H||n.classList.add("auto"),i.className="fp",i.innerHTML=`<button class="fp-p" type="button"></button><span class="fp-now" aria-hidden="true"></span><div class="fp-s" role="slider" tabindex="0" aria-label="Place in the ${M} film" aria-valuemin="0"><i></i><b></b></div><span class="fp-len" aria-hidden="true"></span><button class="fp-f" type="button" aria-label="${M} film, full screen">${E("full")}</button>`,n.after(i);let[k,X,r,j,G]=i.children,d=()=>isFinite(e.duration)&&e.duration?e.duration:W,f=null,g=null,T=!1,x=0,D="",S=0,P=()=>f??e.currentTime,y=()=>{let t=Math.min(P(),d());r.style.setProperty("--p",(t/d()).toFixed(4)),X.textContent=w(t),j.textContent=w(d()),r.setAttribute("aria-valuemax",Math.round(d())),r.setAttribute("aria-valuenow",Math.round(t)),r.setAttribute("aria-valuetext",w(t)+" of "+w(d()))},l=()=>{let t=e.error?"play":e.ended?"again":e.paused?"play":"pause";t!==D&&(D=t,k.innerHTML=E(t),k.setAttribute("aria-label",{play:"Play",pause:"Pause",again:"Play again"}[t]+", "+M+" film"),n.classList.toggle("on",t==="pause"),m.innerHTML=E(t==="again"?"again":"play"))},q=()=>{x=0,y(),e.paused||(x=requestAnimationFrame(q))},h=t=>{a.used=!0,g=null,t=Math.max(0,Math.min(d()-.05,t)),e.readyState>=1?(f=null,e.currentTime=t):(f=t,e.preload!=="auto"&&e.paused&&(e.preload="auto",e.load())),y()},L=(t,s=0)=>{clearTimeout(S);let u=()=>{n.classList.toggle("wait",t),i.classList.toggle("wait",t)};t&&s?S=setTimeout(u,s):u()},C=()=>{let t=!e.muted;p.innerHTML=E(t?"loud":"mute")+(t?"":"<span>Sound</span>"),p.setAttribute("aria-label","Turn the sound "+(t?"off":"on"))},o=t=>{i.classList.remove("bad"),z(a),a.away=a.held=!1,t&&(a.used=!0),e.muted=!b,e.readyState<3&&L(!0,t?0:900);let s=e.play();s&&s.catch&&s.catch(u=>{if(!(!u||u.name==="AbortError"))if(e.muted)I();else{e.muted=!0;let F=e.play();F&&F.catch&&F.catch(I)}})},I=()=>{L(!1),n.classList.remove("auto"),l()},$=()=>{e.paused||e.ended?o(!0):(a.used=a.held=!0,a.away=!1,n.classList.remove("auto"),e.pause())},A=()=>{H||!a.seen||!a.away||!e.paused||document.hidden||c.some(t=>t!==a&&!t.v.paused)||o(!1)};a.itself=A,a.now=()=>{a.seen=!0,A()},a.start=t=>{h(t),o(!0)},a.warm=()=>{!H&&!a.used&&e.paused&&e.readyState===0&&e.preload==="none"&&(e.preload="auto",e.load())};let B=()=>{if(innerWidth>759||e.paused||e.readyState<4)return;let t=c[c.indexOf(a)+1];t&&t.warm()};e.addEventListener("canplaythrough",()=>setTimeout(B,800)),e.addEventListener("playing",()=>setTimeout(B,800)),p.addEventListener("click",t=>{t.stopPropagation(),b=e.muted,a.used=!0,e.muted=!b,e.paused&&o(!0)}),e.addEventListener("volumechange",()=>{e.paused||(b=!e.muted),C()}),k.addEventListener("click",$),n.addEventListener("click",$),e.addEventListener("loadedmetadata",()=>{f!==null&&(e.currentTime=f,f=null),y()}),e.addEventListener("play",()=>{z(a),l(),x||q()}),e.addEventListener("playing",()=>n.classList.add("auto")),["pause","ended","seeked","timeupdate","durationchange"].forEach(t=>e.addEventListener(t,()=>{l(),y()})),e.addEventListener("waiting",()=>{e.paused||L(!0,600)}),["playing","pause","error","ended","emptied"].forEach(t=>e.addEventListener(t,()=>{L(!1),l()})),e.addEventListener("timeupdate",()=>{e.readyState>=3&&L(!1)}),e.addEventListener("error",()=>{i.classList.add("bad"),l()},!0);let N=t=>{let s=r.getBoundingClientRect(),u=8;return Math.max(0,Math.min(1,(t.clientX-s.left-u)/(s.width-2*u)))*d()};r.addEventListener("pointerdown",t=>{if(!t.button){T=!0;try{r.setPointerCapture(t.pointerId)}catch{}i.classList.add("held"),h(N(t))}}),r.addEventListener("pointermove",t=>{T&&h(N(t))}),["pointerup","pointercancel","lostpointercapture"].forEach(t=>r.addEventListener(t,()=>{T=!1,i.classList.remove("held")})),r.addEventListener("touchstart",t=>t.preventDefault(),{passive:!1}),r.addEventListener("keydown",t=>{let s={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5}[t.key];s?(t.preventDefault(),h(P()+s)):t.key==="Home"?(t.preventDefault(),h(0)):t.key==="End"&&(t.preventDefault(),h(d()))}),G.addEventListener("click",()=>{if(e.webkitEnterFullscreen&&!e.requestFullscreen){let t=()=>{try{e.webkitEnterFullscreen()}catch{}};e.readyState>=1?t():e.addEventListener("loadedmetadata",t,{once:!0}),e.paused&&o(!0),a.used=!0}else if(e.requestFullscreen){let t=e.requestFullscreen();t&&t.catch&&t.catch(()=>{}),e.paused&&o(!0),a.used=!0}}),document.addEventListener("fullscreenchange",()=>{e.controls=document.fullscreenElement===e});let R=0;e.addEventListener("pause",()=>{R=performance.now(),a.away||n.classList.remove("auto")}),e.addEventListener("webkitendfullscreen",()=>{if(e.paused&&performance.now()-R>900){l();return}[250,700,1400].forEach(t=>setTimeout(()=>{e.paused&&!e.webkitDisplayingFullscreen&&a.seen&&!(a.used&&a.held)&&o(!1)},t))}),a.pause=()=>{!e.paused&&!e.webkitDisplayingFullscreen&&document.fullscreenElement!==e&&(a.away=!0,g=e.currentTime,e.pause())},e.addEventListener("playing",()=>{let t=g;g=null,t!==null&&Math.abs(e.currentTime-t)>.3&&(e.currentTime=t)});let O=0;return new IntersectionObserver(t=>t.forEach(s=>{a.seen=s.isIntersecting&&s.intersectionRatio>=.6,s.isIntersecting||a.pause(),clearTimeout(O),a.seen&&(O=setTimeout(A,250))}),{threshold:[0,.6]}).observe(n),C(),l(),y(),a}document.addEventListener("visibilitychange",()=>{c.forEach(n=>{document.hidden?n.pause():n.itself()})});addEventListener("pageshow",n=>{n.persisted&&c.forEach(e=>e.itself())});addEventListener("pagehide",()=>z());matchMedia("(prefers-reduced-motion: reduce)").matches||(window.filmPlayer=(n,e)=>V(n.parentElement,n,e));})();

/* Verbatim page. No library. One drawing canvas: the wall of saved reels (the light behind the page is shared/site.js's own).
   The wall opens close on a few reels and pulls back once; the pointer or a finger looks through it; a question folds it into one reel.
   States: rest, folding, answered, opening, sweeping, refused. Every press is answered at once. */
(() => {
  const D = document.documentElement;
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => RM.matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease = { out: t => 1 - Math.pow(1 - t, 3), inOut: t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) };
  const EIO = 'cubic-bezier(0.77, 0, 0.175, 1)';
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const press = b => { if (reduced()) return; b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 110); };
  const fmt = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  const live = $('#live');
  const barBottom = () => { const b = $('header.bar'); return b ? b.getBoundingClientRect().bottom : 0; };
  // after a press, move the page just enough that what arrived is on screen, never pushing the pressed control under the bar
  const keepInView = (bottom, top) => {
    const over = bottom - (innerHeight - 16); if (over <= 0) return;
    const dy = Math.min(over, Math.max(0, top - barBottom() - 8)); if (dy < 1) return;
    window.scrollBy({ top: dy, behavior: reduced() ? 'auto' : 'smooth' });
  };
  const say = t => { if (!live) return; live.textContent = ''; setTimeout(() => { live.textContent = t; }, 30); };

  let wall = null;
  try {
    folds(); film();
    wall = wallInit();
    tenAct(); memoAct(); coralAct();
    // ready: blocks already on screen show at once; the rest fade in once as they arrive
    const blocks = $$('.rv');
    blocks.forEach(b => { const r = b.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) b.classList.add('in'); });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
      blocks.forEach(b => { if (!b.classList.contains('in')) io.observe(b); });
    } else blocks.forEach(b => b.classList.add('in'));
    D.classList.add('vb-ready');
    if (wall) wall.start();
  } catch (err) {
    D.classList.remove('vb-ready'); D.classList.add('vb-fail');
    if (window.console) console.error(err);
  }

  /* ---------- the two folds: a link or an address opens its section ---------- */
  function folds() {
    const openFold = id => { const d = document.getElementById(id); if (d && d.tagName === 'DETAILS') { d.open = true; const b = d.closest('.rv'); if (b) b.classList.add('in'); } };
    const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (id === 'tested' || id === 'works') openFold(id); };
    fromHash(); addEventListener('hashchange', fromHash);
    $$('a[href="#tested"], a[href="#works"]').forEach(a => a.addEventListener('click', () => openFold(a.getAttribute('href').slice(1))));
  }

  /* ---------- the film: one press plays it with sound; a beat jumps to its place and stays marked while it plays ---------- */
  function film() {
    const video = $('#vb-video'), play = $('.film-play');
    if (!video || !play) return;
    const fp = window.filmPlayer ? window.filmPlayer(video, 'Verbatim') : null;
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

  /* ---------- ten videos, as an act ---------- */
  function tenAct() {
    const act = $('#ten'), btn = $('#ask-ten'), ans = $('#ten-ans'), card = $('#today');
    if (!act || !btn || !ans || !card) return;
    const g1 = $('#ten-grow'), g2 = $('#today-grow'), dupe = $('.dupe', card);
    let done = false, merged = false, t0 = 0;
    const open = g => { if (!g) return; g.classList.add('on'); setTimeout(() => g.classList.add('open'), reduced() ? 0 : 520); };
    const merge = () => { if (dupe) { dupe.classList.add('merged'); merged = true; } };
    // the two copies of one video slide into one once the card is on screen, so a phone that meets it lower down sees it too
    const mergeWhenSeen = () => {
      if (!dupe) return;
      if (!('IntersectionObserver' in window)) { setTimeout(merge, reduced() ? 0 : 1000); return; }
      const io = new IntersectionObserver(es => {
        if (!es.some(e => e.isIntersecting)) return;
        io.disconnect(); setTimeout(merge, reduced() ? 0 : Math.max(250, 1000 - (performance.now() - t0)));
      }, { threshold: .9 });
      io.observe(dupe);
    };
    btn.addEventListener('click', async () => {
      press(btn);
      if (done) return; done = true; t0 = performance.now();
      const rm = reduced();
      btn.dataset.done = '1'; btn.classList.remove('on'); dispatchEvent(new Event('vb-pressed'));   // it turns to an outline, like the first questions
      act.classList.add('lit');                              // 0 to 250 ms: lessons 3 and 7 light, the other eight dim
      await wait(rm ? 0 : 250); ans.classList.add('on');     // 250 to 500: the answer, in room that opens for it
      open(g1);
      if (g1) keepInView(g1.getBoundingClientRect().top + g1.firstElementChild.scrollHeight, btn.getBoundingClientRect().top);
      say('Try a timed set. Review the questions that ran long. GMAT lesson 3 and GMAT lesson 7.');
      await wait(rm ? 0 : 150); card.classList.add('on'); open(g2);   // 400 to 900: the Today card rises in
      mergeWhenSeen();                                                  // then its two copies of one video slide into one
    });
    // press the card's reels to see the two copies slide together again
    if (dupe) dupe.addEventListener('click', () => {
      press(dupe);
      if (!merged) return;
      dupe.classList.remove('merged');
      setTimeout(() => dupe.classList.add('merged'), reduced() ? 220 : 300);
    });
  }

  /* ---------- the memo arrives ---------- */
  function memoAct() {
    const btn = $('#save'), memo = $('#memo'), ep = $('#ep'), epw = $('.ep-w');
    if (!btn || !memo || !ep || !epw) return;
    ep.setAttribute('aria-live', 'polite');
    btn.addEventListener('click', () => {
      press(btn);
      if (memo.classList.contains('on')) return;
      btn.setAttribute('aria-pressed', 'true'); btn.dataset.done = '1'; btn.classList.remove('on'); dispatchEvent(new Event('vb-pressed'));
      memo.classList.add('on');
      // its first line shows on the same screen as the button (less the memo's rise, which is still at its start)
      const instr = btn.closest('.instr') || btn, line = $('.pp-line', memo), m = new DOMMatrix(getComputedStyle(memo).transform);
      if (line) keepInView(line.getBoundingClientRect().bottom - m.m42, instr.getBoundingClientRect().top);
      say('Sample memo. My 7 a.m. memo.');
    });
    const cites = $$('.cite', memo);
    cites.forEach(c => c.addEventListener('click', () => {
      press(c);
      const open = c.getAttribute('aria-expanded') !== 'true';
      cites.forEach(o => o.setAttribute('aria-expanded', 'false'));
      if (open) { c.setAttribute('aria-expanded', 'true'); ep.textContent = c.dataset.ep; epw.classList.add('on'); }
      else { epw.classList.remove('on'); setTimeout(() => { if (!epw.classList.contains('on')) ep.textContent = ''; }, 200); }   // a closed name is gone for screen readers too
    }));
  }

  /* ---------- coral below the first screen: only the top-most control in view not yet pressed ---------- */
  function coralAct() {
    const list = [$('#ask-ten'), $('#save'), $('.vb-end .cta')].filter(Boolean), hero = $$('#ask1, #ask2');
    if (!list.length || !('IntersectionObserver' in window)) return;   // without an observer each keeps its own look
    const seen = new Map();
    const pick = () => {
      let top = null;
      if (!hero.some(b => b.classList.contains('on') && seen.get(b))) top = list.find(el => el.dataset.done !== '1' && seen.get(el)) || null;
      list.forEach(el => el.classList.toggle('on', el === top));   // no fade: coral moves at once, as on the wall's questions
    };
    const io = new IntersectionObserver(es => { es.forEach(e => seen.set(e.target, e.isIntersecting)); pick(); });
    hero.concat(list).forEach(el => io.observe(el));
    addEventListener('vb-pressed', pick);
    D.classList.add('vb-coral');
  }

  /* ---------- the wall ---------- */
  function wallInit() {
    const stage = $('#stage'), field = $('#field'), cv = $('#wall');
    if (!stage || !field || !cv || !cv.getContext) return null;
    const ctx = cv.getContext('2d');
    const tip = $('#tip'), count = $('#count'), countN = $('#count-n'), reel = $('#reel'), clip = $('#clip'), sub = $('#sub'), replay = $('#replay'), clipNow = $('#clip-now');
    const nope = $('#nope'), wlive = $('#wall-live'), lineSr = $('#line-sr'), again = $('#again'), ask1 = $('#ask1'), ask2 = $('#ask2');
    const asks = $('.asks', stage), sayBox = $('#say'), stTop = $('.st-top', stage), ansEl = $('#ans'), meta = $('.meta', clip);
    const scene = $('.scene', reel), fillEl = $('.clip-fill', clip), headEl = $('.clip-head', clip), barEl = $('.clip-bar', clip), rpf = $('.reel-pf', reel);
    const LINES = { rest: $('#s-rest'), ten: $('#s-ten'), ans: $('#s-ans'), no: $('#s-no') };
    const ANSWER = 'Ask what success looks like in the first 90 days.';
    const SPOKEN = '…and before you leave, ask what success looks like in the first 90 days.';
    const T_TITLE = '3 lines to close any interview';
    // sample titles. 0 soft skills, 1 video editing, 2 travel, 3 health and fitness, 4 finance, 5 investing, 6 AI tools
    const TITLES = [
      ['5 habits of calm speakers', 0], ['Cut on the beat', 1], ['Pack light for a week', 2], ['Ten-minute core workout', 3], ['Build a monthly budget', 4], ['What an index fund is', 5], ['Prompts that save an hour', 6],
      ['How to give feedback kindly', 0], ['Video editing, step 2', 1], ['Book flights early for less', 2], ['Morning stretch routine', 3], ['Emergency fund basics', 4], ['Read a balance sheet fast', 5], ['Summarise a long PDF', 6],
      ['Small talk that does not stall', 0], ['Colour grade in three moves', 1], ['A day in an old hill town', 2], ['Sleep better tonight', 3], ['Read a credit card statement', 4], ['Why fees matter over 20 years', 5], ['Automate a weekly report', 6],
      ['Say no without guilt', 0], ['Clean up voice audio', 1], ['What to carry on a night train', 2], ['Fix your desk posture', 3], ['Pay off the smallest debt first', 4], ['Rebalance once a year', 5], ['Turn notes into a slide outline', 6],
      ['Slow down when you speak', 0], ['Video editing, step 5', 1], ['Beat jet lag in two days', 2], ['High-protein breakfast ideas', 3], ['Tax basics for a first job', 4], ['Compounding, explained simply', 5], ['Ask a chatbot better questions', 6],
      ['Run a short meeting', 0], ['Pick music that fits', 1], ['A walk after every meal', 3], ['Write an email people answer', 0], ['Captions that are easy to read', 1], ['Stretch after a long flight', 3]
    ];
    const NT = TITLES.length;   // 41, so the same title never sits within six tiles of itself
    const N = 1000;

    sub.innerHTML = SPOKEN.split(' ').map(w => '<span class="sw">' + w + '</span>').join(' ');
    sub.setAttribute('aria-hidden', 'true');   // screen readers get the line once, from #line-sr, when it has played
    const words = $$('.sw', sub);
    field.tabIndex = 0; field.setAttribute('role', 'group');

    /* tile looks: seven lifted tones, so the wall reads as a wall of reels and still sits below the words. No faces, no brands. */
    const PAL = [
      ['#52638a', '#334163', 6], ['#665878', '#3f3651', 5], ['#4a7473', '#2c4849', 5], ['#826d4d', '#544631', 5], ['#466292', '#2a3f62', 5],
      ['#7f5850', '#523832', 3], ['#637457', '#404c38', 3]
    ];
    const NM = 7;
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const pickPal = () => { let tot = 0; PAL.forEach(p => (tot += p[2])); let r = rnd() * tot, p = 0; while (r > PAL[p][2]) { r -= PAL[p][2]; p++; } return p; };
    const palOf = new Uint8Array(N); for (let i = 0; i < N; i++) palOf[i] = pickPal();

    const rr = (g, x, y, w, h, r) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); };
    const arch = (g, x, y, w, h) => { const r = w / 2; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + r); g.arc(x + r, y + r, r, Math.PI, 0); g.lineTo(x + w, y + h); g.closePath(); g.fill(); };
    // look 0: a reel. look 1: the same reel under the passing light. look 2: a reel that carries its title, so no caption bars and a darker foot for the words
    const drawMotif = (g, x, y, w, h, p, m, look) => {
      const [c1, c2] = PAL[p], cap = look !== 2;
      const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, c1); gr.addColorStop(1, c2);
      g.save(); rr(g, x, y, w, h, Math.min(w, h) * 0.12); g.clip(); g.fillStyle = gr; g.fillRect(x, y, w, h);
      const ink = 'rgba(250,244,232,';
      if (m === 0) { g.fillStyle = ink + '.16)'; arch(g, x + w * .2, y + h * .2, w * .6, h * .36); if (cap) { g.fillStyle = ink + '.42)'; g.fillRect(x + w * .12, y + h * .7, w * .7, h * .04); g.fillRect(x + w * .12, y + h * .77, w * .44, h * .04); } }
      else if (m === 1) { g.fillStyle = ink + '.13)'; g.fillRect(x, y + h * .12, w, h * .4); if (cap) { g.fillStyle = ink + '.42)'; g.fillRect(x + w * .1, y + h * .62, w * .5, h * .045); g.fillStyle = ink + '.28)'; g.fillRect(x + w * .3, y + h * .69, w * .56, h * .045); g.fillStyle = ink + '.36)'; g.fillRect(x + w * .1, y + h * .76, w * .34, h * .045); } }
      else if (m === 2) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x, y + h * .58, w, h * .42); g.fillStyle = ink + '.17)'; g.beginPath(); g.moveTo(x, y + h * .58); g.lineTo(x + w * .38, y + h * .36); g.lineTo(x + w * .7, y + h * .5); g.lineTo(x + w, y + h * .42); g.lineTo(x + w, y + h * .58); g.closePath(); g.fill(); g.fillStyle = ink + '.36)'; g.beginPath(); g.arc(x + w * .7, y + h * .24, w * .1, 0, Math.PI * 2); g.fill(); }
      else if (m === 3) { g.fillStyle = ink + '.16)'; arch(g, x + w * .26, y + h * .22, w * .48, h * .4); if (cap) { g.fillStyle = ink + '.3)'; g.fillRect(x + w * .08, y + h * .66, w * .84, h * .035); } }
      else if (m === 4) { if (cap) { g.fillStyle = ink + '.44)'; g.fillRect(x + w * .14, y + h * .34, w * .72, h * .045); g.fillRect(x + w * .14, y + h * .42, w * .6, h * .045); g.fillRect(x + w * .14, y + h * .5, w * .4, h * .045); } else { g.fillStyle = ink + '.14)'; rr(g, x + w * .14, y + h * .2, w * .72, h * .32, w * .06); g.fill(); } }
      else if (m === 5) { g.fillStyle = ink + (cap ? '.4)' : '.22)'); [[.16, .12], [.34, .2], [.52, .16], [.7, .3]].forEach(([bx, bh]) => g.fillRect(x + w * bx, y + h * (.58 - bh), w * .12, h * bh)); g.fillStyle = ink + '.18)'; g.fillRect(x + w * .1, y + h * .58, w * .8, Math.max(.5, h * .012)); }
      else { g.fillStyle = ink + '.16)'; g.fillRect(x + w * .12, y + h * .28, w * .76, h * .28); g.fillStyle = ink + '.6)'; g.fillRect(x + w * .2, y + h * .38, w * .05, h * .08); if (cap) { g.fillStyle = ink + '.36)'; g.fillRect(x + w * .3, y + h * .4, w * .4, h * .035); } }
      if (!cap) { const sh = g.createLinearGradient(0, y + h * .5, 0, y + h); sh.addColorStop(0, 'rgba(8,14,28,0)'); sh.addColorStop(1, 'rgba(8,14,28,.55)'); g.fillStyle = sh; g.fillRect(x, y + h * .5, w, h * .5); }
      const lh = Math.max(1, h * .028);
      g.fillStyle = ink + '.24)'; g.fillRect(x, y + h - lh, w, lh);   // the progress line every reel has
      g.fillStyle = ink + '.62)'; g.fillRect(x, y + h - lh, w * (.15 + ((p * 7 + m) * .137) % .6), lh);
      if (look === 1) { g.fillStyle = 'rgba(244,237,224,.16)'; g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(244,237,224,.9)'; g.lineWidth = Math.max(1, w * .06); g.strokeRect(x + g.lineWidth / 2, y + g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth); }
      g.restore();
    };

    /* ---------- size and layout ---------- */
    const mqTwo = matchMedia('(min-width: 1100px), (min-width: 700px) and (max-height: 560px) and (orientation: landscape)');
    let W = 0, H = 0, dpr = 1, rows = 0, cols = 0, tw = 20, th = 36, gap = 4, px = 24, py = 40, ox = 0, oy = 0, fl = 0, fr = 0, T = 0;
    let pan = 0, panMax = 0, isPhone = false, touchy = false;
    let hx = new Float32Array(N), hy = new Float32Array(N), ti = new Uint8Array(N), hv = new Float32Array(N);
    let dim = new Float32Array(N).fill(1), dimFrom = new Float32Array(N).fill(1), dimTo = new Float32Array(N).fill(1), hidden = new Uint8Array(N);
    let atlas = null, aw = 0, ah = 0, atlas2 = null, aw2 = 0, ah2 = 0; const K2 = 3; let atlasKey = '';
    const buf = document.createElement('canvas'), bctx = buf.getContext('2d'); let bufKey = '';   // the still wall, drawn once while only the reels under the hand move
    let F = { x: 0, y: 0 }, z0 = 6, titled = [], isT = new Uint8Array(N);
    const titleOf = i => (i === T ? T_TITLE : TITLES[ti[i]][0]);
    const motifOf = i => (i === T ? 0 : TITLES[ti[i]][1]);
    const palIdx = i => (i === T ? 2 : palOf[i]);

    const fit = () => {
      const two = mqTwo.matches;
      isPhone = !two && innerWidth < 760;
      const sc = getComputedStyle(stTop);
      fl = parseFloat(sc.paddingLeft) || 0; fr = parseFloat(sc.paddingRight) || 0;
      field.style.removeProperty('--fh');
      const r = field.getBoundingClientRect(), top = r.top + scrollY;
      const am = parseFloat(getComputedStyle(asks).marginTop) || 0, sm = parseFloat(getComputedStyle(sayBox).marginTop) || 0;
      let h = innerHeight - top - asks.offsetHeight - am - 16 - sayBox.offsetHeight - sm;   // his line under the wall stays on the first screen too
      const minH = isPhone ? 210 : (two && innerHeight < 600 ? 150 : 300);
      h = clamp(Math.floor(h), minH, 880);
      // the payoff: the reel as tall as the wall, the answer beside it
      const payW = r.width - fl - fr;
      const short = two && innerHeight < 600;
      let rh = h, rw = rh * ((isPhone || short) ? .72 : 9 / 16);   // on a phone and a turned phone the reel is a little wider than 9:16, so the subtitle has room
      const cap = payW * (isPhone ? .42 : short ? .26 : .42);
      if (rw > cap) { rw = cap; if (!isPhone && !short) rh = rw * 16 / 9; }
      const pg = isPhone ? 14 : clamp(payW * .055, 20, 64);
      field.style.setProperty('--rw', Math.round(rw) + 'px'); field.style.setProperty('--rh', Math.round(rh) + 'px'); field.style.setProperty('--pg', Math.round(pg) + 'px');
      field.style.setProperty('--af', Math.round(clamp(payW * .053, 26, 72)) + 'px');   // the answer is the largest text, in step with the room it has
      field.style.setProperty('--fh', h + 'px');
      const cg = parseFloat(getComputedStyle(clip).rowGap) || 0;
      const need = Math.ceil(ansEl.offsetHeight + cg + meta.offsetHeight + 8);
      if (need > h) { h = need; field.style.setProperty('--fh', h + 'px'); if (isPhone || short) { rh = h; field.style.setProperty('--rh', Math.round(rh) + 'px'); } }   // on a phone the reel keeps the whole height
      // the room's camera: the window, the table and the chairs fill the top of the reel, and the subtitle sits on the floor below them
      // the room is 162 units wide (picture to plant) and 200 tall (window top to chair feet); it is never cut at the sides,
      // and when the reel is taller than the room needs, the room sits a little above the middle of the space over the subtitle
      const k0 = Math.max(rw / 180, rh / 320), subH = sub.offsetHeight, avail = rh - subH - rh * (isPhone ? .05 : short ? .04 : .1) - 10;
      const k = Math.max(.2, Math.min(avail / 200, rw / 162));
      if (k < k0 - .001) {
        const vw = rw / k, vh = rh / k, top = 4 + Math.max(0, avail - 200 * k) * .4;
        scene.setAttribute('viewBox', (90 - vw / 2).toFixed(1) + ' ' + (22 - top / k).toFixed(1) + ' ' + vw.toFixed(1) + ' ' + vh.toFixed(1));
      } else scene.setAttribute('viewBox', '0 0 180 320');
      return h;
    };

    const layout = () => {
      H = fit();
      W = field.getBoundingClientRect().width;
      dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (isPhone) { tw = 14; th = 25; gap = 3; }
      else if (mqTwo.matches && innerHeight < 600) { tw = 16; th = 28; gap = 3; }
      else { tw = 20; th = 36; gap = 4; }
      px = tw + gap; py = th + gap;
      rows = Math.max(4, Math.floor((H + gap) / py)); cols = Math.ceil(N / rows);
      ox = fl; oy = Math.round((H - (rows * py - gap)) / 2);
      panMax = Math.max(0, ox + cols * px - gap - (W - fr));
      pan = clamp(pan, 0, panMax);
      for (let i = 0; i < N; i++) {
        const c = Math.floor(i / rows), r = i % rows;
        hx[i] = ox + c * px + tw / 2; hy[i] = oy + r * py + th / 2;
        ti[i] = (c * 40 + r * 7) % NT;
      }
      const visCols = Math.max(3, Math.floor((W - fl - fr) / px));
      T = Math.max(1, Math.round(visCols * .28)) * rows + Math.floor(rows * .55);
      // the opening: close on about twelve reels (six on a phone), three of them titled
      F = { x: fl + (W - fl - fr) / 2, y: H / 2 };
      z0 = Math.sqrt((W - fl - fr) * H / (px * py * (isPhone ? 6 : 12)));
      // three of them carry their titles: each one whole inside the stage at the closest point, in the top two rows that show, spread apart
      const inside = [], c0 = Math.floor((F.x + pan - ox) / px);
      for (let c = Math.max(0, c0 - 8); c <= c0 + 8; c++) for (let r = 0; r < rows; r++) {
        const i = c * rows + r; if (i >= N || i === T) continue;
        const x = F.x + (hx[i] - pan - F.x) * z0, y = F.y + (hy[i] - F.y) * z0, w = tw * z0, hh = th * z0;
        if (x - w / 2 >= fl + 2 && x + w / 2 <= W - fr - 2 && y - hh / 2 >= 2 && y + hh / 2 <= H - 2) inside.push({ i, c, r });
      }
      const rs = [...new Set(inside.map(t => t.r))].sort((a, b) => a - b);
      const rowOf = r => inside.filter(t => t.r === r).sort((a, b) => a.c - b.c);
      const ra = rowOf(rs[0]), rb = rowOf(rs[1]);
      titled = [];
      const add = t => { if (t && titled.length < 3 && !titled.includes(t.i)) titled.push(t.i); };
      add(ra[0]); add(ra[ra.length - 1]); add(rb[Math.floor(rb.length / 2)]); inside.forEach(add);
      isT.fill(0); titled.forEach(i => { isT[i] = 1; });
      titled.forEach(i => titleImg(i));   // the three title images, ready before the first close frame
      // atlases: every look, plain, lit and titled, at device pixels, and a sharper copy for lifted and close-up reels
      const build = k => {
        const sw = Math.ceil(tw * dpr * k) + 2, sh = Math.ceil(th * dpr * k) + 2;
        const a = document.createElement('canvas'); a.width = sw * PAL.length * NM; a.height = sh * 3;
        const g = a.getContext('2d');
        for (let p = 0; p < PAL.length; p++) for (let m = 0; m < NM; m++) { const v = p * NM + m; for (let l = 0; l < 3; l++) drawMotif(g, v * sw + 1, sh * l + 1, sw - 2, sh - 2, p, m, l); }
        return [a, sw, sh];
      };
      // built again only when the tile size or the pixel density changes: a rebuild is the longest task of the opening
      const key = tw + 'x' + th + '@' + dpr;
      if (key !== atlasKey) { atlasKey = key; [atlas, aw, ah] = build(1); [atlas2, aw2, ah2] = build(K2); }
    };

    /* ---------- state ---------- */
    let state = 'rest', token = 0, pt = 0;
    let fold = null, ring = null, sweep = null, dimAnim = null, intro = null, panAnim = null, mom = null;
    let ptr = null, sel = -1, selT = 0, prevSel = -1, prevT = 0, pinned = false, dwellI = -1, dwellT = 0, visible = true, running = false, last = 0, introDone = false;
    const seen = new Set();
    let fd = new Float32Array(N), maxD = 1;

    const setLine = k => Object.keys(LINES).forEach(n => LINES[n] && LINES[n].classList.toggle('on', n === k));
    const restLine = () => (seen.size >= 10 ? 'ten' : 'rest');
    const coral = el => { [ask1, ask2].forEach(b => b.classList.toggle('on', b === el)); dispatchEvent(new Event('vb-pressed')); };
    const canExplore = () => state === 'rest' && !intro;

    const setDim = (fn, dur) => {
      for (let i = 0; i < N; i++) { dimFrom[i] = dim[i]; dimTo[i] = fn(i); }
      if (!dur) { dim.set(dimTo); dimAnim = null; } else dimAnim = { t0: performance.now(), dur };
      kick();
    };
    const prepFold = () => { maxD = 1; for (let i = 0; i < N; i++) { fd[i] = Math.hypot(hx[i] - hx[T], (hy[i] - hy[T]) * 1.2); if (fd[i] > maxD) maxD = fd[i]; } };
    const cardRect = () => {
      const was = reel.style.transform; reel.style.transform = 'none';
      const f = field.getBoundingClientRect(), r = reel.getBoundingClientRect();
      reel.style.transform = was;
      return { x: r.left - f.left, y: r.top - f.top, w: r.width, h: r.height };
    };

    /* ---------- drawing ---------- */
    // where the chosen reel sits at growth g (0 to 1): three times its size on a desktop, centred on itself;
    // on a phone 2.6 times, lifted above the finger, or beside it when the top of the wall leaves no room
    const geo = (i, g) => {
      const lift = isPhone || touchy, S = lift ? 2.6 : 3, s = 1 + (S - 1) * g, w = tw * s, hh = th * s, x0 = hx[i] - pan, y0 = hy[i];
      let x = x0, y = y0 - 6 * g;
      if (lift) {
        y = y0 - g * (hh / 2 + th / 2 + 10);
        if (y - hh / 2 < 2) { y = y0; x = x0 + (x0 < W / 2 ? 1 : -1) * g * (w / 2 + tw / 2 + 14); }
      }
      x = clamp(x, w / 2 + 2, W - w / 2 - 2); y = clamp(y, hh / 2 + 2, H - hh / 2 - 2);
      return { x: x - w / 2, y: y - hh / 2, w, h: hh };
    };
    const introZ = now => {
      if (!intro) return 1;
      const t = now - intro.t0 - intro.hold;
      if (t <= 0) return z0;
      const e = clamp(t / intro.dur, 0, 1);
      if (e >= 1) { intro = null; introDone = true; return 1; }
      return Math.exp(Math.log(z0) * (1 - ease.inOut(e)));
    };
    // each title is drawn once, at the tile's opening size, into its own small image; the pull-back only scales that image with the tile,
    // so the title never spills past it and no text is measured or drawn during the motion
    const titleImgs = new Map(); let fontsIn = false;
    const titleImg = i => {
      const w0 = tw * z0, h0 = th * z0, key = w0.toFixed(2) + 'x' + h0.toFixed(2) + '@' + dpr + (fontsIn ? 'f' : '');
      const got = titleImgs.get(i); if (got && got.key === key) return got;
      const pad = w0 * .09, max = w0 - pad * 2, m = document.createElement('canvas').getContext('2d');
      // the whole title in at most three lines: the type steps down until it fits, so no word is ever dropped
      let fs = Math.max(12, w0 * .135), lines;
      for (;;) {
        m.font = '600 ' + fs.toFixed(1) + 'px "Hanken Grotesk", system-ui, sans-serif';
        lines = []; let cur = '';
        titleOf(i).split(' ').forEach(wd => { const t = cur ? cur + ' ' + wd : wd; if (m.measureText(t).width > max && cur) { lines.push(cur); cur = wd; } else cur = t; });
        if (cur) lines.push(cur);
        if ((lines.length <= 3 && lines.every(l => m.measureText(l).width <= max)) || fs <= 9) break;
        fs *= .92;
      }
      // the image holds only the text block (not the whole tile), so each frame blends as few pixels as it can
      const lh = fs * 1.18, by = h0 - pad - Math.max(1, h0 * .028) - 2;
      const top = Math.max(0, by - (lines.length - 1) * lh - fs * 1.05), bot = Math.min(h0, by + fs * .3), left = pad - 2;
      const c = document.createElement('canvas'); c.width = Math.ceil((max + 4) * dpr); c.height = Math.ceil((bot - top) * dpr);
      const g = c.getContext('2d'); g.scale(dpr, dpr); g.translate(-left, -top);
      g.fillStyle = '#F6F4F0'; g.textBaseline = 'alphabetic'; g.font = m.font;
      lines.forEach((l, k, arr) => g.fillText(l, pad, by - (arr.length - 1 - k) * lh));
      const t = { key, c, x: left / w0, y: top / h0, w: (max + 4) / w0, h: (bot - top) / h0 };
      titleImgs.set(i, t); return t;
    };

    const draw = now => {
      ctx.clearRect(0, 0, W, H);
      if (!atlas) return;
      const rm = reduced();
      const z = introZ(now), close = z > 1.001;
      const tAlpha = close ? clamp((z - 2.4) / 1.4, 0, 1) : 0;
      let fq = null;
      if (fold) { const e = clamp((now - fold.t0) / fold.dur, 0, 1); fq = { e, cx: fold.cx0 + (fold.cx1 - fold.cx0) * ease.inOut(e), cy: fold.cy0 + (fold.cy1 - fold.cy0) * ease.inOut(e) }; }
      let sx = null;
      if (sweep) { const e = clamp((now - sweep.t0) / 700, 0, 1); sx = fl - 0.2 * (W - fl) + 1.4 * (W - fl) * ease.inOut(e); }
      const lifted = [];
      // nothing moves across the whole wall: copy the still wall from the buffer, clear the rest spots of the lifted reels, then draw those
      if (!close && !fq && sx === null && !dimAnim) {
        let sum = 0;
        for (let i = 0; i < N; i++) sum += (dim[i] * 7 + hidden[i] * 3 + isT[i]) * ((i % 89) + 1);
        const key = pan.toFixed(3) + '|' + cv.width + 'x' + cv.height + '|' + atlasKey + '|' + sum.toFixed(4);
        if (key !== bufKey) {
          bufKey = key; buf.width = cv.width; buf.height = cv.height; bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          for (let i = 0; i < N; i++) {
            if (hidden[i]) continue;
            const x = hx[i] - pan, y = hy[i];
            if (x + tw / 2 < 0 || x - tw / 2 > W || y + th / 2 < 0 || y - th / 2 > H) continue;
            bctx.globalAlpha = dim[i];
            bctx.drawImage(atlas, (palIdx(i) * NM + motifOf(i)) * aw, (isT[i] ? 2 : 0) * ah, aw, ah, x - tw / 2, y - th / 2, tw, th);
          }
        }
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(buf, 0, 0); ctx.restore();
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);   // rest spots cleared in device pixels, one pixel past the reel's edge, well inside the gap
        for (let i = 0; i < N; i++) {
          if (hidden[i] || !(hv[i] > 0.004 || (i === sel && canExplore()) || (i === prevSel && now - prevT < 140))) continue;
          const x = hx[i] - pan, y = hy[i];
          if (x + tw / 2 < 0 || x - tw / 2 > W || y + th / 2 < 0 || y - th / 2 > H) continue;
          const l = Math.floor((x - tw / 2) * dpr) - 1, t = Math.floor((y - th / 2) * dpr) - 1;
          ctx.clearRect(l, t, Math.ceil((x + tw / 2) * dpr) + 1 - l, Math.ceil((y + th / 2) * dpr) + 1 - t);
          lifted.push(i);
        }
        ctx.restore();
      } else for (let i = 0; i < N; i++) {
        if (hidden[i]) continue;
        let a = dim[i], x = hx[i] - pan, y = hy[i], s = 1;
        if (close) { x = F.x + (x - F.x) * z; y = F.y + (y - F.y) * z; s = z; }
        if (fq) {
          let q;
          if (rm) q = fold.dir > 0 ? fq.e : 1 - fq.e;
          else {
            const span = 0.64;
            if (fold.dir > 0) { q = ease.inOut(clamp((fq.e - (fd[i] / maxD) * 0.36) / span, 0, 1)); }
            else { q = 1 - ease.inOut(clamp((fq.e - (1 - fd[i] / maxD) * 0.36) / span, 0, 1)); }
          }
          if (rm) a *= 1 - q;
          else {
            const dx = fq.cx - x, dy = fq.cy - y, curl = Math.sin(Math.PI * q) * 0.1;
            x += dx * q - dy * curl; y += dy * q + dx * curl; s = 1 - 0.7 * q; a *= 1 - Math.pow(q, 1.6);
          }
          if (a <= 0.01) continue;
        }
        const w = tw * s, hh = th * s;
        if (x + w / 2 < 0 || x - w / 2 > W || y + hh / 2 < 0 || y - hh / 2 > H) continue;
        if ((hv[i] > 0.004 || (i === sel && canExplore()) || (i === prevSel && now - prevT < 140)) && !fq && !close) { lifted.push(i); continue; }
        let b = 0;
        if (sx !== null) { const d = Math.abs(x - sx) / (0.13 * (W - fl)); if (d < 1) b = (1 - d) * (1 - d) * 0.85; }
        const v = palIdx(i) * NM + motifOf(i), lk = isT[i] ? 2 : 0;
        ctx.globalAlpha = a;
        if (s * tw * dpr > aw2 * 1.05) drawMotif(ctx, x - w / 2, y - hh / 2, w, hh, palIdx(i), motifOf(i), lk);
        else if (s > 1.15) ctx.drawImage(atlas2, v * aw2, lk * ah2, aw2, ah2, x - w / 2, y - hh / 2, w, hh);
        else ctx.drawImage(atlas, v * aw, lk * ah, aw, ah, x - w / 2, y - hh / 2, w, hh);
        if (b > 0.01) { ctx.globalAlpha = a * b; ctx.drawImage(atlas, v * aw, ah, aw, ah, x - w / 2, y - hh / 2, w, hh); }
        if (tAlpha > 0 && isT[i]) { const t = titleImg(i); ctx.globalAlpha = tAlpha * a; ctx.drawImage(t.c, x - w / 2 + t.x * w, y - hh / 2 + t.y * hh, t.w * w, t.h * hh); }
      }
      // reels under the hand: lifted a little; the chosen one grows to about three times its size in its own colours, drawn last so it sits on top
      lifted.sort((p, q) => (p === sel) - (q === sel) || (p === prevSel) - (q === prevSel) || hv[p] - hv[q]);
      for (const i of lifted) {
        const v = palIdx(i) * NM + motifOf(i), lk = isT[i] ? 2 : 0, chosen = i === sel;
        if (chosen || i === prevSel) {
          const g = chosen ? (rm ? 1 : ease.out(clamp((now - selT) / 180, 0, 1))) : 1 - ease.out(clamp((now - prevT) / 120, 0, 1));
          const R = geo(i, g);
          ctx.globalAlpha = 0.5 * g; ctx.fillStyle = '#050A16'; rr(ctx, R.x + 2, R.y + 4 + 6 * g, R.w, R.h, 4 + 4 * g); ctx.fill();
          ctx.globalAlpha = 1;
          ctx.drawImage(atlas2, v * aw2, lk * ah2, aw2, ah2, R.x, R.y, R.w, R.h);
          ctx.globalAlpha = g; ctx.strokeStyle = 'rgba(250,244,232,.92)'; ctx.lineWidth = 1.5; rr(ctx, R.x - 1, R.y - 1, R.w + 2, R.h + 2, Math.min(R.w, R.h) * .12 + 1); ctx.stroke();
          continue;
        }
        const h = hv[i], s = rm ? 1 : 1 + 0.32 * h, w = tw * s, hh = th * s;
        const x = hx[i] - pan, y = hy[i] - (rm ? 0 : 3 * h);
        ctx.globalAlpha = Math.max(dim[i], 0.4 + 0.6 * h);
        ctx.drawImage(atlas2, v * aw2, lk * ah2, aw2, ah2, x - w / 2, y - hh / 2, w, hh);
        ctx.globalAlpha = Math.min(1, h * 0.45);
        ctx.drawImage(atlas2, v * aw2, ah2, aw2, ah2, x - w / 2, y - hh / 2, w, hh);
      }
      ctx.globalAlpha = 1;
      if (ring) {
        const e = clamp((now - ring.t0) / 120, 0, 1), grow = rm ? 0 : (1 - ease.out(e)) * 3;
        const w = tw * (1 + grow) + 6, hh = th * (1 + grow) + 6, x = hx[ring.i] - pan, y = hy[ring.i];
        ctx.globalAlpha = (rm ? 1 : ease.out(e)) * (ring.fade == null ? 1 : ring.fade);
        ctx.strokeStyle = '#F4EDE0'; ctx.lineWidth = 1.5; rr(ctx, x - w / 2, y - hh / 2, w, hh, 3); ctx.stroke();
        ctx.globalAlpha = 1;
      }
      if (sel >= 0 && canExplore()) placeTip(sel);
    };

    const busy = now => {
      if (intro) return true;
      if (fold && now - fold.t0 < fold.dur + 20) return true;
      if (sweep && now - sweep.t0 < 720) return true;
      if (dimAnim || panAnim || mom) return true;
      if (ring && now - ring.t0 < 140) return true;
      if (ptr || drag) return true;
      if ((sel >= 0 && now - selT < 200) || (prevSel >= 0 && now - prevT < 150)) return true;
      if (dwellI >= 0 && dwellI !== sel) return true;
      for (let i = 0; i < N; i++) if (hv[i] > 0.004) return true;
      return false;
    };

    let heldDrawn = false;
    const tick = now => {
      const dt = Math.min(64, now - (last || now)); last = now;
      if (dimAnim) {
        const e = clamp((now - dimAnim.t0) / dimAnim.dur, 0, 1), k = ease.out(e);
        for (let i = 0; i < N; i++) dim[i] = dimFrom[i] + (dimTo[i] - dimFrom[i]) * k;
        if (e >= 1) dimAnim = null;
      }
      if (panAnim) { const e = clamp((now - panAnim.t0) / panAnim.dur, 0, 1); pan = panAnim.from + (panAnim.to - panAnim.from) * ease.out(e); if (e >= 1) panAnim = null; }
      if (mom) {   // a fling keeps going and slows down; it stops at the wall's end, with no bounce
        pan += mom.v * dt; mom.v *= Math.exp(-dt / 325);
        if (pan < 0 || pan > panMax) { pan = clamp(pan, 0, panMax); mom = null; }
        else if (Math.abs(mom.v) < 0.02) mom = null;
      }
      if (canExplore()) {
        // the hand: reels near it rise toward 1, the rest settle to 0. No spring, so no bounce.
        const R = isPhone ? 40 : 70, kIn = 1 - Math.exp(-dt / 40), kOut = 1 - Math.exp(-dt / 55);
        for (let i = 0; i < N; i++) {
          let t = 0;
          if (ptr && !drag) { const dx = hx[i] - pan - ptr.x, dy = (hy[i] - ptr.y) * 0.8, d = Math.sqrt(dx * dx + dy * dy); if (d < R) { t = 1 - d / R; t *= t; } }
          const h = hv[i]; if (t === 0 && h === 0) continue;
          hv[i] = h + (t - h) * (t > h ? kIn : kOut);
          if (hv[i] < 0.004 && t === 0) hv[i] = 0;
        }
        if (dwellI >= 0 && dwellI !== sel && now - dwellT >= 90) choose(dwellI, false);
      } else if (hv.some(v => v > 0)) hv.fill(0);
      // the opening's hold: the close view does not change for 300 ms, so it is drawn once, not every frame (the light fades in meanwhile)
      const still = !!intro && now - intro.t0 < intro.hold && !dimAnim && !panAnim && !mom && !fold && !sweep;
      if (!(still && heldDrawn)) draw(now);
      heldDrawn = still;
      if (visible && busy(now)) requestAnimationFrame(tick); else { running = false; last = 0; }
    };
    const kick = () => { if (!running && visible) { running = true; last = 0; requestAnimationFrame(tick); } };

    /* ---------- looking through the wall ---------- */
    let tipW = 0, tipH = 0, tipI = -1;
    const placeTip = i => {
      if (i !== tipI) { tipI = i; tip.textContent = titleOf(i); tipW = tip.offsetWidth; tipH = tip.offsetHeight; }
      const x0 = hx[i] - pan;
      if (x0 < fl - tw || x0 > W) { tip.classList.remove('on'); return; }
      const R = geo(i, 1);
      let x = clamp(R.x + R.w / 2 - tipW / 2, 6, W - tipW - 6), y = R.y - tipH - 8;
      if (y < 4) y = R.y + R.h + 8;
      tip.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
      tip.classList.add('on');
    };
    const hideTip = () => { tip.classList.remove('on'); };
    const choose = (i, kbd) => {
      if (i < 0 || i >= N || !canExplore()) return;
      if (i !== sel) { if (sel >= 0) { prevSel = sel; prevT = performance.now(); } sel = i; selT = performance.now(); }
      dwellI = -1; placeTip(i);
      if (!seen.has(i)) {
        seen.add(i);
        countN.textContent = seen.size.toLocaleString('en-GB'); count.classList.add('on');
        if (seen.size === 10 && state === 'rest') setLine('ten');
      }
      if (kbd && wlive) wlive.textContent = titleOf(i) + '. ' + seen.size + ' of 1,000.';
      kick();
    };
    const tileAt = (x, y) => {
      const c = Math.floor((x + pan - ox + gap / 2) / px), r = Math.floor((y - oy + gap / 2) / py);
      if (c < 0 || r < 0 || r >= rows) return -1;
      const i = c * rows + r; return i < N ? i : -1;
    };
    const toField = e => { const r = field.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const ensureVisible = (i, ms) => {
      const x = hx[i] - pan, lo = fl + px, hi = W - fr - px;
      let to = pan;
      if (x < lo) to = pan - (lo - x); else if (x > hi) to = pan + (x - hi);
      to = clamp(to, 0, panMax);
      if (Math.abs(to - pan) < 0.5) return;
      if (!ms || reduced()) { pan = to; panAnim = null; } else panAnim = { t0: performance.now(), dur: ms, from: pan, to };
      mom = null; kick();
    };

    let drag = null;   // a finger: { id, x, y, pan0, moving, vx, lt }
    field.addEventListener('pointermove', e => {
      if (e.pointerType === 'mouse') {
        if (!canExplore()) return;
        ptr = toField(e); const i = tileAt(ptr.x, ptr.y);
        if (pinned || i === sel) dwellI = -1; else if (i !== dwellI) { dwellI = i; dwellT = performance.now(); }   // a pinned title stays until the next click
        kick(); return;
      }
      if (!drag || e.pointerId !== drag.id) return;
      const p = toField(e), dx = p.x - drag.x, dy = p.y - drag.y;
      if (!drag.moving && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) { drag.moving = true; try { field.setPointerCapture(e.pointerId); } catch (_) {} }
      if (drag.moving && canExplore()) {
        // the wall follows the finger one to one; past its ends it gives a little, then stops
        let raw = drag.pan0 - dx;
        if (raw < 0) raw *= 0.2; else if (raw > panMax) raw = panMax + (raw - panMax) * 0.2;
        const now = performance.now(), dtm = Math.max(1, now - drag.lt);
        drag.vx = 0.8 * ((raw - pan) / dtm) + 0.2 * drag.vx; drag.lt = now;
        pan = raw; ptr = null; kick();
      }
    });
    field.addEventListener('pointerdown', e => {
      touchy = e.pointerType !== 'mouse';   // a finger gets the lifted reel, wherever the screen is
      if (e.pointerType === 'mouse') {
        if (intro) endIntro();
        if (!canExplore() || e.button !== 0) return;
        const p = toField(e), i = tileAt(p.x, p.y);
        if (i < 0) return;
        if (pinned && i === sel) pinned = false;   // a second click on the pinned reel lets the pointer choose again
        else { choose(i, false); pinned = true; }
        return;
      }
      if (drag) return;   // a second finger is ignored
      const p = toField(e);
      drag = { id: e.pointerId, x: p.x, y: p.y, pan0: pan, moving: false, vx: 0, lt: performance.now() };
      mom = null; panAnim = null;
    });
    const release = e => {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      const d = drag; drag = null;
      if (d.moving) {
        if (pan < 0 || pan > panMax) panAnim = { t0: performance.now(), dur: 220, from: pan, to: clamp(pan, 0, panMax) };
        else if (!reduced() && Math.abs(d.vx) > 0.05) mom = { v: d.vx };
      } else if (e && e.type === 'pointerup') {
        if (intro) endIntro();
        const p = toField(e);
        if (Math.abs(p.x - d.x) < 10 && Math.abs(p.y - d.y) < 10) choose(tileAt(p.x, p.y), false);
      }
      kick();
    };
    field.addEventListener('pointerup', release);
    field.addEventListener('pointercancel', e => { if (drag && e.pointerId === drag.id) { drag = null; kick(); } });   // a vertical swipe hands the finger to the page scroll
    field.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && ptr) { ptr = null; dwellI = -1; kick(); } });
    field.addEventListener('wheel', e => {
      if (!canExplore() || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault(); pan = clamp(pan + e.deltaX, 0, panMax); mom = null; panAnim = null; kick();
    }, { passive: false });
    // keyboard: the wall takes focus once; the arrow keys move the choice
    field.addEventListener('keydown', e => {
      const k = e.key; if (!/^Arrow(Left|Right|Up|Down)$/.test(k)) return;
      if (intro) endIntro();
      if (!canExplore()) return;
      e.preventDefault();
      let i = sel;
      if (i < 0) i = tileAt(fl + px * 1.5, H / 2);
      else if (k === 'ArrowLeft') i = i - rows >= 0 ? i - rows : i;
      else if (k === 'ArrowRight') i = i + rows < N ? i + rows : i;
      else if (k === 'ArrowUp') i = i % rows > 0 ? i - 1 : i;
      else if (k === 'ArrowDown') i = i % rows < rows - 1 && i + 1 < N ? i + 1 : i;
      ensureVisible(i, 160); choose(i, true); pinned = true;
    });

    /* stop drawing when the wall is out of view */
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; if (visible) { draw(performance.now()); kick(); } })).observe(field);

    /* ---------- the playhead and the spoken line ---------- */
    let barW = 0;
    const setPH = t => {
      const p = t / 48;
      fillEl.style.transform = 'scaleX(' + p + ')'; rpf.style.transform = 'scaleX(' + p + ')';
      headEl.style.transform = 'translateX(' + (p * barW).toFixed(1) + 'px)';
    };
    const runPlay = (my, from, to, dur, fn, onT) => new Promise(res => {
      const t0 = performance.now();
      const step = now => {
        if (my !== pt) return res(false);
        const e = clamp((now - t0) / dur, 0, 1), t = from + (to - from) * fn(e);
        setPH(t); if (onT) onT(t);
        if (e < 1) requestAnimationFrame(step); else res(true);
      };
      requestAnimationFrame(step);
    });
    const wordsAt = t => { const k = (t - 24) / 2.5 * words.length; words.forEach((w, j) => w.classList.toggle('on', j < k)); };
    const playLine = async my => {
      if (reduced()) { setPH(24); words.forEach(w => w.classList.add('on')); lineSr.textContent = SPOKEN; return; }
      words.forEach(w => w.classList.remove('on'));
      // the line plays from 0:24, a few words at a time over 2.5 seconds; the playhead runs three more seconds, then stops
      const ok = await runPlay(my, 24, 27, 3000, t => t, wordsAt);
      if (ok) { words.forEach(w => w.classList.add('on')); lineSr.textContent = SPOKEN; }
    };
    replay.addEventListener('click', () => {
      if (state !== 'answered') return;
      press(replay);
      const my = ++pt; setPH(24); playLine(my);
    });

    /* ---------- the moments ---------- */
    // with large text the stage can start under the fixed bar: bring its top row back into view, once, after a press
    const clearBar = el => {
      const bar = $('header.bar'), b = bar ? bar.getBoundingClientRect().bottom : 0, t = el.getBoundingClientRect().top;
      if (t < b + 8) window.scrollBy({ top: t - b - 12, behavior: reduced() ? 'auto' : 'smooth' });
    };
    const clipOff = () => {
      pt++; clip.classList.add('off'); clip.classList.remove('m-on', 'a-on'); nope.classList.remove('on');
      reel.getAnimations().forEach(a => a.cancel()); lineSr.textContent = '';
    };
    const endIntro = () => { if (intro) { intro = null; introDone = true; draw(performance.now()); } };

    // the screen for a state, with no motion: used after an interruption, a turn of the phone, or text that grew
    const render = () => {
      fold = null; sweep = null; ring = null; dimAnim = null; panAnim = null; mom = null; intro = null; pt++;
      if (state === 'folding') state = 'answered'; else if (state === 'opening') state = 'rest'; else if (state === 'sweeping') state = 'refused';
      barW = barEl.offsetWidth;
      reel.getAnimations().forEach(a => a.cancel()); reel.style.transform = '';
      if (state === 'answered') {
        hidden.fill(1); dim.fill(1); reel.classList.add('on'); nope.classList.remove('on');
        clip.classList.remove('off'); clip.classList.add('m-on', 'a-on'); clipNow.textContent = '0:24';
        setPH(reduced() ? 24 : 27); words.forEach(w => w.classList.add('on')); lineSr.textContent = SPOKEN;
        hideTip();
      } else {
        hidden.fill(0); reel.classList.remove('on'); clip.classList.remove('m-on', 'a-on'); lineSr.textContent = '';
        if (state === 'refused') { dim.fill(0.28); nope.classList.add('on'); hideTip(); } else { dim.fill(1); nope.classList.remove('on'); }
      }
      dimFrom.set(dim); dimTo.set(dim);
      coral(state === 'answered' ? ask2 : ask1);
      again.hidden = state === 'rest';
      setLine(state === 'answered' ? 'ans' : state === 'refused' ? 'no' : restLine());
      draw(performance.now());
    };

    // open the reel back into the wall
    const unfold = async (my, ms) => {
      const c = cardRect();
      clipOff();
      if (reduced()) reel.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease', fill: 'forwards' });
      else {
        const sx = tw / c.w, sy = th / c.h, dx = hx[T] - pan - tw / 2 - c.x, dy = hy[T] - th / 2 - c.y;
        reel.animate([{ transform: 'none' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')' }], { duration: ms, easing: EIO, fill: 'forwards' });
      }
      prepFold();
      fold = { t0: performance.now(), dir: -1, dur: reduced() ? 200 : ms, cx0: c.x + c.w / 2, cy0: c.y + c.h / 2, cx1: hx[T] - pan, cy1: hy[T] };
      state = 'opening'; kick();
      await wait(fold.dur);
      if (my !== token) return false;
      fold = null; hidden.fill(0); reel.classList.remove('on'); reel.getAnimations().forEach(a => a.cancel());
      draw(performance.now());
      return true;
    };

    const answer = async () => {
      press(ask1);
      if (state === 'answered' || state === 'folding') return;   // already answering: a second press changes nothing
      const my = ++token;
      endIntro();
      if (state === 'opening' || state === 'sweeping') { state = 'rest'; render(); }
      if (state === 'refused') {
        nope.classList.remove('on'); setDim(() => 1, 160); state = 'rest';
        await wait(reduced() ? 0 : 160); if (my !== token) return;
      }
      state = 'folding'; ptr = null; dwellI = -1; hideTip(); hv.fill(0); drag = null; mom = null;
      const rm = reduced();
      ensureVisible(T, rm ? 0 : 110);
      ring = { i: T, t0: performance.now() }; kick();             // 0 to 120 ms: a cream ring finds the one reel
      await wait(rm ? 0 : 120); if (my !== token) return;
      panAnim = null; prepFold();
      const c = cardRect();
      reel.classList.add('on'); hidden.fill(0); hidden[T] = 1;
      if (rm) reel.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease' });
      else {                                                       // 120 to 720: the wall folds into it and it grows into the reel
        const sx = tw / c.w, sy = th / c.h, dx = hx[T] - pan - tw / 2 - c.x, dy = hy[T] - th / 2 - c.y;
        reel.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')' }, { transform: 'none' }], { duration: 600, easing: EIO });
      }
      fold = { t0: performance.now(), dir: 1, dur: rm ? 200 : 600, cx0: hx[T] - pan, cy0: hy[T], cx1: c.x + c.w / 2, cy1: c.y + c.h / 2 };
      ring.fade = 0; kick();
      await wait(rm ? 0 : 600); if (my !== token) return;
      state = 'answered'; barW = barEl.offsetWidth;
      words.forEach(w => w.classList.remove('on'));
      clip.classList.remove('off'); clip.classList.add('m-on');      // 720 to 900: title, bar and time
      clearBar(clip);
      const myP = ++pt;
      if (rm) {
        clipNow.textContent = '0:24'; setPH(24); clip.classList.add('a-on'); setLine('ans');
      } else {
        clipNow.textContent = '0:00';
        const run = runPlay(myP, 0, 24, 800, ease.out, t => { clipNow.textContent = fmt(t); });   // 720 to 1,520: the playhead runs to 0:24
        await wait(180); if (my !== token) return;
        clip.classList.add('a-on'); setLine('ans');                  // 900 to 1,150: the answer, the largest text
        await run; if (my !== token) return;
        clipNow.textContent = '0:24';
      }
      ring = null; coral(ask2); again.hidden = false;                // 1,520: coral moves to the second question
      say(ANSWER + ' ' + T_TITLE + ', 0:24 of 0:48.');
      playLine(myP);                                                 // from 1,520: the spoken line, as the reel's subtitle
    };

    const refuse = async () => {
      press(ask2);
      if (state === 'refused' || state === 'sweeping') return;
      const my = ++token;
      endIntro();
      if (state === 'folding' || state === 'opening') { state = 'answered'; render(); }
      if (state === 'answered') { if (!(await unfold(my, 400))) return; state = 'rest'; }
      ring = null; ptr = null; dwellI = -1; hideTip(); drag = null; mom = null;
      setDim(() => 1, 0);
      state = 'sweeping';
      const rm = reduced();
      if (!rm) { sweep = { t0: performance.now() }; kick(); await wait(700); if (my !== token) return; sweep = null; }   // 0 to 700: one soft light crosses the wall
      setDim(() => 0.28, rm ? 200 : 250);
      nope.classList.add('on'); setLine('no');                       // 700 to 950: "That is not in my library."
      state = 'refused'; coral(ask1); again.hidden = false;
      say('That is not in my library.');
    };

    const restart = async () => {
      press(again);
      const my = ++token;
      if (state === 'answered') { if (!(await unfold(my, 300))) return; }
      else if (state === 'refused') { nope.classList.remove('on'); setDim(() => 1, reduced() ? 200 : 300); }
      else if (state !== 'rest') { state = 'rest'; render(); }
      seen.clear(); countN.textContent = '0'; count.classList.remove('on'); sel = -1; prevSel = -1; pinned = false; dwellI = -1; hideTip();   // a fresh wall: the count starts again too
      state = 'rest'; coral(ask1); again.hidden = true; setLine(restLine()); if (live) live.textContent = '';
      draw(performance.now());
      ask1.focus({ preventScroll: true });
    };

    ask1.addEventListener('click', answer);
    ask2.addEventListener('click', refuse);
    again.addEventListener('click', restart);

    /* ---------- size changes keep the state: a turned phone, a resized window, larger text ---------- */
    const relayout = () => { ++token; layout(); render(); };
    let rz = 0, lw = innerWidth, lh = innerHeight;
    addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => {
      if (innerWidth === lw && Math.abs(innerHeight - lh) < 120) return;
      lw = innerWidth; lh = innerHeight; relayout();
    }, 140); });
    if ('ResizeObserver' in window) {
      let roT = 0, sizes = '';
      const watch = [$('.st-label', stage), $('.clip-t', clip), ansEl, LINES.rest, $('.vb-q')].filter(Boolean);
      const ro = new ResizeObserver(() => { clearTimeout(roT); roT = setTimeout(() => {
        const k = watch.map(e => e.offsetHeight).join(','); if (k === sizes) return;
        const first = !sizes; sizes = k; if (first) return;
        relayout();
      }, 120); });
      watch.forEach(e => ro.observe(e));
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fontsIn = true; if (!intro && state === 'rest') { layout(); render(); } else draw(performance.now()); });

    layout();
    window.__vb = {
      get state() { return state; }, get intro() { return !!intro; }, get seen() { return seen.size; }, get sel() { return sel; }, get pan() { return pan; }, get panMax() { return panMax; },
      N, T: () => T, rows: () => rows, title: i => titleOf(i),
      tile: i => ({ x: hx[i] - pan, y: hy[i], w: tw, h: th }), tileAt: (x, y) => tileAt(x, y), endIntro,
      // a read-only view for automated tests: the opening's titled reels at their closest, the stage's edges, the chosen reel's rect and colours
      get pinned() { return pinned; }, stageBox: () => ({ l: fl, r: W - fr, w: W, h: H }), titled: () => titled.slice(), look: i => (isT[i] ? 2 : 0),
      titledAtOpen: () => titled.map(i => ({ i, x: F.x + (hx[i] - pan - F.x) * z0 - tw * z0 / 2, y: F.y + (hy[i] - F.y) * z0 - th * z0 / 2, w: tw * z0, h: th * z0 })),
      selRect: () => (sel >= 0 ? geo(sel, 1) : null), pal: i => PAL[palIdx(i)].slice(0, 2)
    };
    return {
      start() {
        layout();   // measure again now that the page is ready: the label row and his line have their final size
        render();
        // the tiles wait for the site's light, so the opening's first frame already has it; never longer than 900 ms
        const t0 = performance.now(), noLight = matchMedia('(prefers-reduced-transparency: reduce)').matches;
        const go = () => {
          D.classList.add('vb-lit');
          const r = field.getBoundingClientRect();
          if (!reduced() && r.top < innerHeight && r.bottom > 0 && scrollY < 80 && !location.hash) {
            intro = { t0: performance.now(), hold: 300, dur: 900 };   // once per load: hold close for 300 ms, then pull back over 900 ms
            kick();
          } else { introDone = true; draw(performance.now()); }
        };
        const look = () => {
          const l = document.getElementById('light');
          if (noLight || (l && l.classList.contains('on')) || performance.now() - t0 > 900) go(); else requestAnimationFrame(look);
        };
        look();
      }
    };
  }
})();
