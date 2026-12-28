/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export default function (page) {
const { document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver } = page;
/* Small interactive parts used across the site: role picker, file pile, pop-up windows. */
(function () {
  const $ = (s, r = document) => [...r.querySelectorAll(s)];
  /* Pop-up windows: any button with data-dialog="id" opens <dialog id="id"> */
  $('[data-dialog]').forEach(b => b.addEventListener('click', () => document.getElementById(b.dataset.dialog).showModal()));
  $('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('.close')) d.close(); }));

  /* Home: choose your role */
  const picks = $('.role-btns button'), outs = $('.role-out>div');
  picks.forEach((b, i) => b.addEventListener('click', () => { picks.forEach((p, k) => p.setAttribute('aria-pressed', k === i)); outs.forEach((o, k) => { o.hidden = k !== i; }); }));

  /* 4iG: clear out the files nobody needs, and the rest closes up */
  const pile = document.querySelector('.pile');
  if (pile) {
    const tiles = $('i', pile), out = document.querySelector('.pile-count'), btns = $('.pile-btns button'), COLS = 12;
    const draw = () => {
      const gone = btns.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.kind); let n = 0;
      tiles.forEach(t => { const off = gone.includes(t.dataset.k); t.classList.toggle('gone', off); if (!off) { t.style.setProperty('--c', n % COLS); t.style.setProperty('--r', Math.floor(n / COLS)); n++; } });
      out.innerHTML = `<b>${n}</b> of ${tiles.length} sample files left`;
    };
    btns.forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); draw(); }));
    draw();
  }
})();
}
