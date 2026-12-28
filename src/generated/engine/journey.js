/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export default function (page) {
const { document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver } = page;
/* Drives the live scenes from scrolling. Without WebGL2, or with motion turned off, the page keeps its still pictures. */
(function (root) {
  const track = document.getElementById('story'), sky = document.getElementById('sky'), pinsEl = document.getElementById('pins'), header = document.querySelector('.top');
  const zones = [...document.querySelectorAll('[data-scene]')], buttons = [...track.querySelectorAll('.steps button')], panels = [...track.querySelectorAll('.panel')];
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = t => t * t * (3 - 2 * t), ramp = (p, a, b) => ease(clamp((p - a) / (b - a))), mix = (a, b, k) => a + (b - a) * k, mix3 = (a, b, k) => a.map((v, i) => mix(v, b[i], k));

  /* header follows the tone of whatever is under it; the app window straightens as it arrives */
  const toned = [...document.querySelectorAll('section[data-tone],footer[data-tone]')], tilt = document.querySelector('.tilt'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches && !root.FourIG.forceMotion;
  let q = 0, want = 0;
  function chrome() {
    const y = header.offsetHeight / 2, at = toned.find(s => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
    let tone = at ? at.dataset.tone : 'dark'; if (at === track && track.classList.contains('live')) tone = q > 4.5 ? 'light' : 'dark';
    header.dataset.tone = tone; header.classList.toggle('solid', scrollY > 40);
    if (tilt && !calm) { const r = tilt.getBoundingClientRect(); const k = 1 - ramp(innerHeight - r.top, innerHeight * .05, innerHeight * .75); tilt.style.setProperty('--k', k.toFixed(3)); tilt.classList.toggle('flat', k < .001); }
  }
  addEventListener('scroll', chrome, { passive: true }); addEventListener('resize', chrome); chrome();

  let E = null;
  if (!calm && document.documentElement.dataset.still !== '1') { try { E = root.FourIG.makeScenes(sky); } catch (e) { console.warn('Live scenes are off:', e.message); } }
  if (!E) { document.documentElement.classList.remove('may-live'); return; }
  document.documentElement.classList.add('live-sky'); track.classList.add('live'); chrome();

  const W = 1.32, NAMES = ['SharePoint', 'Outlook', 'Azure Blob', 'File share'], TAGS = ['HR record', 'Retain 7 years', 'Legal hold'];
  const pin = (text, cls) => { const el = document.createElement('span'); el.className = 'pin ' + (cls || ''); el.textContent = text; pinsEl.append(el); return el; };
  const srcPins = NAMES.map((n, i) => ({ el: pin(n), side: i % 2 ? 1 : -1, slot: i, z: null })), hotPins = ['Personal data found', 'Bank details found'].map((n, i) => ({ el: pin(n, 'risk'), side: i ? 1 : -1, slot: i, z: null })), tagPins = TAGS.map((n, i) => ({ el: pin(n), i }));
  const show = (el, on, x, y) => { if (on > .01) on *= clamp((Math.min(x, innerWidth - x) - el.offsetWidth / 2) / 24); /* fade before touching the edge */ el.style.opacity = on.toFixed(3); el.style.visibility = on > .01 ? 'visible' : 'hidden'; if (on > .01) { el.style.left = x + 'px'; el.style.top = y + 'px'; } };

  let go = 0, gate = 6, speed = 0, mouse = [0, 0], aim = [0, 0], last = 0, raf = 0, t0 = performance.now(), wasY = 0, lastQ = 0, scene = 'a';
  const pace = root.FourIG.makePacer();
  const NIGHT = [.62, .86, .95], DAYL = [.96, .98, .97];

  function state(t, w, h) {
    const tall = w / h < 1, s = { t, mouse, flash: [0, 0, 0, 0], files: tall ? 3200 : 5200 };
    s.mode = scene === 'journey' ? (q < 2.5 ? 'a' : q < 4.5 ? 'b' : 'c') : scene;
    if (s.mode === 'a') {
      const rush = scene === 'journey' ? clamp((q - 2.12) / .38) : 0;
      Object.assign(s, { go: go + rush ** 3 * 9, gate: scene === 'journey' && q > 1.55 ? go + mix(gate - go, 1.2 + 6 * (1 - rush), ramp(q, 1.55, 2.3)) + rush ** 3 * 9 : gate, risk: scene === 'journey' ? ramp(q, 1.45, 1.9) : 0, hint: scene === 'journey' ? 1 - ramp(q, .35, .8) : 1, zoom: mix(1.02, .62, rush ** 2), sx: tall || scene !== 'journey' ? 0 : mix(.24, .0, ramp(q, 2.1, 2.45)), sy: tall ? -.06 : 0 });
      s.flash = [...NIGHT, ramp(q, 2.36, 2.5) * (scene === 'journey')];
    } else if (s.mode === 'b') {
      const j = scene === 'journey', inn = j ? ramp(q, 2.5, 3.0) : 1, side = j ? ramp(q, 3.15, 3.95) : 0, dive = j ? clamp((q - 4.12) / .38) ** 2 : 0, far = tall ? 1.5 : 1;
      let eye = mix3([.5, .15, 1.1], [3.3, 1.7, 8.2 * far], inn), at = mix3([.2, 0, 0], [.2, 0, 0], inn); eye = mix3(eye, [8.4, 1.0, 6.6 * far], side); at = mix3(at, [3.5, 0, 0], side); eye = mix3(eye, [4.6, .25, 2.2], dive); at = mix3(at, [4.4, .2, 0], dive);
      s.eye = [eye[0] + mouse[0] * .6 * (1 - dive), eye[1] + mouse[1] * .4 + .12 * Math.sin(t * .2), eye[2]]; s.at = at; s.sx = tall ? 0 : mix(.24, .30, side) * inn * (1 - dive); s.sy = (tall ? -.30 : mix(-.22, -.04, side)) * inn * (1 - dive);
      if (!j) { s.eye = [4.4 + mouse[0] * .5, 2.0 + mouse[1] * .3, 10.5 * far]; s.at = [.4, 0, 0]; s.sx = 0; s.sy = 0; }
      s.flash = j ? (q < 3.5 ? [...NIGHT, 1 - ramp(q, 2.5, 2.72)] : [...DAYL, ramp(q, 4.34, 4.5)]) : s.flash;
    } else {
      const inn = ramp(q, 4.5, 5.0), close = ramp(q, 5.05, 5.7), eye = mix3(mix3([-.9, .2, 3.6], [-1.9, .55, tall ? 10.5 : 7.2], inn), tall ? [-1.7, .3, 8.6] : [-1.7, .25, 5.9], close);
      s.eye = [eye[0] + mouse[0] * .5, eye[1] + mouse[1] * .3, eye[2]]; s.at = mix3([0, 0, -.6], [-.25, 0, -.3], close); s.sx = tall ? 0 : mix(.30, .34, close); s.sy = tall ? -.24 : 0; s.read = ramp(q, 4.7, 5.62) * .98; s.flash = [...DAYL, 1 - ramp(q, 4.5, 4.75)];
    }
    return s;
  }
  function labels(s, w, h, t) {
    const hall = (x, y, z) => { const ro = [s.mouse[0] * .22 + .10 * Math.sin(t * .22), 1.22 + s.mouse[1] * .10, s.go], d = [x - ro[0], y - ro[1], z - ro[2]]; return [w / 2 + (d[0] / d[2] * s.zoom - s.mouse[0] * .05 + .02 + s.sx) * h, h / 2 - (d[1] / d[2] * s.zoom - .015 + s.sy) * h, d[2]]; };
    const tall = w / h < 1, wall = (list, on, y0, first, gap, ys) => { if (tall) { first = ys.length > 2 ? 9.2 : 12.4; gap = .8; } for (const p of list) { const y = tall ? ys[p.slot] : y0 + (p.slot > 1 ? -.62 : 0); if (on < .01 || p.z === null || p.z - s.go < (tall ? first - 2.2 : 1.5)) p.z = s.go + first + p.slot * gap; const [px, py, d] = hall(p.side * W, y, p.z); show(p.el, on * clamp((d - (tall ? first - 2.1 : 1.6)) / .8), px, py); } };
    const j = scene === 'journey';
    wall(srcPins, j && s.mode === 'a' ? ramp(q, .62, .85) * (1 - ramp(q, 1.38, 1.55)) : 0, 1.98, 3.9, 1.0, [2.3, 1.75, 1.2, .62]); wall(hotPins, j && s.mode === 'a' ? ramp(q, 1.72, 1.92) * (1 - ramp(q, 2.12, 2.25)) : 0, 1.45, 4.5, .4, [2.15, 1.0]);
    for (const p of tagPins) { const on = j && s.mode === 'b' ? ramp(q, 3.66, 3.86) * (1 - ramp(q, 4.12, 4.25)) : 0; if (!on) { show(p.el, 0); continue; }
      const u = (t * .34 / 5.4 + p.i / 3) % 1, P = [2.0 + u * 5.4, [1.42, .62, -.18][p.i], [-.5, .55, 1.56][p.i], 1], c = [0, 1, 3].map(r => s.vp[r] * P[0] + s.vp[4 + r] * P[1] + s.vp[8 + r] * P[2] + s.vp[12 + r]); show(p.el, on * Math.min(clamp(u / .12), clamp((1 - u) / .2)), (c[0] / c[2] * .5 + .5) * w, (.5 - c[1] / c[2] * .5) * h); }
  }
  function frame(now) {
    raf = 0; const mid = innerHeight / 2, z = zones.find(e => { const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0 && (r.top <= mid || r.top < innerHeight) && r.bottom > (e === track ? 0 : mid * .4); });
    if (!z || document.hidden) return; // nothing on screen needs the scenes
    const gap = now - last, dt = Math.min(.05, gap / 1000); last = now; const w = innerWidth, h = innerHeight, t = 6 + (now - t0) / 1000;
    const [CW, CH] = pace(gap, dt, Math.abs(want - q) > .002 || scrollY !== wasY, w, h); wasY = scrollY;
    scene = z === track ? 'journey' : z.dataset.scene;
    q += (want - q) * (1 - Math.exp(-dt * 6.5)); if (Math.abs(q - want) < .0004) q = want; const dq = q - lastQ; lastQ = q; mouse = mouse.map((v, i) => v + (aim[i] - v) * .06);
    go += dt * (scene === 'journey' ? mix(.42, .10, ramp(q, .5, .9)) : .30) + (scene === 'journey' ? dq * 2.6 : 0); gate += dt * 2.1; if (gate > go + 19 || gate < go - 3) gate = go + 1.5;
    const s = state(t, w, h), age = clamp((now - t0) / 1300); if (age < 1) s.flash = [.02, .06, .10, 1 - ease(age)];
    E.paint(s, CW, CH); labels(s, w, h, t); chrome();
    if (scene === 'journey') { sky.dataset.scene = s.mode; const step = q < .5 ? 0 : q < 1.5 ? 1 : q < 2.5 ? 2 : q < 4.5 ? 3 : 4; buttons.forEach((b, i) => i + 1 === step ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); track.dataset.now = s.mode;
      panels.forEach((p, i) => { const last = i === panels.length - 1; p.style.setProperty('--on', (i === 0 ? 1 - ramp(q, .38, .72) : ramp(q, i - .42, i - .12) * (last ? 1 : 1 - ramp(q, i + .24, i + .5))).toFixed(3)); }); } else sky.dataset.scene = scene;
    raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const read = () => { const r = track.getBoundingClientRect(); want = clamp(-r.top / innerHeight, 0, 5.7); wake(); };
  addEventListener('scroll', read, { passive: true }); addEventListener('resize', read); document.addEventListener('visibilitychange', wake);
  if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => { aim = [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2]; });
  sky.addEventListener('webglcontextlost', () => { document.documentElement.classList.remove('live-sky', 'may-live'); track.classList.remove('live'); });
  buttons.forEach((b, i) => b.addEventListener('click', () => scrollTo({ top: scrollY + track.getBoundingClientRect().top + innerHeight * [1, 2, 3, 5.65][i] })));
  read(); q = lastQ = want;
  document.fonts.load('600 44px Manrope').finally(() => setTimeout(() => E.warm(), 300));
  /* used while building, to make the still pictures */
  root.FourIG.still = (at, w, h) => { const keep = [q, scene, mouse]; q = at; scene = 'journey'; mouse = [0, 0]; const s = state(9, w, h); s.sx = s.sy = 0; E.paint(s, w, h); [q, scene, mouse] = keep; return new Promise(r => sky.toBlob(r, 'image/webp', .84)); };
})(window);
}
