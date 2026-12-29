// Job 62-cv-contact (29 Dec 2026): the CV on phones. Below 700 px wide, an entry whose bullets run past 160 characters (spaces
// collapsed, link words not counted) folds its bullets into a native disclosure, closed on arrival. The entry's title and firm line
// become the button, with a chevron; its dates and its work links stay outside the fold, always in sight. Several can be open at once.
// At 700 px and wider, in print and without this script, the CV is exactly as before: the markup is only changed below 700 px and put
// back when the window widens or the page prints. The reader's open entries are remembered across widening, narrowing and printing.
// A link inside a bullet is copied into the entry's link row while its bullets are folded, unless that row already has it.
// Loaded after cv.js (tools/p62_cv.py adds the tag); plain script, no imports. Look: src/p62.css.
(() => {
  const sheet = document.querySelector('.sheet');
  if (!sheet || !('open' in document.createElement('details'))) return;
  const narrow = matchMedia('(max-width: 699px)');
  const LIMIT = 160;
  const CHEV = '<svg class="fold-ico" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 6l4 4 4-4"/></svg>';
  const words = ul => { const c = ul.cloneNode(true); c.querySelectorAll('a').forEach(a => a.remove()); return c.textContent.replace(/\s+/g, ' ').trim(); };

  const items = [];
  sheet.querySelectorAll('.entry').forEach(art => {
    const body = [...art.children].find(el => el.tagName === 'DIV' && !el.classList.contains('side')); if (!body) return;
    const ul = [...body.children].find(el => el.tagName === 'UL');
    if (!ul || words(ul).length <= LIMIT) return;
    const h3 = [...body.children].find(el => el.tagName === 'H3'), org = [...body.children].find(el => el.classList.contains('org'));
    if (!h3) return;
    // a title that is itself a link (the options entry) stays outside the button; the firm line alone opens the fold
    const head = h3.querySelector('a') ? [org].filter(Boolean) : [h3, org].filter(Boolean);
    if (!head.length) return;
    items.push({ art, body, ul, head, open: false, det: null, made: null });
  });
  if (!items.length) return;

  let printing = false;
  const nudge = () => dispatchEvent(new Event('scroll'));   // the contents rail, the reading line and the sticky row measure again

  function fold(it) {
    if (it.det) return;
    const det = document.createElement('details'); det.className = 'fold';
    const sum = document.createElement('summary'); sum.className = 'fold-h';
    it.head[0].before(det);
    sum.insertAdjacentHTML('beforeend', CHEV); sum.append(...it.head);   // the chevron first: it floats right of the first line
    det.append(sum, it.ul);
    // a link that lives inside a bullet is copied into the link row while the bullets are folded, so it stays in sight
    // (not when that row already goes to the same page)
    const inner = [...it.ul.querySelectorAll('a[href]')].filter(a => ![...it.body.querySelectorAll('.links a')].some(b => b.getAttribute('href') === a.getAttribute('href')));
    it.made = null;
    if (inner.length) {
      let row = [...it.body.children].find(el => el.classList.contains('links'));
      if (!row) { row = document.createElement('p'); row.className = 'links fold-row'; det.after(row); it.made = row; }
      inner.forEach(a => { const c = document.createElement('a'); c.className = 'link fold-copy'; c.href = a.getAttribute('href'); c.textContent = a.textContent; row.append(c); });
    }
    det.open = it.open;
    det.addEventListener('toggle', () => { if (!printing) it.open = det.open; nudge(); });
    it.det = det;
  }
  function unfold(it) {
    if (!it.det) return;
    it.det.replaceWith(...it.head, it.ul);
    it.body.querySelectorAll('.fold-copy').forEach(a => a.remove());
    if (it.made) it.made.remove();
    it.det = null; it.made = null;
  }
  const apply = () => { if (printing) return; items.forEach(narrow.matches ? fold : unfold); nudge(); };

  // a jump to an entry (the internships line, a link from another page) opens that entry: the visitor asked for it
  const openFor = hash => {
    if (!hash || hash.length < 2) return;
    let el = null; try { el = document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) { el = null; }
    const it = el && items.find(x => x.art === el);
    if (it && it.det && !it.det.open) it.det.open = true;
  };
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a && narrow.matches) openFor(a.getAttribute('href'));
  });

  addEventListener('beforeprint', () => { printing = true; items.forEach(unfold); });
  addEventListener('afterprint', () => { printing = false; apply(); });
  (narrow.addEventListener ? narrow.addEventListener('change', apply) : narrow.addListener(apply));
  apply();
  if (narrow.matches) openFor(location.hash);
})();
