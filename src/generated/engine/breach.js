/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export default function (page) {
const { document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver } = page;
/* The scroll story on the BreachProfiler page: a vault breaks, every page is read, the people affected stand out in a crowd, and it ends with one of them.
   Adds the scene "leak" to js/worlds.js. S.q is how far the visitor has scrolled, in screens. */
(function (root) {
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t, ramp = (x, a, b) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mix3 = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
  root.FourIG.extra = ({ gl, need, HEAD, W, T, MESH, mesh, slab, hash, set, blend, crystal, solid, cards, dots, lines, faces, onFloor, M, blank, bind, STEEL, src, scene, isDepth, isFlip, within }) => {
    const { SHEET, RAND, CARDF, DOTF, FIGV } = src;

    /* ---------- idea 1: where each page is, from the neat vault to the open air ---------- */
    const PLACE = `uniform float uOut, uTall; float grow(float i){ float k = clamp(uOut * 1.3 - .3 * h(i + .9), 0., 1.); return 1. - pow(1. - k, 2.6); }
  vec3 place(float i, float k){ vec3 a = vec3((mod(i, 5.) - 2.) * .58, (mod(floor(i / 5.), 3.) - 1.) * .78, (floor(i / 15.) - 6.5) * .15); float g = h(i) * TAU, z = mix(-8.2, 4.2, h(i + .71)), r = mix(2.5, 1.25, smoothstep(-5.5, -2.5, z)) + 2.7 * sqrt(h(i + .37)); vec3 b = vec3(cos(g) * r * mix(1.3, .62, uTall), sin(g) * r * mix(.78, .74, uTall), z), p = mix(a, b, k);
    return p + normalize(a + vec3(0., 0., 1.1)) * sin(k * 3.14159) * 1.1 + k * .10 * vec3(sin(uT * .31 + i), cos(uT * .27 + i * 2.), sin(uT * .2 + i)); }`;
    need.lcard = [`#version 300 es
  precision highp float; uniform mat4 uVP; uniform float uT, uFlip, uFloorY, uRead, uLeave; out vec2 vU; out vec3 vP, vN; out vec4 vK; flat out vec2 vI; ${RAND} ${SHEET} ${PLACE}
  mat3 spin(vec3 a, float t){ a = normalize(a); float c = cos(t), s = sin(t), k = 1. - c; return mat3(c + a.x*a.x*k, a.y*a.x*k + a.z*s, a.z*a.x*k - a.y*s, a.x*a.y*k - a.z*s, c + a.y*a.y*k, a.z*a.y*k + a.x*s, a.x*a.z*k + a.y*s, a.y*a.z*k - a.x*s, c + a.z*a.z*k); }
  void main(){ float i = float(gl_InstanceID), k = grow(i), a = h(i + .11), b = h(i + .23), c = h(i + .47), d = h(i + .59); vec3 p = place(i, k); mat3 R = spin(vec3(a - .5, b - .5, (c - .5) * .6) + .01, k * (d - .5) * 1.9 + sin(k * 3.14159) * (a - .5) * 9. + k * .12 * sin(uT * .3 + i)); vec2 q = sheetUV(); float seen = smoothstep(0., .25, uRead * 1.35 - .35 * a - .06 * max(0., -p.z));
    vU = q; vI = vec2(floor(c * 7.99), i); vK = vec4(seen, 0., .10 * seen, 0.); sheet(q, p, R[0], R[1], vec2(.50,.68) * (1. - smoothstep(.0, .6, uLeave - .4 * a)), k * .20 * (b - .4) + sin(k * 3.14159) * .12 * (a - .5), k * (c - .5), vP, vN); vec4 w = vec4(vP, 1.); if (uFlip > .5) w.y = 2. * uFloorY - w.y; gl_Position = uVP * w; }`, CARDF(HEAD)];
    /* the figure again, but its points can fly in from anywhere */
    need.cfig = [FIGV.replace('uniform vec3 uEye;', 'uniform vec3 uEye; uniform float uForm, uGain, uPt;').replace('vec3 p = (uM * vec4(l, 1.)).xyz', 'float fk = clamp(uForm * 1.6 - .6 * h(i + .83), 0., 1.); fk = 1. - pow(1. - fk, 3.); l += (vec3(h(i + .19), h(i + .29), h(i + .59)) - .5) * vec3(5., 3.4, 4.) * (1. - fk); vec3 p = (uM * vec4(l, 1.)).xyz').replace('float s = .0072', 'float s = uPt * .0072').replace('+ .0030 * key + .010 * told;', '+ uPt * (.0030 * key + .010 * told);').replace('lum * (1. + 1.2 * told)', 'lum * (1. + 1.2 * told) * uGain * mix(.35, 1., fk)'), DOTF(HEAD)];
    let fig = null; const figure = (m, form, gain, size = 1) => { if (isDepth() || gain <= .01) return; if (!fig) { const d = root.FourIG.person.points(122, .0076), v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); for (const i of [0, 1]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12); gl.vertexAttribDivisor(i, 1); } fig = { v, n: d.length / 6 }; } set('cfig', { uM: m, uForm: form, uGain: gain, uPt: size }); gl.bindVertexArray(fig.v); blend(1, 1); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, fig.n); blend(0); gl.bindVertexArray(blank); };

    /* the vault: one clean block, and the same block already broken into pieces */
    const H = [1.66, 1.34, 1.22]; MESH.person = () => root.FourIG.person.surface(); MESH.vault = () => slab(H, .05); MESH.lid = () => slab([1.78, .055, 1.34], .02); MESH.post = () => slab([.035, 1.38, .035], .012);
    MESH.pieces = () => { const m = mesh(), N = 4; let id = 0; const chip = (o, ax, sg) => { const n = o.map(p => p.map((x, k) => k === ax ? x - sg * .06 : x)), c = o.concat(n).reduce((s, p) => s.map((x, k) => x + p[k] / (2 * o.length)), [0, 0, 0]); m.face(o, c, c); m.face(n, c, c); for (let k = 0; k < o.length; k++) { const l = (k + 1) % o.length; m.face([o[k], o[l], n[l], n[k]], c, c); } };
      const hx = -.35, hy = .22, turn = Math.PI * 2, corner = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => (Math.atan2(b * H[1] - hy, a * H[0] - hx) + turn) % turn), spokes = [...corner]; for (let i = 0; i < 15; i++) { const a = (i + .15 + .7 * hash(i + 60)) / 15 * turn; if (corner.every(c => Math.abs(c - a) > .10)) spokes.push(a); } spokes.sort((a, b) => a - b); const rings = [.10, .26, .50, .84, 1.30, 9], spot = (j, r) => { const a = spokes[j % spokes.length], c = Math.cos(a), n = Math.sin(a), far = Math.min(((c > 0 ? H[0] : -H[0]) - hx) / (c || 1e-6), ((n > 0 ? H[1] : -H[1]) - hy) / (n || 1e-6)), d = r < 0 ? 0 : Math.min(far, rings[r] * (.80 + .45 * hash(j % spokes.length * 7 + r * 3))); return [hx + c * d, hy + n * d, H[2]]; };
      for (let j = 0; j < spokes.length; j++) for (let r = 0; r < rings.length; r++) { const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-3, q = [spot(j, r - 1), spot(j, r), spot(j + 1, r), spot(j + 1, r - 1)].filter((p, i, l) => !l.slice(0, i).some(o => near(o, p))); if (q.length > 2) chip(q, 2, 1); }
      for (const ax of [0, 1, 2]) for (const sg of [-1, 1]) { if (ax === 2 && sg === 1) continue; const [u, v] = [0, 1, 2].filter(k => k !== ax), P = (i, j) => { const e = n => n === 0 || n === N, p = [0, 0, 0], seed = ax * 100 + (sg + 1) * 40 + i * 7 + j; p[ax] = sg * H[ax]; p[u] = (i / N * 2 - 1 + (e(i) ? 0 : (hash(seed) - .5) * .34)) * H[u]; p[v] = (j / N * 2 - 1 + (e(j) ? 0 : (hash(seed + .5) - .5) * .34)) * H[v]; return p; };
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const q = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], cut = hash(++id) > .5 ? [[0, 1, 2], [0, 2, 3]] : [[0, 1, 3], [1, 2, 3]]; for (const t of cut) { const o = t.map(k => q[k]), n = o.map(p => p.map((x, k) => k === ax ? x - sg * .06 : x)), c = o.concat(n).reduce((s, p) => s.map((x, k) => x + p[k] / 6), [0, 0, 0]); m.face(o, c, c); m.face(n, c, c); for (let k = 0; k < 3; k++) { const l = (k + 1) % 3; m.face([o[k], o[l], n[l], n[k]], c, c); } } } } return m.d; };

    T.leak = { ...T.teal }; const DARK = { ...T.teal, c0: [.0012, .006, .007], c1: [.0008, .003, .005], g1: [.003, .030, .028], g2: [.002, .006, .006] }, blendTheme = (k, r) => { for (const n of ['c0', 'c1', 'g1', 'g2', 'C', 'amb', 'low']) T.leak[n] = mix3(mix3(T.teal[n], T.ember[n], k), DARK[n], r); };
    const part = q => q < 3 ? mix(.40, 1.12, cl((q - 2.2) / .8)) : mix(1.12, 3.05, cl(q - 3)); // how far the crowd's own journey has come
    W.leak = { theme: 'leak', cam: [[0, 0, 8], [0, 0, 0]], sx: 0, sun: [[0, 0, 0], 5.2, 1.7], draw(t, th) {
      const S = scene(), q = S.q, rise = ramp(q, 2.3, 2.85), crack = ramp(q, .45, .80), out = cl((q - .80) / 1.05), heat = ramp(q, .35, .82) * (1 - .95 * ramp(q, 1.25, 2.0)), read = ramp(q, 1.45, 2.05), shake = crack * (1 - out) * .014, m = M(Math.sin(t * 41) * shake, Math.cos(t * 37) * shake, 0); blendTheme(heat, rise);
      const files = () => { set(isDepth() ? 'lcardz' : 'lcard', { uOut: out, uRead: read, uLeave: rise * 1.1, uTall: S.tall || 0, uWarm: heat > .01 ? [1.2 * heat, .30 * heat, .10 * heat] : [.2, .7, .6], uHot: .55, uSpot: [0, 0, 0, 0] }); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 14, 210); };
      const steel = () => { if (q > 1.9) return; const up = out * out * 9; solid('lid', [M(0, -1.42, 0), M(out * 1.6, 1.42 + up, -out * 2, 0, 1, 1, out * 2.2)], 1, STEEL, { uRough: .3 }); if (out < .02) solid('post', [[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([x, z]) => M(x * 1.70, 0, z * 1.26)), 1, STEEL); };
      const glow = () => { faces(3, 1, 3.4, { uAt: [0, 0, -1.4], uTone: [.05 + .8 * heat, .22 * (1 - heat) + .10 * heat, .19 * (1 - heat) + .03 * heat].map(v => v * (1 - ramp(q, 1.1, 1.6))) }, 1); };
      const glass = o => { if (out <= 0) crystal(crack > .02 ? 'pieces' : 'vault', m, { uTint: [.80, .97, .94], uThick: .12, uBev: crack > .02 ? .010 + .012 * crack : .05, uWave: .02, uLamp: [0, 0, .4, .9 * heat], uCore: [1, .20, .06], ...o }); else if (out < .46) crystal('pieces', M(), { uBurst: .02 + 7 * out * out + 1.1 * out, uTint: [.90, .86, .84], uThick: .16, uBev: .022, uWave: 0, uLamp: [0, 0, 1, 1.1 * (1 - out)], uCore: [1, .24, .08] }); };
      const all = () => { glow(); steel(); files(); if (!isFlip()) glass(); };
      if (q < .84) onFloor(th, -1.48, all, { uBlob: [0, 0, 1.6, 1.2] }); else all();
      if (isDepth()) return; if (out > 0 && out < .55) faces(3, 1, 2.2 + 5 * out, { uAt: [0, 0, 0], uTone: [2.6, .62, .18].map(v => v * (1 - out / .55) ** 1.5) }, 1);
      if (q > 2.2) crowd(q);
      dots(99, 80); } };
    need.lcardz = [need.lcard[0], `#version 300 es
  precision mediump float; void main(){}`];

    /* ---------- idea 2: a small picture of the figure from eight sides, stood up four thousand times ---------- */
    const COLS = 64, ROWS_ = 66, HERO = [1.2, 0, -21], LAND = [1.4, -2.25, -8.4]; let sheet = null;
    const portrait = () => { const P = root.FourIG.person.points(104, .0098), c = document.createElement('canvas'); c.width = 8 * 352; c.height = 352; const x = c.getContext('2d'); for (let k = 0; k < 8; k++) { const y = (k / 7 - .5) * 1.7, co = Math.cos(y), si = Math.sin(y), span = {}, ox = k * 352 + 176; for (let i = 0; i < P.length; i += 6) { const px = P[i] * co + P[i + 2] * si, r = Math.round(P[i + 1] * 200); const s = span[r] || (span[r] = [9, -9]); s[0] = Math.min(s[0], px); s[1] = Math.max(s[1], px); }
      x.fillStyle = '#000'; for (const r in span) x.fillRect(ox + span[r][0] * 200 - .5, 116 - r - 2.4, (span[r][1] - span[r][0]) * 200 + 1, 4.8); for (let i = 0; i < P.length; i += 6) { const nz = P[i + 5] * co - P[i + 3] * si, nx = P[i + 3] * co + P[i + 5] * si, ny = P[i + 4]; if (nz < .03) continue; const key = Math.max(0, -.62 * nx + .45 * ny + .55 * nz), l = .07 + 1.15 * key ** 3.4 + .55 * (1 - nz) ** 2.6; x.fillStyle = `rgb(${Math.min(255, l * 255) | 0},0,0)`; x.fillRect(ox + (P[i] * co + P[i + 2] * si) * 200 - .65, 116 - P[i + 1] * 200 - .65, 1.3, 1.3); } } return c; };
    need.crowd = [`#version 300 es
  precision highp float; uniform mat4 uVP; uniform float uT, uWave, uDive, uShow, uClear; uniform vec3 uEye, uHero; out vec2 vU; out vec4 vC; ${RAND}
  void main(){ float i = float(gl_InstanceID), col = mod(i, ${COLS}.), row = floor(i / ${COLS}.), a = h(i), b = h(i + .37), c = h(i + .71); vec3 p = vec3((col - 31.5 + .5 * mod(row, 2.)) * 1.22 + (a - .5) * .55, -.06 + .10 * (b - .5) + .012 * sin(uT * .9 + i), -66. + row * 1.08 + (c - .5) * .5); vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1); float s = .90 + .12 * b, hero = step(length(p.xz - uHero.xz), .95), dist = length(p - uEye);
    p += vec3((q.x - .5) * 1.76 * s, (-1.18 + q.y * 1.76) * s, 0.); float yaw = floor(h(i + .23) * 7.99); vU = vec2((yaw + mix(.01, .99, q.x)) / 8., 1. - q.y);
    float past = uWave - (uEye.z * 0. - p.z), near = exp(-past * past * .035) * step(-60., past), hit = step(.87, h(i * 1.31 + 5.)) * smoothstep(0., 2.5, past), fog = exp(-max(0., dist - 4.) * .052) * (.65 + .7 * a), way = uClear * step(abs(p.x - uHero.x), 2.3) * step(uHero.z - .7, p.z); way = smoothstep(0., .5, way); vec3 tone = mix(vec3(.20,.86,.75), vec3(1.7,.50,.27), hit);
    vC = vec4(tone * (.62 + .9 * hit + 1.7 * near) * fog * mix(1., .30, uDive), smoothstep(0., .5, uShow * 1.5 - a) * (1. - hero) * (1. - way) * smoothstep(.7, 1.5, dist)); gl_Position = uVP * vec4(p, 1.); }`, HEAD + `in vec2 vU; in vec4 vC; uniform sampler2D uFace; void main(){ vec4 c = texture(uFace, vU); float low = smoothstep(1., .62, vU.y); float a = c.a * vC.a; if (a < .01) discard; vec3 l = c.r / max(c.a, .01) * vC.rgb * 1.9 * low; o = vec4((l + vec3(.0012,.006,.0065)) * a, a); }`];
    const crowd = q => {
      if (!sheet) { sheet = gl.createTexture(); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, sheet); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, portrait()); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); gl.activeTexture(gl.TEXTURE0); }
      const c = part(q), show = ramp(q, 2.2, 2.75), dive = ramp(c, 1.75, 2.6), near = ramp(c, 1.85, 2.3), pages = cl((c - 2.25) / .7), t = scene().t;
      within(LAND, 1, () => {
        faces(3, 1, 26, { uAt: [0, 2, -66], uTone: [.012, .19, .165].map(v => v * ramp(c, 1.25, 2.1)) }, 1); const u = set('crowd', { uWave: mix(-14, 74, cl((c - .35) / 1.35)), uDive: dive, uShow: show, uClear: ramp(c, 1.45, 1.95), uHero: HERO }); bind(u.uFace, sheet, 3); gl.activeTexture(gl.TEXTURE0); blend(1); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, COLS * ROWS_); blend(0);
        if (near > 0) within([HERO[0], -.30, HERO[2]], .42, () => { const m = M(0, .62, 0, -.45 + .14 * Math.sin(t * .22), 2.25); if (near > .5) { solid('person', m, 4, [.05, .30, .27]); if (pages > 0) { cards(6, Math.ceil(30 * pages), { uHot: .5 }); lines(22, Math.ceil(30 * pages), 24, 1.5); } } figure(m, 1, near * .95, .42); });
      });
    };

    /* where the camera is at each point of the scroll */
    root.FourIG.paths = {
      leak(q, tall, mouse, t) {
        const k = ramp(q, .15, .85), g = ramp(q, 1.0, 2.6), over = ramp(q, 2.05, 2.7), jolt = Math.exp(-Math.max(0, q - .82) * 9) * ramp(q, .79, .82) * .05;
        let eye = mix3(mix3([3.4, 1.15, 8.4], [.5, .25, 6.1], k), [0, .12, .4], g), at = mix3([0, 0, 0], [0, .15, -9.4], ramp(q, 1.0, 1.7)); if (tall) { const f = mix(1.65, 1.2, g); eye[0] *= f; eye[2] *= f; }
        const c = part(q), f = ramp(c, .1, 1.8), d = ramp(c, 1.6, 2.7), eye2 = mix3(mix3([-1.5, 2.2, 8.5], [0, 1.6, -10], f), [HERO[0] + .1, .02, HERO[2] + (tall ? 5 : 3.5)], d).map((v, i) => v + LAND[i]), at2 = mix3(mix3([0, -.6, -8], [.6, .1, -20], f), [HERO[0], -.06, HERO[2]], d).map((v, i) => v + LAND[i]);
        eye = mix3(eye, eye2, over); at = mix3(at, at2, over); const calm = 1 - d * .7; eye[0] += mouse[0] * .28 * calm + Math.sin(t * 60) * jolt; eye[1] += mouse[1] * .17 * calm + Math.cos(t * 53) * jolt;
        const sx = mix(mix(mix(.38, .10, k), 0, g), .34 * d, over), sy = tall ? mix(-.34 * (1 - k * .5) * (1 - g), mix(.02, .24, d), over) : mix(0, mix(-.52, 0, ramp(c, .2, 1.4)), over);
        return { q, tall: tall ? 1 : 0, eye, at, sx: tall ? 0 : sx, sy, fov: mix(mix(.72, .86, g), .80, over), far: 90, smooth: 2 };
      }
    };
    return ['gem', 'gemz', 'solid', 'wdot', 'face', 'back', 'wfloor', 'wcard', 'wline', 'lcard', 'lcardz', 'cfig', 'crowd'];
  };
})(window);
}
