/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export default function (page) {
const { document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver } = page;
/* Main menu: drop-downs on wide screens, one list on small ones. */
(function () {
  document.documentElement.classList.add('js');
  const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav'), drops = [...nav.querySelectorAll('.drop')], wide = matchMedia('(min-width: 1001px)');
  const set = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); if (!open) close(); };
  const toggle = (d, open) => { d.classList.toggle('open', open); d.firstElementChild.setAttribute('aria-expanded', open); };
  const close = keep => drops.forEach(d => d !== keep && toggle(d, false));
  btn.addEventListener('click', () => set(!nav.classList.contains('open')));
  for (const d of drops) {
    d.firstElementChild.addEventListener('click', e => { const open = !(d.classList.contains('open') && !(d.matches(':hover') && e.detail && wide.matches)); close(d); toggle(d, open); });
    d.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && wide.matches) { close(d); toggle(d, true); } });
    d.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && wide.matches) toggle(d, false); });
    d.addEventListener('focusout', e => { if (wide.matches && !d.contains(e.relatedTarget)) toggle(d, false); });
  }
  nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.drop')) close(); });
  document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const d = drops.find(x => x.classList.contains('open')); if (d) { toggle(d, false); d.firstElementChild.focus(); } else if (nav.classList.contains('open')) { set(false); btn.focus(); } });
})();
}
