/* Menu button on small screens: shows and hides the main menu. */
(() => {
  const header = document.querySelector('.site-header');
  const btn = header && header.querySelector('.nav-toggle');
  if (!btn) return;
  const set = (open) => {
    header.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('nav-open')) { set(false); btn.focus(); }
  });
})();

/* Timecode: when the page opens, the out time counts up from the in time
   for up to 2.5 seconds, slows down and stops. Nothing moves after that,
   and nothing moves at all if the visitor has turned on "reduce motion". */
(() => {
  const el = document.querySelector('[data-timecode]');
  if (!el) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const parse = (s) => {
    const m = /^(\d+):(\d+):(\d+),(\d+)$/.exec((s || '').trim());
    return m ? ((+m[1] * 60 + +m[2]) * 60 + +m[3]) * 1000 + +m[4] : null;
  };
  const from = parse(el.dataset.start);
  const to = parse(el.dataset.end);
  if (from === null || to === null || to <= from) return;
  const pad = (n, l) => String(n).padStart(l, '0');
  const fmt = (ms) => pad(Math.floor(ms / 3600000), 2) + ':' + pad(Math.floor(ms / 60000) % 60, 2) + ':' +
    pad(Math.floor(ms / 1000) % 60, 2) + ',' + pad(ms % 1000, 3);
  const dur = Math.min(2500, to - from);
  let t0 = null;
  el.textContent = fmt(from);
  const step = (t) => {
    if (t0 === null) t0 = t;
    const p = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = p < 1 ? fmt(Math.round((from + (to - from) * eased) / 40) * 40) : fmt(to);
    if (p < 1) setTimeout(() => requestAnimationFrame(step), 80);
  };
  requestAnimationFrame(step);
})();

/* Email address assembled in the browser, so it is not in the page source. */
document.querySelectorAll('a[data-u][data-d]').forEach((a) => {
  const addr = a.dataset.u + '@' + a.dataset.d;
  a.href = 'mailto:' + addr;
  a.textContent = addr;
  const row = a.closest('[hidden]');
  if (row) row.hidden = false;
});

/* Links to other sites, and documents such as PDFs, open in a new tab. */
document.querySelectorAll('a[href]').forEach((a) => {
  const url = new URL(a.getAttribute('href'), location.href);
  const other = /^https?:$/.test(url.protocol) && url.hostname !== location.hostname;
  const doc = /\.(pdf|docx?|pptx?|xlsx?|srt|zip)$/i.test(url.pathname);
  if (other || doc) {
    a.target = '_blank';
    a.rel = (a.rel ? a.rel + ' ' : '') + 'noopener';
  }
});
