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
