/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export default function (page) {
const { document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver } = page;
/* One letter, five treatments. */
(function (root) {
  const { change } = root.FourIG.modes, letter = root.FourIG.data.letter, doc = document.getElementById('mode-doc'), box = document.querySelector('.modes'), note = document.querySelector('.mode-note');
  const MODES = { redact: ['Redact', 'Covered', 'The value is gone and a label shows what kind of data was there.'], anonymize: ['Anonymize', 'Replaced', 'Each person gets a stand-in name, so the letter still makes sense.'], encrypt: ['Encrypt', 'Scrambled', 'Only someone with the key can read the value. This is an illustration, not real encryption.'], delete: ['Delete', 'Removed', 'The value is taken out and nothing is left in its place.'], inverse: ['Inverse', 'Reversed', 'Everything is hidden except the personal data. Useful when that is all you may share.'] };
  let mode = 'redact';
  box.innerHTML = Object.entries(MODES).map(([k, m]) => `<button type="button" data-m="${k}">${m[0]}</button>`).join('');
  function draw() {
    const seen = {};
    doc.className = 'doc m-' + mode;
    doc.replaceChildren(...letter.map(p => {
      if (typeof p === 'string') { if (mode !== 'inverse') return document.createTextNode(p); const s = document.createElement('span'); for (const w of p.split(/(\s+)/)) { if (!w.trim()) { s.append(w); continue; } const i = document.createElement('i'); i.textContent = '\u2588'.repeat(Math.max(2, Math.round(w.length * .8))); s.append(i); } s.setAttribute('role', 'img'); s.setAttribute('aria-label', 'Hidden text'); return s; }
      const e = document.createElement('span'); e.className = 'val'; e.textContent = change(p, mode === 'inverse' ? 'show' : mode, seen); if (mode === 'delete') e.setAttribute('aria-label', 'Removed'); return e;
    }));
    for (const b of box.children) b.setAttribute('aria-pressed', b.dataset.m === mode);
    note.innerHTML = `<h3>${MODES[mode][1]}</h3><p>${MODES[mode][2]}</p>`;
  }
  box.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) { mode = b.dataset.m; draw(); } });
  draw();
})(window);
}
