/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export default function (page) {
const { document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver } = page;
/* Live scenes and small interactions for every page except 4iG (which has journey.js). */
(function (root) {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], home = document.body.classList.contains('home');
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = t => t * t * (3 - 2 * t), ramp = (p, a, b) => ease(clamp((p - a) / (b - a))), mix = (a, b, k) => a + (b - a) * k, mix3 = (a, b, k) => a.map((v, i) => mix(v, b[i], k));
  const header = $('.top'), toned = $$('main [data-tone], footer[data-tone]'), track = $('#story'), sky = $('#sky');
  const chrome = () => { const y = header.offsetHeight / 2, at = toned.find(s => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom > y; }); header.dataset.tone = at ? at.dataset.tone : 'dark'; header.classList.toggle('solid', scrollY > 40); };
  addEventListener('scroll', chrome, { passive: true }); addEventListener('resize', chrome); chrome();

  /* the honeycomb: choosing a job sends a wave from the tools, through 4iG, to that job */
  const comb = $('.comb');
  if (comb) {
    const btns = [...comb.querySelectorAll('button')], cards = $$('.map-card article'), card = $('.map-card'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches; let now = 0, timer = 0;
    const pick = i => { now = i; btns.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); cards.forEach((c, k) => { c.hidden = k !== i; }); if (!calm) { comb.classList.remove('wave'); void comb.offsetWidth; comb.classList.add('wave'); } };
    const stop = () => { clearInterval(timer); timer = -1; card.setAttribute('aria-live', 'polite'); };
    btns.forEach((b, i) => b.addEventListener('click', () => { stop(); pick(i); }));
    ['pointerenter', 'focusin'].forEach(e => $('.map-row').addEventListener(e, stop, { once: true }));
    if (calm || document.documentElement.dataset.still === '1') comb.classList.add('seen', 'steady');
    else new IntersectionObserver(([e]) => { if (e.isIntersecting && !comb.classList.contains('seen')) { comb.classList.add('seen'); } if (timer < 0) return; clearInterval(timer); timer = e.isIntersecting ? setInterval(() => pick((now + 1) % btns.length), 3400) : 0; }, { threshold: .35 }).observe(comb);
  }

  /* the problem picker */
  const ASK = { breach: [1, 0, 0, 0], find: [0, 1, 0, 0], hold: [0, 0, 1, 0], less: [0, 0, 0, 1] };
  let need = 'breach', ask = [0, 0, 0, 0];
  $$('[data-ask]').forEach(b => b.addEventListener('click', () => { need = b.dataset.ask; $$('[data-ask]').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('[data-out]').forEach(o => { o.hidden = o.dataset.out !== need; }); }));

  let E = null;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && document.documentElement.dataset.still !== '1') { try { E = root.FourIG.makeScenes(sky); } catch (e) { console.warn('Live scenes are off:', e.message); } }
  const jump = i => scrollTo({ top: scrollY + track.getBoundingClientRect().top + innerHeight * i });
  $$('[data-go]').forEach(b => b.addEventListener('click', () => E ? jump(+b.dataset.go) : $('.need').scrollIntoView()));
  if (!E) { document.documentElement.classList.remove('may-live'); return; }
  document.documentElement.classList.add('live-sky'); if (track) track.classList.add('live');

  /* the same path as in scenes.js, for riding along it */
  const P = u => [3.6 * Math.sin(u), 2.9 * Math.sin(u) * Math.cos(u), .8 * Math.cos(u)], unit = a => { const l = Math.hypot(...a); return a.map(v => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const frameAt = u => { const p = P(u + .01), m = P(u - .01), T = unit(p.map((v, i) => v - m[i])), B = unit([-T[1], T[0], 0]), N = cross(T, B), a = .55 * Math.sin(2 * u + .5), c = Math.cos(a), s = Math.sin(a); return { T, N: N.map((v, i) => v * c - B[i] * s) }; };
  const ride = u => { const { T, N } = frameAt(u), p = P(u), q = P(u + .42), n = frameAt(u + .42).N; return { eye: p.map((v, i) => v + N[i] * .56 - T[i] * .2), at: q.map((v, i) => v + n[i] * .14), up: N }; };
  const GATES = [2.2, 3.9, 5.4], steps = $$('.steps button'), panels = track ? [...track.querySelectorAll('.panel')] : [], zones = $$('[data-scene]');
  steps.forEach((b, i) => b.addEventListener('click', () => jump(i + 1)));

  let ready = 0, q = 0, want = 0, lastQ = 0, flow = 0, go = 0, gate = 6, mouse = [0, 0], aim = [0, 0], last = 0, raf = 0, t0 = performance.now(), wasY = 0; const pace = root.FourIG.makePacer(!!track && track.dataset.scene === 'leak');
  function state(z, t, w, h) {
    const tall = w / h < 1, far = tall ? 1.75 : 1, look = z.dataset.scene, r = z.getBoundingClientRect(), f = clamp((h - r.top) / (h + r.height)), first = z === zones[0];
    const s = { t, mouse, tint: 1, flash: [0, 0, 0, 0], files: tall ? 700 : 1100, flow, ask, gates: [...GATES, 0], floor: 1, sx: 0, sy: 0, up: null, fov: .74 };
    if (look === 'home') {
      s.mode = 'h'; s.gates[3] = ramp(q, 1.2, 1.7);
      const a = { eye: [6.5 * far, 1.6, 8.1 * far], at: [.25, -.1, 0] }, b = { eye: [2.6, .9, 12.6 * (tall ? 1.45 : 1)], at: [0, -.1, 0] }, k = ramp(q, .15, .9), into = ramp(q, 1.3, 1.95), out = ramp(q, 4.12, 4.68);
      const u = q < 2 ? 1.70 : q < 3 ? mix(1.70, 3.42, ramp(q, 2.18, 2.92)) : mix(3.42, 4.92, ramp(q, 3.18, 3.92)), on = ride(u + .02 * Math.sin(t * .4)), away = { eye: [-5.6 * far, 1.6, 6.6 * far], at: [-.4, -.1, 0] };
      let eye = mix3(a.eye, b.eye, k), at = mix3(a.at, b.at, k), up = [0, 1, 0]; const arc = Math.sin(into * Math.PI) * 1.1; eye = mix3(eye, on.eye, into); eye[2] += arc; at = mix3(at, on.at, into); up = mix3(up, on.up, into); eye = mix3(eye, away.eye, out); eye[2] += Math.sin(out * Math.PI) * 1.4; at = mix3(at, away.at, out); up = mix3(up, [0, 1, 0], out);
      const inside = into * (1 - out); s.eye = eye.map((v, i) => v + (i < 2 ? mouse[i] * .35 * (1 - inside * .85) : 0)); s.at = at; s.up = unit(up); s.fov = mix(.74, tall ? 1.35 : 1.05, inside); s.floor = 1 - ramp(inside, 0, .4); s.sx = tall ? 0 : mix(mix(.35, .42, k), .27, into) * (1 - out); s.sy = tall ? mix(-.30, -.34, k) * (1 - inside * .55) : -.03 * (1 - inside);
    } else if (look === 'leak') Object.assign(s, { mode: 'w', world: 'leak' }, root.FourIG.paths.leak(q, tall, mouse, t));
    else if (look === 'hall' || look === 'hallrisk') Object.assign(s, { mode: 'a', go: go + f * 6, gate: gate + f * 6, risk: look === 'hallrisk' ? 1 : 0, hint: look === 'hallrisk' ? 1 : 0, zoom: 1.02, sx: tall || !first ? 0 : .24, sy: tall ? -.06 : 0 });
    else if (look === 'stream') { const a = mix(-.1, .5, f); Object.assign(s, { mode: 'b', files: tall ? 3200 : 5200, eye: [3.3 + a * 7 + mouse[0] * .6, 1.7 + mouse[1] * .4, (8.6 - a * 1.5) * (tall ? 1.5 : 1)], at: [.2 + a * 3, 0, 0], sx: tall || !first ? 0 : .24, sy: first ? -.2 : 0 }); }
    else if (look === 'glass') Object.assign(s, { mode: 'c', eye: z.dataset.cam === 'close' ? [-1.2 + mouse[0] * .4, .2 + mouse[1] * .3, tall ? 9.4 : 4.6] : [-1.9 + mouse[0] * .5, .55 + mouse[1] * .3, tall ? 10.5 : 7.0], at: z.dataset.cam === 'close' ? [-.4, 0, -.2] : [0, 0, -.6], sx: tall ? 0 : .30, sy: tall ? -.24 : 0, read: clamp((t * .11) % 1.5) * .98 });
    else if (E.worlds && E.worlds.info[look]) { // a world of its own
      const i = E.worlds.info[look], [e, a] = i.cam, side = z.dataset.side === 'left' ? -1 : 1, g = (f - .5) * (look === 'towers' ? .25 : .7) + mouse[0] * .05, c = Math.cos(g), n = Math.sin(g), k = tall ? 1.5 : 1;
      s.mode = 'w'; s.world = look; s.fov = .72; s.eye = [(e[0] * c + e[2] * n) * k, e[1] * (tall ? 1.25 : 1) + mouse[1] * .25, (e[2] * c - e[0] * n) * k]; s.at = a; const mid = z.dataset.side === 'mid'; s.sx = tall || mid ? 0 : i.sx * side; s.sy = mid ? -.30 : tall ? (first ? -.36 : -.10) : 0; if (z.dataset.side === 'horizon') { s.eye = [mouse[0] * .3, 3.5, 5.2 * (tall ? 1.35 : 1)]; s.at = [0, .1, 0]; s.sx = 0; s.sy = tall ? -1.05 : -1.12; }
    }
    else {
      s.mode = 'h'; const cam = z.dataset.cam, g = f * .9 - .45, CAMS = { loop: [[6.5, 1.6, 8.2], [.25, -.1, 0], .35], breach: [[7.4, 1.9, 7.0], [.7, .1, 0], .39], find: [[4.6, 1.3, 10.6], [.2, 0, 0], .40], hold: [[-6.4, 1.7, 10.0], [-.1, -.1, 0], .42], less: [[6.0, 3.0, 9.4], [.2, -.2, 0], .38], far: [[1.5, 2.2, 10.5], [0, -.2, 0], 0], low: [[-5.2, -.6, 7.4], [0, .1, 0], 0] };
      const [e, a, x] = CAMS[cam] || CAMS[look], c = Math.cos(g), n = Math.sin(g); s.eye = [(e[0] * c + e[2] * n) * far + mouse[0] * .5, e[1] + mouse[1] * .3, (e[2] * c - e[0] * n) * far]; s.at = a; s.sx = tall || !first ? 0 : x; s.sy = tall && first ? -.30 : 0; if (!first) s.eye = s.eye.map(v => v * 1.05);
    }
    /* small screens: the scene sits right under the buttons and scrolls with them */
    const words = tall && first && z !== track && z.querySelector('.hero-text'); if (words && s.mode !== 'a') { s.sy = 1 - 2 * (words.getBoundingClientRect().bottom + 34 + Math.min(w * .5, 330)) / h; s.sx = 0; }
    return s;
  }
  function frame(now) {
    raf = 0; if (document.hidden) return; const h = innerHeight, w = innerWidth, mid = h / 2, z = zones.map(e => [e, e.getBoundingClientRect()]).filter(([, r]) => r.top < h && r.bottom > 0).sort((a, b) => Math.abs(clamp(mid, a[1].top, a[1].bottom) - mid) - Math.abs(clamp(mid, b[1].top, b[1].bottom) - mid))[0];
    if (!z) return; const gap = now - last, dt = Math.min(.05, gap / 1000), t = 6 + (now - t0) / 1000, look = z[0].dataset.scene; last = now;
    const [W, H] = pace(gap, dt, Math.abs(want - q) > .002 || scrollY !== wasY, w, h); wasY = scrollY;
    q += (want - q) * (1 - Math.exp(-dt * 6)); if (Math.abs(q - want) < .0004) q = want; mouse = mouse.map((v, i) => v + (aim[i] - v) * .06);
    const goal = look === 'home' ? ASK[need].map(v => v * ramp(q, .5, .85) * (1 - ramp(q, 1.25, 1.6))) : ASK[look] || [0, 0, 0, 0]; ask = ask.map((v, i) => { const n = v + (goal[i] - v) * (1 - Math.exp(-dt * 3.2)); return Math.abs(n - goal[i]) < .002 ? goal[i] : n; });
    flow += dt * mix(.25 + ask[3] * .35, 0, ask[2]) + (look === 'home' ? (q - lastQ) * .10 : 0); go += dt * .42; gate += dt * 2.1; if (gate > go + 19) gate = go + 1.5; lastQ = q;
    const s = state(z[0], t, w, h), age = clamp((now - t0) / 1200); if (age < 1) s.flash = [...(s.mode === 'c' || z[0].dataset.tone === 'light' ? [.93, .96, .94] : [.01, .05, .05]), 1 - ease(age)];
    E.paint(s, W, H);
    if (z[0] === track) { const step = q < .5 ? 0 : Math.min(4, Math.round(q)); steps.forEach((b, i) => i + 1 === step ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); track.dataset.step = step;
      panels.forEach((p, i) => { const on = i === 0 ? 1 - ramp(q, .38, .72) : ramp(q, i - .42, i - .12) * (i === 4 ? 1 - (look === 'home') * ramp(q, 4.35, 4.6) : look === 'home' ? 1 - ramp(q, i + .24, i + .5) : 1 - ramp(q, i + .10, i + .30)); p.style.setProperty('--on', on.toFixed(3)); p.classList.toggle('off', on < .05); }); }
    raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (ready && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const read = () => { if (track) want = clamp(-track.getBoundingClientRect().top / innerHeight, 0, 4.7); wake(); };
  addEventListener('scroll', read, { passive: true }); addEventListener('resize', read); document.addEventListener('visibilitychange', wake);
  if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => { aim = [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2]; });
  sky.addEventListener('webglcontextlost', () => { document.documentElement.classList.remove('live-sky', 'may-live'); if (track) track.classList.remove('live'); });
    /* prepare the scenes this page uses before they are needed */
  const uses = new Set(zones.map(z => z.dataset.scene)), list = ['room', 'loop', 'tile', 'tilez', 'loopz', 'gate', 'ground', 'dust', 'down', 'blur', 'post']; if (uses.has('hall') || uses.has('hallrisk')) list.push('hall'); if (uses.has('stream')) list.push('night', 'card', 'cardz', 'ring', 'veil'); if (uses.has('glass')) list.push('day', 'glass'); if (![...uses].some(u => u === 'home')) list.splice(0, 8); if (E.worlds && [...uses].some(u => E.worlds.info[u])) list.push(...E.worlds.programs);
  const begin = () => { ready = 1; t0 = performance.now(); read(); q = lastQ = want; }, font = document.fonts.load('600 44px Manrope').catch(() => 0); // the glass letters need the brand font before they are printed
  if (!uses.has('leak')) { font.then(begin); setTimeout(() => E.warm(list), 250); }
  else font.then(async () => { sky.style.opacity = 0; // the breach story moves fast, so every moment is drawn once, very small, before it is shown
    const rest = () => new Promise(r => setTimeout(r, 12)); for (const n of list) { E.warm([n]); await rest(); } for (const p of [.2, .7, .95, 1.9, 2.6, 3.4, 4.2]) { q = p; E.paint(state(track, 6, 192, 88), 192, 88); await rest(); } begin(); sky.style.transition = 'opacity 1s'; sky.style.opacity = 1; });
  /* used while building, to make the still pictures */
  root.FourIG.still = (o, w, h) => { const s = { mode: 'h', t: 9, mouse: [0, 0], tint: 1, flash: [0, 0, 0, 0], files: 1100, flow: 2.2, ask: [0, 0, 0, 0], gates: [...GATES, 0], floor: 1, sx: 0, sy: 0, up: null, fov: .74, eye: [3.6, 1.2, 8], at: [0, -.1, 0], ...o }; if (o.world) { const i = E.worlds.info[o.world]; Object.assign(s, { mode: 'w', eye: [...i.cam[0]], at: i.cam[1], fov: .72, t: o.t || 8 }); } if (o.q >= 0) Object.assign(s, root.FourIG.paths.leak(o.q, false, [0, 0], 8), { sx: 0 }); if (o.ride) Object.assign(s, ride(o.ride), { fov: 1.05, floor: 0 }, { gates: [...GATES, 1] }); E.paint(s, w, h); return new Promise(r => sky.toBlob(r, 'image/webp', .84)); };
})(window);
}
