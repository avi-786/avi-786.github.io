// Job 60-reading (29 Dec 2026): the thesis page only (loaded by tools/p60_reading.py into site/thesis.html).
// 1. The screening table: C1 to C6 and Total are buttons. A press orders the seven rows by that mark, highest first, ties kept in the
//    written order; a second press on the same heading returns to the written order (which is the order by Total). The sorted heading
//    carries aria-sort; a polite status says what happened. Rows travel to their new place in 200 ms (none under reduced motion) and
//    stay fully drawn while they move, so the eye can follow any one of them. The marks and totals never change.
// 2. The market map on a phone (under 760 px): each of the four layers is an open-and-close row, "The record" open on arrival.
//    Desktop and tablet keep the open map. Without this script the table is in the written order and every layer is open.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const DRAWER = 'cubic-bezier(.32,.72,0,1)';

  // ---- 1. the screening table ----
  const cap = [...document.querySelectorAll('.paper table caption')].find(c => /^Screening scores/.test(c.textContent.trim()));
  const table = cap && cap.closest('table');
  if (table) {
    // his criterion names, word for word from the paragraph above the table ("C1: runs the collections workflow." ...)
    const para = [...document.querySelectorAll('#screen ~ .dated p, .dated p')].find(p => /C1: /.test(p.textContent));
    const names = {};
    if (para) for (const m of para.textContent.matchAll(/(C[1-6]): ([^.]+)\./g)) names[m[1]] = m[2];
    const wrap = table.closest('.table-wrap');
    const tbody = table.tBodies[0];
    const rows = [...tbody.rows];
    rows.forEach((r, i) => { r.dataset.at = i; });
    const heads = [...table.tHead.rows[0].cells];
    // a table whose rows change their display on a phone keeps its table meaning for screen readers
    table.setAttribute('role', 'table');
    [table.tHead, tbody].forEach(g => g.setAttribute('role', 'rowgroup'));
    [table.tHead.rows[0], ...rows].forEach(r => {
      r.setAttribute('role', 'row');
      [...r.cells].forEach(c => c.setAttribute('role', c.tagName === 'TH' ? 'columnheader' : 'cell'));
    });
    const status = document.createElement('p');
    status.className = 'vh sc-status'; status.setAttribute('aria-live', 'polite');
    const note = document.createElement('p');   // the sorted criterion in his own words, under the table (none in the written order)
    note.className = 'sc-note'; note.hidden = true;
    wrap.closest('.tw') ? wrap.closest('.tw').after(note) : wrap.after(note);
    note.after(status);
    const ARROW = '<svg class="sc-ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4"/></svg>';
    let key = 'Total';   // the written order is the order by Total
    const btns = [];
    heads.forEach((th, col) => {
      if (!col) return;
      const label = th.textContent.trim();
      const full = names[label];
      th.textContent = '';
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'sc-b'; b.dataset.col = col; b.dataset.key = label;
      b.innerHTML = `<span>${label}</span>${full ? `<span class="vh">: ${full}</span>` : ''}${ARROW}`;
      th.append(b); btns.push(b);
      b.addEventListener('click', e => sortBy(label === key && label !== 'Total' ? 'Total' : label, e.detail === 0));   // detail 0: Enter or Space
    });
    wrap.classList.add('sc-wrap'); table.classList.add('sc');

    function mark() {
      heads.forEach((th, col) => {
        if (!col) return;
        const on = th.querySelector('.sc-b').dataset.key === key;
        if (on) th.setAttribute('aria-sort', 'descending'); else th.removeAttribute('aria-sort');
        th.classList.toggle('sc-on', on);
      });
      const col = heads.findIndex(th => th.classList.contains('sc-on'));
      rows.forEach(r => [...r.cells].forEach((c, k) => c.classList.toggle('sc-on', k === col && key !== 'Total')));   // the written order looks as written
    }
    function sortBy(k, instant) {   // instant: a keyboard press moves the rows at once (no motion on keyboard actions)
      const col = heads.findIndex((th, i) => i && th.querySelector('.sc-b').dataset.key === k);
      const before = new Map(rows.map(r => [r, r.getBoundingClientRect().top]));   // where each row is seen now, mid-move included
      rows.forEach(r => r.getAnimations().forEach(a => a.cancel()));
      const order = [...rows].sort((a, b) => (+b.cells[col].textContent - +a.cells[col].textContent) || (a.dataset.at - b.dataset.at));
      key = k;
      order.forEach(r => tbody.append(r));
      mark();
      const written = k === 'Total';
      note.hidden = written || !names[k];
      note.textContent = written ? '' : `${k}: ${names[k] || ''}`;   // a label, so no full stop
      status.textContent = written ? 'Back in the order I wrote, by total.' : `Sorted by ${k}${names[k] ? ', ' + names[k] : ''}, highest first.`;
      if (still.matches || instant) return;
      order.forEach(r => {
        const dy = before.get(r) - r.getBoundingClientRect().top;
        if (Math.abs(dy) < 1) return;
        // the row that travels furthest passes over the others, so a moving row is never hidden behind one standing still
        r.style.position = 'relative'; r.style.zIndex = String(1 + Math.round(Math.abs(dy)));
        const an = r.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 200, easing: DRAWER });
        const done = () => { r.style.removeProperty('position'); r.style.removeProperty('z-index'); };
        an.onfinish = done; an.oncancel = done;
      });
    }
    mark();
    window.__p60sort = { sortBy, get key() { return key; } };
  }

  // ---- 2. the market map as open-and-close rows on a phone ----
  const map = document.querySelector('figure.tmap');
  if (map) {
    const phone = matchMedia('(max-width: 759px)');
    const layers = [...map.querySelectorAll('.layer')];
    const open = new Map(layers.map(l => [l, l.classList.contains('rec')]));   // "The record" open on arrival; kept when the phone turns
    const CHEV = '<svg class="ico tm-ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>';
    layers.forEach((l, i) => {
      const lb = l.querySelector('.lb');
      lb.id = lb.id || `tm-lb${i}`;
      const inner = document.createElement('div'); inner.className = 'tm-in';
      inner.append(...lb.childNodes); lb.append(inner);
    });
    // on a phone the layer's title and subtitle sit inside a button; on a wider screen they are plain words again
    function setButton(l, on) {
      const lk = l.querySelector('.lk'), lb = l.querySelector('.lb');
      let b = lk.querySelector('.tm-b');
      if (on && !b) {
        b = document.createElement('button');
        b.type = 'button'; b.className = 'tm-b'; b.setAttribute('aria-controls', lb.id);
        b.append(...lk.childNodes); b.insertAdjacentHTML('beforeend', CHEV);
        lk.append(b);
        b.addEventListener('click', e => { open.set(l, !open.get(l)); show(l, e.detail !== 0); });   // a keyboard press opens at once
      } else if (!on && b) {
        b.querySelector('.tm-ico').remove();
        lk.append(...b.childNodes); b.remove();
      }
    }
    function show(l, animate) {
      const b = l.querySelector('.tm-b'), lb = l.querySelector('.lb'), on = !phone.matches || open.get(l);
      if (b) b.setAttribute('aria-expanded', String(on));
      lb.classList.toggle('tm-anim', Boolean(animate) && !still.matches);
      l.classList.toggle('tm-shut', !on);
    }
    const apply = () => {
      map.classList.toggle('tm-acc', phone.matches);
      layers.forEach(l => { setButton(l, phone.matches); show(l, false); });
    };
    phone.addEventListener('change', apply);
    apply();
    window.__p60map = { open, apply };
  }
})();
