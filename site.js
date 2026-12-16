// Email links: the mail app still opens; the address is also copied,
// for visitors who have no mail app set up.
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="mailto:"]');
  if (!a || !navigator.clipboard) return;
  const addr = decodeURIComponent(a.getAttribute('href').slice(7).split('?')[0]);
  navigator.clipboard.writeText(addr).then(() => {
    let t = document.getElementById('copied');
    if (!t) {
      t = document.createElement('div');
      t.id = 'copied';
      t.setAttribute('role', 'status');
      document.body.appendChild(t);
    }
    t.textContent = 'Email copied: ' + addr;
    t.classList.add('on');
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove('on'), 2600);
  }, () => {});
});

// Muted teaser videos: Safari sometimes skips autoplay (power saving,
// per-site settings). Start them when they come into view, and on the
// visitor's first tap or click if the browser still says no.
(() => {
  const vids = [...document.querySelectorAll('video[autoplay]')];
  if (!vids.length) return;
  const start = v => { v.muted = true; v.defaultMuted = true; v.playsInline = true;
    const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  vids.forEach(v => { v.setAttribute('preload', 'auto'); start(v); });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && e.target.paused) start(e.target);
    }), { threshold: .25 });
    vids.forEach(v => io.observe(v));
  }
  const kick = () => vids.forEach(v => { if (v.paused) start(v); });
  ['pointerdown', 'touchstart', 'keydown'].forEach(t =>
    addEventListener(t, kick, { once: true, passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });
})();
