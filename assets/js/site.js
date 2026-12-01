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

/* Timecode, cue by cue: the line shows one cue at a time and changes to the
   next cue when the current one ends, like subtitles in a film. The numbers do
   not count; the whole cue changes every two to three and a half seconds.
   Cues follow subtitle practice: times fall on frames (40 ms at 25 fps) and
   each cue starts two frames (80 ms) after the previous one ends.
   Nothing moves if the visitor has turned on "reduce motion". */
(() => {
  const box = document.querySelector('[data-cues]');
  if (!box) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const inEl = box.querySelector('[data-cue-in]');
  const outEl = box.querySelector('[data-cue-out]');
  const pad = (n, l) => String(n).padStart(l, '0');
  const fmt = (ms) => pad(Math.floor(ms / 3600000), 2) + ':' + pad(Math.floor(ms / 60000) % 60, 2) + ':' +
    pad(Math.floor(ms / 1000) % 60, 2) + ',' + pad(ms % 1000, 3);
  const GAP = 80;
  /* Cue lengths: the same sequence on every visit, between 2,000 and 3,440 ms. */
  const length = (k) => 2000 + ((k * 23 + 11) % 37) * 40;
  let k = 0;
  let start = 1040;
  let end = 3520;
  const next = () => {
    k += 1;
    start = end + GAP;
    end = start + length(k);
    inEl.textContent = fmt(start);
    outEl.textContent = fmt(end);
    setTimeout(next, end - start + GAP);
  };
  setTimeout(next, end - start + GAP);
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
