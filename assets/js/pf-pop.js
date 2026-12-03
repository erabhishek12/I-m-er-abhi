/* pf-pop.js — universal cute pop-out characters.
   Scans every page for rectangular card/panel/tile boxes and attaches a
   chibi character that springs out on hover/focus (or stays visible on
   touch). Form cards and footer/nav are never touched. Zero config. */
(() => {
  const POOL = ['wave', 'point', 'coffee', 'think', 'code', 'book', 'celebrate', 'thumb', 'star', 'lightbulb', 'write', 'phone', 'rocket'];
  const BASE = new URL('../images/chibi-set/', document.currentScript ? document.currentScript.src : location.href).href;

  const isCandidate = el => {
    for (const c of el.classList) {
      if (c === 'card' || c === 'cards' || c.endsWith('-card') ||
          c === 'panel' || c.endsWith('-panel') ||
          c === 'tile' || c.endsWith('-tile')) return true;
    }
    return false;
  };

  const eligible = el => {
    if (el.dataset.pfPop) return false;
    if (el.closest('footer, nav, header, form, dialog, .feedback-form, .contact-form')) return false;
    if (el.querySelector('input, textarea, select, .pop-out, .pf-pop')) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.position === 'fixed') return false;
    const r = el.getBoundingClientRect();
    if (r.width < 150 || r.height < 100) return false;
    return true;
  };

  let n = 0;
  const SEL = '[class*="card"], [class*="panel"], [class*="tile"]';
  const scan = () => {
    document.querySelectorAll(SEL).forEach(el => {
      if (!isCandidate(el) || !eligible(el)) return;
      el.dataset.pfPop = '1';
      el.classList.add('pf-pop-host');
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      const img = document.createElement('img');
      img.className = 'pf-pop';
      if (getComputedStyle(el).overflow !== 'visible') img.classList.add('pf-pop-in');
      img.src = `${BASE}chibi-${POOL[n % POOL.length]}.webp`;
      n++;
      img.alt = '';
      img.loading = 'lazy';
      img.setAttribute('aria-hidden', 'true');
      el.appendChild(img);
    });
  };

  const run = () => { scan(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  window.addEventListener('load', () => setTimeout(scan, 350));

  /* catch dynamically rendered cards (projects, testimonials, blog grid) */
  let t = null;
  new MutationObserver(() => { clearTimeout(t); t = setTimeout(scan, 260); })
    .observe(document.body, { childList: true, subtree: true });
})();