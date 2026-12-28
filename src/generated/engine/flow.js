/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export default function (page) {
const { document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver } = page;
/* Step-by-step sections: they hold still while you scroll through the steps, and every step can be clicked.
   "redact" changes one document with CSS. "govern" and "search" rearrange a crowd of printed pages on a canvas. */
(function (root) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.still === '1', clamp = (v, a, b) => Math.max(a, Math.min(b, v)), h = n => { const s = Math.sin(n * 91.345 + 3.1) * 47453.5453; return s - Math.floor(s); };
  document.querySelectorAll('.flow').forEach(sec => {
    const btns = [...sec.querySelectorAll('.flow-steps li > button')], items = [...sec.querySelectorAll('.flow-steps li')], n = btns.length, stage = sec.querySelector('.flow-stage'), pin = sec.querySelector('.flow-pin'); let now = -1, scene = null;
    const go = i => { if (i === now) return; now = i; sec.dataset.step = i + 1; items.forEach((l, k) => { l.classList.toggle('done', k < i); l.classList.toggle('now', k === i); }); btns.forEach((b, k) => k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); if (scene) scene.step(i); };
    if (sec.dataset.flow !== 'redact') scene = crowd(stage, sec.dataset.flow);
    const read = () => { const r = sec.getBoundingClientRect(), room = r.height - pin.offsetHeight; go(clamp(Math.floor(-r.top / room * n * .999), 0, n - 1)); sec.style.setProperty('--run', clamp(-r.top / room, 0, 1).toFixed(3)); };
    if (calm) { btns.forEach((b, i) => b.addEventListener('click', () => go(i))); go(sec.dataset.flow === 'redact' ? 3 : 0); return; }
    sec.classList.add('on'); sec.style.setProperty('--n', n);
    btns.forEach((b, i) => b.addEventListener('click', () => { const r = sec.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - pin.offsetHeight) * (i + .5) / n }); }));
    addEventListener('scroll', read, { passive: true }); addEventListener('resize', read); read();
  });
  document.querySelectorAll('.flow-switch button').forEach(b => b.addEventListener('click', () => { const s = b.closest('.flow'); s.dataset.way = b.dataset.way; s.querySelectorAll('.flow-switch button').forEach(x => x.setAttribute('aria-pressed', x === b)); }));

  function crowd(stage, kind) {
    const cv = stage.querySelector('canvas'), x = cv.getContext('2d'); let W = 0, H = 0, k = 1, N = 0, P = [], step = 0, raf = 0, seen = false, art = null, t0 = performance.now();
    /* small prints of the same pages used in the 3D scenes: plain, with private parts marked, and covered */
    const prints = () => { if (art) return art; const [pages, masks] = root.FourIG.matter.pages(), w = 96, hh = 132; art = [...Array(8)].map((_, i) => [null, '#E76F51', '#0B1C1B'].map(ink => { const c = document.createElement('canvas'); c.width = w; c.height = hh; const g = c.getContext('2d'), sx = i % 4 * 512, sy = (i >> 2) * 704; g.imageSmoothingQuality = 'high'; g.drawImage(pages, sx, sy, 512, 704, 0, 0, w, hh); if (ink) { const m = document.createElement('canvas'); m.width = w; m.height = hh; const q = m.getContext('2d', { willReadFrequently: true }); q.drawImage(masks, sx, sy, 512, 704, 0, 0, w, hh); const d = q.getImageData(0, 0, w, hh); for (let p = 0; p < d.data.length; p += 4) d.data[p + 3] = d.data[p]; q.putImageData(d, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = ink; q.fillRect(0, 0, w, hh); g.globalAlpha = ink === '#E76F51' ? .82 : 1; g.drawImage(m, 0, 0); } return c; })); return art; };
    const pile = (i, cx, cy, r) => { const a = h(i) * 6.283, d = Math.sqrt(h(i + .5)) * r; return { x: cx + Math.cos(a) * d * 1.15, y: cy + Math.sin(a) * d * .75, r: (h(i + .2) - .5) * 1.5, s: 1 }; }, ring = (i, m, rx, ry, off = -Math.PI / 2) => [W / 2 + Math.cos(i / m * 6.283 + off) * rx, H / 2 + Math.sin(i / m * 6.283 + off) * ry];
    const grid = (i, cols, x0, y0, dx, dy, s = 1) => ({ x: x0 + (i % cols) * dx, y: y0 + Math.floor(i / cols) * dy, r: 0, s }), hot = i => h(i + .77) > .80, need = i => h(i + .33) > .84;
    const G = {
      govern: [
        i => { const [cx, cy] = ring(i % 5, 5, W * .34, H * .32); return pile(i, cx, cy, Math.min(W, H) * .13); },
        (i, t) => { const u = (i / N + t * .045) % 1, a = u * 11 + h(i) * .7, d = (1 - u) ** 1.25; return { x: W / 2 + Math.cos(a) * d * W * .43, y: H / 2 + Math.sin(a) * d * H * .43, r: a * .6 * d, s: .35 + .75 * d, a: u > .94 ? (1 - u) / .06 : Math.min(1, u * 12), live: 1 }; },
        i => { const c = W > 520 ? 16 : 11, r = Math.ceil(N / c), dx = W * .88 / c, dy = Math.min(H * .84 / r, dx * 1.42); return grid(i, c, W / 2 - dx * (c - 1) / 2, H / 2 - dy * (r - 1) / 2, dx, dy, Math.min(1, dx / 30 / k)); },
        i => { const g = hot(i) ? 4 : i % 4, [cx, cy] = ring(g, 5, W * .33, H * .31), j = i * 2.399963, d = Math.sqrt(h(i + .5)) * Math.min(W, H) * .125; return { x: cx + Math.cos(j) * d, y: cy + Math.sin(j) * d, r: 0, s: .82, m: g === 4 ? 1 : 0 }; },
        i => { const T = [5, 9, 7, 13, 10, 17, 12, 21, 15, 23], c = T.length; let j = i, b = 0; while (b < c - 1 && j >= T[b] * N / 132) { j -= Math.round(T[b] * N / 132); b++; } return { x: W * .5 + (b - (c - 1) / 2) * W * .086, y: H * .86 - j * H * .031, r: 0, s: .95, m: b === 9 ? 1 : 0 }; },
        i => { const g = hot(i) ? 2 : i % 4 === 2 ? 0 : i % 4, cx = W * (g % 2 ? .73 : .27), cy = H * (g > 1 ? .74 : .29), q = h(i + .9); return { x: cx + (q - .5) * W * .22, y: cy + (h(i + .4) - .5) * H * .13, r: g === 3 ? (h(i) - .5) * 2.4 : (h(i) - .5) * .25, s: g === 3 ? .8 : 1, m: g === 2 ? 2 : 0, a: g === 3 ? .28 : 1 }; }
      ],
      search: [
        i => { const g = i % 4; return pile(i, W * (g % 2 ? .76 : .24), H * (g > 1 ? .76 : .27), Math.min(W, H) * .155); },
        i => { const c = W > 520 ? 16 : 11, r = Math.ceil(N / c), dx = W * .88 / c, dy = Math.min(H * .84 / r, dx * 1.42); return { ...grid(i, c, W / 2 - dx * (c - 1) / 2, H / 2 - dy * (r - 1) / 2, dx, dy, Math.min(1, dx / 30 / k)), m: hot(i) ? 1 : 0 }; },
        i => { if (!need(i)) return { ...pile(i, W / 2, H * .60, Math.min(W, H) * .40), a: .13, s: .8 }; const j = CHOSEN.indexOf(i), c = Math.min(6, Math.ceil(CHOSEN.length / 3)), q = Math.ceil(CHOSEN.length / c); return { x: W / 2 + (j % c - (c - 1) / 2) * 64 * k, y: H * .54 + (Math.floor(j / c) - (q - 1) / 2) * 88 * k, r: 0, s: 1.85, m: hot(i) ? 2 : 0, top: 1 }; },
        i => { if (!need(i)) return { ...pile(i, W * .16, H * .52, Math.min(W, H) * .16), a: .16, s: .7 }; const j = CHOSEN.indexOf(i), g = j % 2; return { x: W * .74 + (h(i + .1) - .5) * W * .20, y: H * (g ? .73 : .29) + (h(i + .6) - .5) * H * .11, r: (h(i) - .5) * .22, s: 1.15, m: hot(i) ? 2 : 0, top: 1 }; }
      ]
    }[kind]; let CHOSEN = [];
    const size = () => { const r = stage.getBoundingClientRect(); W = r.width; H = r.height; if (!W) return; const d = Math.min(2, devicePixelRatio || 1); cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); k = clamp(Math.min(W / 640, H / 470), .52, 1.25); N = W > 520 ? 128 : 88; CHOSEN = [...Array(N).keys()].filter(need); while (P.length < N) { const i = P.length, g = G[0](i, 0); P.push({ x: g.x, y: g.y, r: g.r, s: 0, a: 0, m: 0, c: 0 }); } P.length = N; };
    const link = (a, b, w) => { x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.lineWidth = w; x.stroke(); };
    function draw(now, still) {
      const t = (now - t0) / 1000, A = prints(); x.clearRect(0, 0, W, H); x.strokeStyle = 'rgba(134,229,209,.30)';
      if (kind === 'govern' && step === 0) { const a = t * .9 % 6.283, R = Math.min(W, H) * .46; for (const f of [.34, .67, 1]) { x.beginPath(); x.arc(W / 2, H / 2, R * f, 0, 7); x.lineWidth = 1; x.stroke(); } const g = x.createConicGradient ? x.createConicGradient(a - .9, W / 2, H / 2) : null; if (g) { g.addColorStop(0, 'rgba(134,229,209,0)'); g.addColorStop(.14, 'rgba(134,229,209,.26)'); g.addColorStop(.143, 'rgba(134,229,209,0)'); x.fillStyle = g; x.beginPath(); x.arc(W / 2, H / 2, R, 0, 7); x.fill(); } }
      if (kind === 'govern' && step === 3) for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) link(ring(a, 5, W * .33, H * .31), ring(b, 5, W * .33, H * .31), a === 4 || b === 4 ? 1 : 1.6);
      if (kind === 'search' && step === 0) for (const q of [[.24, .27], [.76, .27], [.24, .76], [.76, .76]]) { x.setLineDash([3, 8]); x.lineDashOffset = -t * 26; link([W * q[0], H * q[1]], [W / 2, H / 2], 2); x.setLineDash([]); }
      if (kind === 'search' && step === 3) for (const y of [.29, .73]) { x.setLineDash([3, 8]); x.lineDashOffset = -t * 34; link([W * .30, H * .52], [W * .60, H * y], 2); x.setLineDash([]); }
      const list = []; for (let i = 0; i < N; i++) { const g = G[step](i, t), p = P[i], e = still ? 1 : .045 + .05 * h(i + .6), v = g.live ? Math.max(e, .16) : e; p.x += (g.x - p.x) * v; p.y += (g.y - p.y) * v; p.r += (g.r - p.r) * v; p.s += (g.s - p.s) * v; p.a += ((g.a ?? 1) - p.a) * v; const m = g.m || 0; if (m !== p.m) { p.c = 0; p.from = p.m; p.m = m; } p.c = Math.min(1, p.c + (still ? 1 : .035)); if (g.top) list.push(i); else sheet(p, i, A); }
      list.forEach(i => sheet(P[i], i, A));
    }
    function sheet(p, i, A) { if (p.a < .01) return; const w = 27 * k * p.s, hh = w * 1.375, f = A[Math.floor(h(i + .05) * 7.99)]; x.save(); x.globalAlpha = p.a; x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = 'rgba(0,12,11,.34)'; x.fillRect(-w / 2 + 1.5, -hh / 2 + 3, w, hh); if (p.c < 1) x.drawImage(f[p.from || 0], -w / 2, -hh / 2, w, hh); x.globalAlpha = p.a * p.c; x.drawImage(f[p.m], -w / 2, -hh / 2, w, hh); x.restore(); }
    const loop = now => { raf = 0; if (!seen || document.hidden) return; draw(now); raf = requestAnimationFrame(loop); }, wake = () => { if (!raf && seen && !calm) raf = requestAnimationFrame(loop); };
    new ResizeObserver(() => { size(); if (calm && W) draw(t0 + 4000, true); }).observe(stage); new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(stage); document.addEventListener('visibilitychange', wake);
    return { step: i => { step = i; if (calm) { if (!W) size(); if (W) draw(t0 + 4000, true); } } };
  }
})(window);
}
