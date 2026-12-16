/* Hora page (job 28). No library. One sample focus session that runs with the scroll.
   Skip stops Hora's timer; the Cold Turkey lock keeps running until the session would have ended. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var RM = matchMedia('(prefers-reduced-motion: reduce)');
  var FULL = 1500;           // 25:00, the sample session
  var fmt = function (s) { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  var setText = function (el, v) { if (el && el.textContent !== v) el.textContent = v; };

  /* ---- the film: one press plays it with sound and shows its controls ---- */
  var video = $('hr-video'), play = document.querySelector('.hr-play');
  if (video && play) {
    var start = function () { video.controls = true; play.hidden = true; var p = video.play(); if (p && p.catch) p.catch(function () {}); video.focus({ preventScroll: true }); };
    play.addEventListener('click', start);
    video.addEventListener('play', function () { play.hidden = true; video.controls = true; });
  }

  /* ---- on a phone, the reference blocks start folded; each opens with one tap (as on the AgentOS page) ---- */
  // On wider screens they are plain headings: always open, not focusable; a window widened from phone size opens them again.
  (function () {
    var narrow = matchMedia('(max-width: 859px)'), folds = document.querySelectorAll('.hr-more');
    var set = function (first) {
      folds.forEach(function (d) {
        var s = d.querySelector('summary');
        if (narrow.matches) { if (first) d.open = false; s.tabIndex = 0; }
        else { d.open = true; s.tabIndex = -1; }
      });
    };
    folds.forEach(function (d) { d.addEventListener('toggle', function () { if (!narrow.matches && !d.open) d.open = true; }); });
    set(true);
    if (narrow.addEventListener) narrow.addEventListener('change', function () { set(false); });
  })();

  /* ---- the keys: Control, Option, T ---- */
  var keyBtn = $('hr-keys'), hint = $('hr-khint'), started = false;
  function pressKeys() {
    var caps = keyBtn.querySelectorAll('.hr-key');
    caps.forEach(function (k, i) {
      setTimeout(function () {
        k.classList.add('dn', 'on');
        setTimeout(function () { k.classList.remove('dn'); }, 120);
      }, RM.matches ? 0 : i * 70);
    });
    if (!started) { started = true; setText(hint, 'Started. The clock runs as you scroll.'); }
  }
  // job 34/35: scrolling also starts the sample session (the first-screen line says so); the keys light and the line changes as for a press
  function startByScroll() {
    if (started || !keyBtn) return;
    started = true;
    keyBtn.querySelectorAll('.hr-key').forEach(function (k) { k.classList.add('on'); });
    setText(hint, 'Started. The clock runs as you scroll.');
  }
  if (keyBtn) keyBtn.addEventListener('click', pressKeys);
  addEventListener('keydown', function (e) {
    if (e.ctrlKey && e.altKey && e.code === 'KeyT') { e.preventDefault(); pressKeys(); }
  });

  /* ---- the session ---- */
  var steps = document.querySelector('.hr-steps'), moment = $('hr-moment'), pin = document.querySelector('.hr-pin');
  var el = {
    cmode: $('hr-cmode'), ctime: $('hr-ctime'), cleft: $('hr-cleft'), sped: $('hr-sped'),
    tval: $('hr-tval'), lval: $('hr-lval'), tfill: $('hr-tfill'), lfill: $('hr-lfill'),
    mtval: $('hr-mtval'), mlval: $('hr-mlval'), mtfill: $('hr-mtfill'), mlfill: $('hr-mlfill'),
    amode: $('hr-amode'), atime: $('hr-atime'), bleft: $('hr-bleft'), browser: $('hr-browser'),
    skip: $('hr-skip'), cap: $('hr-cap'), replay: $('hr-replay'), reload: $('hr-reload'),
    session: $('hr-session'), stage: $('hr-stage')
  };
  var skipped = false, skipAt = 0, reloaded = false, lastT = FULL, lastUp = false;
  var geo = { stepsY: 0, mY: 0, travel: 1, pinTop: 0 };
  var docY = function (n) { return n.getBoundingClientRect().top + scrollY; };

  function measure() {
    if (!moment || !pin) return;
    geo.stepsY = docY(steps);
    geo.mY = docY(moment);
    geo.pinTop = parseFloat(getComputedStyle(pin).top) || 0;
    if (getComputedStyle(pin).position !== 'sticky') {
      // short screens: no pin, so the run-down follows the stage passing through the window
      geo.pinTop = 0;
      geo.travel = Math.max(1, moment.offsetHeight);
      geo.mY = docY(moment) - innerHeight * 0.35;
    } else {
      geo.travel = Math.max(1, moment.offsetHeight - pin.offsetHeight);
    }
  }

  // time left in the sample session, from the scroll position
  function timeLeft() {
    var y = scrollY;
    var pinStart = geo.mY - geo.pinTop;
    var a = geo.stepsY - innerHeight * 0.6;
    if (y < pinStart) {
      var f = Math.min(1, Math.max(0, (y - a) / Math.max(1, pinStart - a)));
      return { t: FULL - 10 * f, p: -1 };
    }
    var p = (y - pinStart) / geo.travel;
    if (p < 0.12) return { t: 1490 - 4 * (p / 0.12), p: p };
    if (p < 0.88) return { t: 1486 * (1 - (p - 0.12) / 0.76), p: p };
    return { t: 0, p: p };
  }

  function bars(t, up) {
    var lockK = up ? 0 : t / FULL;
    var timerK = skipped ? 0 : lockK;
    var tv = up ? (skipped ? 'Stopped at ' + fmt(skipAt) : 'Done') : (skipped ? 'Stopped at ' + fmt(skipAt) : fmt(t) + ' left');
    var lv = up ? 'Off' : fmt(t) + ' left';
    [[el.tfill, timerK], [el.mtfill, timerK]].forEach(function (x) { if (x[0]) x[0].style.transform = 'scaleX(' + x[1].toFixed(4) + ')'; });
    [[el.lfill, lockK], [el.mlfill, lockK]].forEach(function (x) { if (x[0]) x[0].style.transform = 'scaleX(' + x[1].toFixed(4) + ')'; });
    setText(el.tval, tv); setText(el.mtval, tv);
    setText(el.lval, lv); setText(el.mlval, lv);
  }

  function render() {
    var r = timeLeft(), t = r.t, up = r.p >= 0.88;
    var running = r.p >= 0.12 && r.p < 0.88;
    lastT = t;
    if (t < FULL) startByScroll();
    // the clock in the rail
    setText(el.cmode, up ? 'Time up' : (skipped ? 'Lock' : 'Focus'));
    setText(el.ctime, fmt(t));
    el.cleft.style.visibility = up ? 'hidden' : 'visible';
    el.sped.classList.toggle('on', running);
    bars(t, up);
    // the sketch of Hora's window
    if (up) { setText(el.amode, 'Break'); setText(el.atime, '05:00'); el.atime.style.opacity = ''; }
    else if (skipped) { setText(el.amode, 'Skipped'); setText(el.atime, fmt(skipAt)); el.atime.style.opacity = '.4'; }
    else { setText(el.amode, 'Focus'); setText(el.atime, fmt(t)); el.atime.style.opacity = ''; }
    // the browser
    setText(el.bleft, fmt(t));
    el.browser.classList.toggle('hr-open', up);
    if (up !== lastUp) {
      lastUp = up;
      if (up) setText(el.cap, 'Time up. The site opens again.');
      else setText(el.cap, reloaded ? 'Still blocked. Cold Turkey holds the lock until the session would have ended.' : '');
      setSkipEnabled(!up && !skipped);
    }
  }

  function setSkipEnabled(on) {
    if (on) el.skip.removeAttribute('aria-disabled'); else el.skip.setAttribute('aria-disabled', 'true');
  }

  function doSkip() {
    if (skipped || lastUp) return;
    skipped = true; skipAt = lastT;
    el.session.classList.add('hr-stopped'); el.stage.classList.add('hr-stopped');
    [el.session, el.stage].forEach(function (n) { n.classList.add('hr-drain'); setTimeout(function () { n.classList.remove('hr-drain'); }, 360); });
    setSkipEnabled(false);
    if (!RM.matches) { el.atime.classList.add('hr-blur'); setTimeout(function () { el.atime.classList.remove('hr-blur'); }, 200); }
    render();
    // the browser tries the site again by itself, once
    setTimeout(function () {
      if (!skipped) return;
      if (!RM.matches) el.reload.classList.add('spin');
      var page = el.browser.querySelector('.hr-bpage');
      page.classList.add('hr-flash');
      setTimeout(function () {
        page.classList.remove('hr-flash');
        reloaded = true;
        if (!lastUp) setText(el.cap, 'Still blocked. Cold Turkey holds the lock until the session would have ended.');
        el.replay.hidden = false;
      }, 160);
      setTimeout(function () { el.reload.classList.remove('spin'); }, 560);
    }, RM.matches ? 150 : 420);
  }

  function replay() {
    skipped = false; reloaded = false; skipAt = 0;
    el.session.classList.remove('hr-stopped'); el.stage.classList.remove('hr-stopped');
    el.replay.hidden = true;
    setText(el.cap, lastUp ? 'Time up. The site opens again.' : '');
    setSkipEnabled(!lastUp);
    render();
    el.skip.focus({ preventScroll: true });
  }

  if (moment && el.skip) {
    el.skip.addEventListener('click', doSkip);
    el.replay.addEventListener('click', replay);
    measure(); render();
    var queued = 0;
    addEventListener('scroll', function () {
      if (queued) return; queued = 1;
      requestAnimationFrame(function () { queued = 0; render(); });
    }, { passive: true });
    var rz = 0;
    var remeasure = function () { clearTimeout(rz); rz = setTimeout(function () { measure(); render(); }, 80); };
    addEventListener('resize', remeasure);
    addEventListener('load', remeasure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
    if ('ResizeObserver' in window) new ResizeObserver(remeasure).observe(document.querySelector('main'));
  }

  /* ---- the day: add a note to the away stretch ---- */
  var add = $('hr-addnote'), noted = $('hr-noted'), away = $('hr-away');
  if (add) add.addEventListener('click', function () {
    add.hidden = true; noted.hidden = false; noted.tabIndex = -1;
    away.classList.add('hr-noted-seg');
    noted.focus({ preventScroll: true });
  });

  /* ---- how it is built: one press travels through the five parts ---- */
  var send = $('hr-send'), dot = $('hr-dot');
  if (send && dot) send.addEventListener('click', function () {
    var lis = [].slice.call(document.querySelectorAll('.hr-stations li'));
    lis.forEach(function (li) { li.classList.remove('lit'); });
    var gap = RM.matches ? 300 : 380;
    lis.forEach(function (li, i) { setTimeout(function () { li.classList.add('lit'); }, i * gap); });
    if (RM.matches) return;
    var path = dot.parentNode.getBoundingClientRect();
    var vertical = path.height > path.width;
    var kf = lis.map(function (li, i) {
      var r = li.querySelector('.hr-pt').getBoundingClientRect();
      var d = vertical ? (r.top + r.height / 2 - path.top - 5.5) : (r.left + r.width / 2 - path.left - 5.5);
      return { transform: vertical ? 'translateY(' + d + 'px)' : 'translateX(' + d + 'px)', opacity: 1, offset: i / (lis.length - 1) };
    });
    kf[0].opacity = 0.0001;
    kf.splice(1, 0, { transform: kf[0].transform, opacity: 1, offset: 0.02 });
    dot.getAnimations().forEach(function (a) { a.cancel(); });
    dot.animate(kf, { duration: gap * (lis.length - 1), easing: 'linear', fill: 'forwards' });
  });
})();
