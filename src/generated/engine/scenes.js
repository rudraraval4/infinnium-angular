/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export default function (page) {
const { document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver } = page;
/* The live scenes: data hall (a), file stream (b), glass files (c), infinity loop (h). WebGL2, no library.
   FourIG.makeScenes(canvas) returns { paint(state) } or null when the browser cannot show them. */
(function (root) {
  const { SHEET, PAPER, LIGHT, GLASS, EMPTY, ROWS } = root.FourIG.matter;
  const FULL = `#version 300 es
  void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2. - 1., 0., 1.); }`;
  const HEAD = `#version 300 es
  precision highp float; out vec4 o; uniform vec2 uR, uMouse; uniform float uT;
  uniform vec3 uSky;
  #define SKY uSky
  const vec3 CORAL = vec3(1.,.20,.07);
  float h1(float n){ return fract(sin(n * 127.1) * 43758.5453); } float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  `;

  /* A. Inside a data hall. The corridor is solved exactly per pixel, with one true reflection in the floor. */
  const HALL = HEAD + `
  const float W = 1.32, H = 2.75, RACK = .82; uniform float uGo, uShift, uGate, uRisk, uHint, uZoom, uLift;
  float band(float x, float a, float b, float s){ return smoothstep(a - s, a + s, x) * smoothstep(b + s, b - s, x); }
  float gZ() { return uGate; }
  vec3 rackWall(vec3 p, vec3 rd, float t){
    float px = t * 1.1 / uR.y / max(.16, abs(rd.x)), py = t * 1.1 / uR.y, side = sign(p.x);
    float id = floor(p.z / RACK) + side * 57., f = fract(p.z / RACK), s = px / RACK;
    float risky = step(.64, h1(id + 3.)), seen = max(uRisk, uHint * smoothstep(.0, .5, gZ() - p.z));
    // steel frame around each rack
    float open = band(f, .075, .925, s) * band(p.y, .12, 2.28, py);
    vec3 frame = vec3(.030,.042,.058) * (1. + .5 * smoothstep(.0, 2.4, p.y));
    float seam = smoothstep(.008 + s, .0, min(f, 1. - f)); frame *= 1. - .85 * seam;
    frame += vec3(.10,.13,.16) * smoothstep(.012 + s, .0, abs(f - .066)) * .9;
    // servers sit behind the door: step the ray inwards
    float dep = .10 / max(.12, abs(rd.x)); vec3 q = p + rd * dep; float g = (q.z / RACK - floor(p.z / RACK));
    float inside = band(g, .085, .915, s), ru = q.y / .0905, r = floor(ru), fy = fract(ru), sy = py / .0905, k = h2(vec2(r, id));
    float tall = step(.62, k); if (tall > .5) { float r2 = floor(ru * .5); fy = fract(ru * .5); sy *= .5; r = r2 * 2. + 1000.; k = h2(vec2(r, id)); }
    vec3 face = mix(vec3(.018,.026,.038), vec3(.065,.080,.098), k * .7) * (1.05 - .35 * fy);
    face *= band(fy, .06, .95, sy);                                                              // gap between units
    float bays = tall > .5 ? 12. : 8., bx = fract(g * bays), bid = floor(g * bays); face *= mix(1., .35, smoothstep(.06 + s * bays, .0, min(bx, 1. - bx)) * step(.25, k));
    float mesh = .5 + .5 * sin(g * 460.) * sin(q.y * 380.); face *= mix(.78, .45 + .8 * mesh, clamp(1. - t * .55, 0., 1.));
    face += vec3(.20,.26,.32) * smoothstep(.05 + sy, .0, abs(fy - .90)) * .22;                      // lit top lip
    // status lights
    float live = step(.30, h2(vec2(bid + 9., r + id))), rate = 1.5 + 6. * h2(vec2(bid, r + id * 3.)), blink = .35 + .65 * step(.42, fract(uT * rate * .35 + h2(vec2(r, bid))));
    vec2 lp = vec2((bx - .5) / bays * RACK, (fy - .26) * (tall > .5 ? .181 : .0905)); float ld = length(lp * vec2(.8, 1.)), rad = .0042, soft = py * 1.1;
    float led = smoothstep(rad + soft, rad - soft * .5, ld) * min(1., rad * rad / (soft * soft) + .25);
    vec3 lc = mix(mix(vec3(.10,.42,1.), vec3(.35,.85,1.), h2(vec2(bid, r))), CORAL, risky * seen * step(.25, h2(vec2(r, id + bid))));
    vec3 inner = face * (vec3(.75,.95,1.1) * (.55 + .5 * smoothstep(2.3, .2, abs(q.y - 1.6)))) + lc * led * live * blink * 7.;
    inner += lc * live * blink * exp(-ld * 95.) * .16;
    inner *= mix(.12, 1., inside);
    vec3 warn = CORAL * risky * seen; inner += warn * (.012 + .20 * exp(-abs(g - .03) * 5.) + .16 * exp(-abs(g - .97) * 6.) + .10 * exp(-abs(fy - .06) * 9.)) * (.8 + .2 * sin(uT * 2.2 + id)) * (.35 + face * 9.);
    // light strip down each frame
    float strip = smoothstep(.010 + s, .002, abs(f - .030)) * band(p.y, .14, 2.26, py), run = pow(fract(p.y * .32 - uT * .45 + h1(id)), 7.);
    vec3 sc = mix(SKY, CORAL * 1.1, risky * seen); frame += sc * strip * (1.1 + 3.6 * run) + sc * exp(-abs(f - .03) * 34.) * .075;
    // reflections in the glass door: the ceiling light and the racks opposite
    vec3 rr = vec3(-rd.x, rd.y, rd.z), glass = vec3(0.); float fr = .045 + .75 * pow(1. - abs(rd.x), 4.);
    if (rr.y > .01) { float tc = (H - p.y) / rr.y; float cx = p.x + rr.x * tc, cz = p.z + rr.z * tc; glass += vec3(.85,.95,1.) * smoothstep(.17, .10, abs(cx)) * step(.10, fract(cz / 1.64)) * 2.4 * exp(-tc * .10); }
    float ox = 2. * W / max(.05, abs(rr.x)), oz = p.z + rr.z * ox; glass += SKY * smoothstep(.05, .0, abs(fract(oz / RACK) - .03)) * step(abs(p.y + rr.y * ox - 1.2), 1.05) * .7 * exp(-ox * .10);
    return mix(frame, inner + glass * fr, open);
  }
  vec3 ceiling(vec3 p, float t){
    float px = t * 1.4 / uR.y; vec3 c = vec3(.020,.028,.040); vec2 g = abs(fract(p.xz / vec2(.66, .82)) - .5); c *= 1. - .5 * smoothstep(.485, .5, max(g.x, g.y));
    float seg = band(fract(p.z / 1.64), .10, .99, .004 + px); c += vec3(.86,.95,1.) * smoothstep(.125 + px, .115, abs(p.x)) * seg * 1.55; c += vec3(.35,.55,.68) * exp(-abs(p.x) * 5.) * .06;
    for (int i = 0; i < 6; i++) { float fi = float(i), x = (mod(fi, 3.) - 1.) * .055 + (fi < 3. ? -.86 : .86), w = smoothstep(.013 + px, .006, abs(p.x - x)); // cables carrying data
      float s = fract(p.z * .11 - uT * (.38 + .2 * h1(fi)) + h1(fi * 7.)), hot = step(.82, h1(fi + floor(p.z * .11 - uT * (.38 + .2 * h1(fi)) + h1(fi * 7.)))); c = mix(c, vec3(.02,.05,.08), w * .8); c += mix(SKY * 1.6, CORAL, hot) * w * pow(s, 14.) * 7.; }
    return c;
  }
  vec3 surf(vec3 ro, vec3 rd, out vec3 p, out float t, out float kind){
    float dx = rd.x < 0. ? min(rd.x, -2e-3) : max(rd.x, 2e-3), dy = rd.y < 0. ? min(rd.y, -2e-3) : max(rd.y, 2e-3), tx = ((dx < 0. ? -W : W) - ro.x) / dx, ty = ((dy > 0. ? H : 0.) - ro.y) / dy;
    t = min(tx, ty); p = ro + rd * t; kind = tx < ty ? 0. : rd.y > 0. ? 1. : 2.;
    vec3 c = kind < .5 ? rackWall(p, rd, t) : kind < 1.5 ? ceiling(p, t) : vec3(0.);
    if (kind < .5) c *= .55 + .45 * smoothstep(.0, .5, p.y);
    return c;
  }
  vec3 fog(vec3 c, float t){ return mix(vec3(.026,.085,.150), c, exp(-max(0., t - 2.) * .085)); }
  vec3 scan(vec3 c, vec3 p, float t){ float d = p.z - gZ(); return c + SKY * (exp(-abs(d) * 26.) * 3.2 + (d < 0. ? exp(d * 1.7) * .16 : 0.)) * exp(-t * .06); }
  void main(){
    vec2 uv = (gl_FragCoord.xy - .5 * uR) / uR.y; uv.x -= uShift; uv.y -= uLift;
    vec3 ro = vec3(uMouse.x * .22 + .10 * sin(uT * .22), 1.22 + uMouse.y * .10, uGo), rd = normalize(vec3(uv.x + uMouse.x * .05 - .02, uv.y + .015, uZoom)), p, p2; float t, t2, k, k2;
    vec3 c = surf(ro, rd, p, t, k);
    if (k > 1.5) { // polished floor
      float px = t * 1.4 / uR.y; vec2 tile = p.xz / vec2(.66, .66), g = abs(fract(tile) - .5); float id = h2(floor(tile));
      vec3 n = normalize(vec3(.0016 * sin(p.x * 23. + p.z * 7.) + .0011 * sin(p.x * 61. - p.z * 31.), 1., .0026 * sin(p.z * 19. + p.x * 11.) + .0016 * sin(p.z * 53. + id * 40.))); vec3 r = reflect(rd, n);
      vec3 rc = scan(surf(p + vec3(0., .001, 0.), r, p2, t2, k2), p2, t + t2); rc = fog(rc, t + t2); float fr = .10 + .78 * pow(1. - abs(rd.y), 3.2);
      c = vec3(.026,.036,.050) * (.85 + .3 * id); c += rc * fr * (.72 + .28 * id); c *= 1. - .55 * smoothstep(.5 - .004 - px, .5, max(g.x, g.y));
      float edge = smoothstep(.022 + px, .010, abs(abs(p.x) - W + .05)); c += SKY * edge * (1.2 + 3. * pow(fract(p.z * .16 - uT * .5), 9.)); c += SKY * exp(-(W - abs(p.x)) * 9.) * .06;
    }
    c = scan(c, p, t); c = fog(c, t);
    c += SKY * .05 * exp(-abs(uv.y) * 5. - abs(uv.x) * 3.5);
    o = vec4(c, 1.);
  }`;

  /* B. Loose papers tumble in, pass the ring and leave in order. */
  const CARDV = `#version 300 es
  precision highp float; uniform mat4 uVP; uniform float uT; uniform vec2 uMouse; out vec2 vU; out vec3 vN, vP; out vec4 vK; out float vAge; flat out vec2 vI;
  float h(float n){ return fract(sin(n * 91.345 + 3.1) * 47453.5453); } ${SHEET}
  mat3 rot(vec3 a, float t){ a = normalize(a); float c = cos(t), s = sin(t), k = 1. - c; return mat3(c + a.x*a.x*k, a.y*a.x*k + a.z*s, a.z*a.x*k - a.y*s, a.x*a.y*k - a.z*s, c + a.y*a.y*k, a.z*a.y*k + a.x*s, a.x*a.z*k + a.y*s, a.y*a.z*k - a.x*s, c + a.z*a.z*k); }
  void main(){
    float i = float(gl_InstanceID), b = h(i + .31), c = h(i + .57), d = h(i + .83), slot = mod(i * 17., 38.), row = mod(floor(i / 38.), 6.), lane = 4. - mod(floor(i / 228.), 5.); vec2 q = sheetUV(); /* nearest rows first */
    float x0 = fract(slot / 38. + uT * .017) * 17. - 8.5, order = smoothstep(-.1, 1.7, x0), x = x0 + (h(i) - .5) * 1.6 * (1. - smoothstep(-2.4, .3, x0)), near = smoothstep(-8.5, -.1, x);
    float ang = b * 6.2832 + x * .55 + uT * .10, rad = mix(3.1, 1.02, near * near * (3. - 2. * near)) * sqrt(.04 + .96 * c), loose = 1. - near * .75; vec3 w = vec3(x, sin(ang) * rad, cos(ang) * rad);
    w += loose * vec3(.0, .55 * sin(x * 1.3 + i * .7 + uT * .5), .55 * cos(x * 1.1 + i * 1.3 + uT * .4)); vec3 P = mix(w, vec3(x0, (row - 2.5) * .60, (lane - 2.) * .86), order);
    vec2 m = uMouse * vec2(5., 2.6); vec3 away = P - vec3(m.x + 1., m.y, 1.); float push = exp(-dot(away, away) * .55) * (1. - order * .8); P += normalize(away + 1e-3) * push * .9;
    mat3 R = rot(vec3(b - .5, c - .5, d - .5) + .01, (uT * (.25 + d * .5) + i) * 1.0); vec3 fx = normalize(mix(R[0], vec3(.58,0.,-.81), order)), fy = mix(R[1], vec3(0.,1.,0.), order); fy = normalize(fy - fx * dot(fx, fy)); // after the ring the pages turn to face you
    sheet(q, P, fx, fy, vec2(.40,.55) * (.86 + .14 * order) * smoothstep(8.5, 7.9, abs(x0)), mix(.15 * sin(uT * 1.1 + i * 2.) + .05 * (d - .5), .012, order), (c - .5) * 1.4 * (1. - order), vP, vN);
    vU = q; vI = vec2(floor(h(i + 3.) * 7.99), i); vK = vec4(step(.55, h(i + 5.)), d, order, h(i + 2.)); vAge = x0; gl_Position = uVP * vec4(vP, 1.);
  }`;
  const CARDF = HEAD + PAPER + `in vec2 vU; in vec3 vN, vP; in vec4 vK; in float vAge; flat in vec2 vI; uniform vec3 uEye;
  void main(){ vec3 V = normalize(uEye - vP); float done = smoothstep(-.10, .35, vAge + (vU.x - .5) * .3), toRing = exp(-abs(vAge) * 1.1); vec3 N = normalize(vN); vec2 pg = vU; if (vK.w > .45 && dot(N, V) < 0.) { N = -N; pg.x = 1. - pg.x; }
    vec3 lit = paper(pg, vI.x, N, V, vP, vK.x, done, mix(vec3(1.), vec3(.93,.965,.96), vK.y), SKY * toRing * 1.1, .10 * (1. - done));
    float dist = length(uEye - vP); lit = mix(SKY * vec3(.012,.036,.058), lit, exp(-max(0., dist - 7.) * .13)); o = vec4(lit, 1.); }`;
  const RINGV = `#version 300 es
  precision highp float; uniform mat4 uVP; out vec3 vN, vP; out vec2 vA; const float S = 220., Q = 28.;
  void main(){ int c = gl_VertexID % 6; int f = gl_VertexID / 6; float i = float(f % 220), j = float(f / 220); vec2 k = c == 0 ? vec2(0,0) : c == 1 || c == 3 ? vec2(1,0) : c == 2 || c == 5 ? vec2(0,1) : vec2(1,1);
    float a = (i + k.x) / S * 6.28318, b = (j + k.y) / Q * 6.28318; vec2 sq = sign(vec2(cos(b), sin(b))) * pow(abs(vec2(cos(b), sin(b))), vec2(.45)); float R = 1.92 + sq.x * .125; vec3 r = vec3(0., cos(a), sin(a));
    vP = r * R + vec3(sq.y * .24, 0., 0.); vec2 nn = normalize(sign(vec2(cos(b), sin(b))) * pow(abs(vec2(cos(b), sin(b))), vec2(1.55)) + 1e-5); vN = r * nn.x + vec3(nn.y, 0., 0.); vA = vec2(a, b); gl_Position = uVP * vec4(vP, 1.); }`;
  const RINGF = HEAD + LIGHT + `in vec3 vN, vP; in vec2 vA; uniform vec3 uEye;

  void main(){ vec3 V = normalize(uEye - vP), N = normalize(vN), R = reflect(-V, N); float fr = pow(1. - max(dot(N, V), 0.), 4.), inner = smoothstep(-.55, -.95, cos(vA.y));
    float brushed = (h1(floor(vP.x * 620.)) - .5) * .06; vec3 c = env(normalize(R + brushed), 0.) * mix(vec3(.52,.58,.60), vec3(1.), fr) * (.5 + .5 * shade(vP, N)) + vec3(.012,.02,.022);
    float seg = fract(vA.x / 6.28318 * 24.), gap = smoothstep(.0, .012, min(seg, 1. - seg)); c *= mix(.25, 1., gap);
    c += SKY * inner * (1.0 + 1.8 * pow(fract(vA.x / 6.28318 * 3. - uT * .25), 6.)) * gap;
    float line = smoothstep(.10, .04, abs(cos(vA.y) - .55)) * step(0., sin(vA.y)); c += SKY * line * step(.35, fract(vA.x / 6.28318 * 9. + uT * .06)) * 1.8; o = vec4(c, 1.); }`;
  const VEILV = `#version 300 es
  precision highp float; uniform mat4 uVP; out vec2 vQ; void main(){ vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; vQ = q; gl_Position = uVP * vec4(0., q.y * 1.82, q.x * 1.82, 1.); }`;
  const VEILF = HEAD + `in vec2 vQ; void main(){ float r = length(vQ); if (r > 1.) discard; float a = atan(vQ.y, vQ.x), w = sin(r * 34. - uT * 5.) * .5 + .5, grid = smoothstep(.93, 1., sin(r * 60.)) + smoothstep(.985, 1., sin(a * 36.)) * smoothstep(.1, .4, r);
    float sweep = pow(fract(a / 6.28318 - uT * .16), 5.); o = vec4(SKY * (.010 + .016 * w * r + .040 * grid + .15 * sweep * smoothstep(0., .3, r) + .14 * pow(r, 14.)), 0.); }`;
  const NIGHT = HEAD + `uniform float uTeal; void main(){ vec2 u = gl_FragCoord.xy / uR; vec2 c = (gl_FragCoord.xy - uR * vec2(.62, .44)) / uR.y; vec3 b = mix(vec3(.006,.018,.036), vec3(.007,.022,.044), u.y); b += vec3(.012,.050,.085) * exp(-dot(c, c) * 3.4); b += vec3(.004,.014,.030) * exp(-dot(c - vec2(.6,.1), c - vec2(.6,.1)) * 3.); if (uTeal > .5) b = vec3(b.r * .55, b.b * .92, b.b * .84) * .85; o = vec4(b, 1.); }`;

  /* C. Files made of glass, in daylight, read by a moving light. */
  const GLASSV = `#version 300 es
  precision highp float; uniform mat4 uVP; uniform vec3 uAt; uniform vec2 uYaw; uniform float uGrow; out vec2 vU; out vec3 vP, vN, vTx;
  void main(){ vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1); float c = cos(uYaw.x), s = sin(uYaw.x), ct = cos(uYaw.y), st = sin(uYaw.y); vec3 x = vec3(c, 0., -s), y = vec3(s * st, ct, c * st); vN = cross(x, y); vTx = x;
    vec2 e = (q - .5) * vec2(2.30, 3.04) * uGrow; vP = uAt + x * e.x + y * e.y; vU = q * uGrow - .5 * (uGrow - 1.); gl_Position = uVP * vec4(vP, 1.); }`;
  const GLASSF = HEAD + `in vec2 vU; in vec3 vP, vN, vTx; uniform vec3 uEye; uniform sampler2D uDoc, uHot; uniform float uBlur, uShade, uPhase, uKind;
  float box(vec2 p, vec2 b, float r){ vec2 d = abs(p) - b + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }
  vec3 day(vec3 d){ vec3 c = mix(vec3(.78,.86,.88), vec3(1.0,1.0,.98), smoothstep(-.3, .7, d.y)); float a = d.x * .8 + d.y * .5; c += smoothstep(.10, .0, abs(a - .42)) * 1.3 + smoothstep(.04, .0, abs(a - .62)) * .8; return c; }
  void main(){
    vec2 m = (vU - .5) * vec2(2.30, 3.04); float d = box(m, vec2(1.15, 1.52), .11);
    if (uShade > .5) { float s = smoothstep(.55, -.35, d); o = vec4(vec3(.10,.24,.33) * s * .26, s * .26); return; }
    float aa = fwidth(d); float body = smoothstep(aa, -aa, d); if (body < .003) discard;
    vec3 V = normalize(uEye - vP), N = normalize(vN); if (dot(N, V) < 0.) N = -N; float rim = smoothstep(-.050, .0, d), bevel = smoothstep(-.030, -.004, d);
    vec2 gd = normalize(vec2(dFdx(d), dFdy(d)) + 1e-6); vec3 Nb = normalize(N + (vTx * m.x + vec3(0.,1.,0.) * m.y) * bevel * .55); float f = pow(1. - max(dot(Nb, V), 0.), 3.5);
    float sweep = uPhase * 3.6 - 1.8, line = m.y * -.0 + m.x, read = smoothstep(.02, -.02, line - sweep);
    vec4 doc = textureLod(uDoc, vec2(vU.x, 1. - vU.y), uBlur), hot = textureLod(uHot, vec2(vU.x, 1. - vU.y), uBlur);
    vec3 ink = vec3(.035,.085,.145); vec3 tint = mix(vec3(.66,.85,.92), vec3(.90,.96,.965), .25 + .75 * vU.y); float a = .62 + .30 * f + .16 * rim; vec3 c = tint * a;
    vec3 rf = day(reflect(-V, Nb)); float rk = .055 + .55 * f + .30 * bevel; c = c * (1. - rk) + rf * rk; a = a + rk * (1. - a);
    float txt = doc.a * .86; c = mix(c, ink, txt); a = mix(a, 1., txt);
    float hide = smoothstep(.0, -.55, line - sweep), glow = smoothstep(.2, .8, hot.a) * read; vec3 lit_ = mix(vec3(1.,.44,.28), ink, txt), hc = mix(lit_, vec3(.012,.030,.045) + rf * rk * .25, smoothstep(.0, .55, hide)); c = mix(c, hc, glow * mix(.92, 1., hide)); a = mix(a, 1., glow);
    c = mix(c, ink, 0.); float beam = exp(-abs(line - sweep) * 24.) + .25 * exp(-abs(line - sweep) * 5.); beam *= step(-1.75, sweep) * step(sweep, 1.75); c += vec3(.22,.62,.88) * beam * .95; a = min(1., a + beam * .35);
    c += vec3(.95,1.,1.) * smoothstep(.010, .0, abs(d + .010)) * .55; c = mix(c, vec3(.18,.42,.55), smoothstep(.006, .0, abs(d + .034)) * .28);
    o = vec4(c * body, a * body);
  }`;
  const DAY = HEAD + `void main(){ vec2 u = gl_FragCoord.xy / uR, p = (gl_FragCoord.xy - .5 * uR) / uR.y; vec3 c = mix(vec3(.80,.89,.90), vec3(.945,.935,.865), smoothstep(-.1, 1.1, u.y * .8 + u.x * .25)); vec2 s = p - vec2(.52, .30); c += vec3(.16,.14,.10) * exp(-dot(s, s) * 2.2); c -= vec3(.20,.12,.08) * exp(-dot(p - vec2(.38,-.30), p - vec2(.38,-.30)) * 5.) * .5;
    for (int i = 0; i < 9; i++) { float f = float(i); vec2 q = vec2(h1(f + 1.) * 1.9 - .55, h1(f + 9.) * 1.1 - .5) + .03 * vec2(sin(uT * .2 + f), cos(uT * .17 + f * 2.)); float r = .05 + .09 * h1(f + 4.), d = length(p - q); c += vec3(.9,1.,1.) * smoothstep(r, r - .035, d) * (.030 + .03 * smoothstep(r - .05, r, d)); } o = vec4(c, 1.); }`;

  /* The infinity loop (h): files travel round it for ever. JS in site.js uses the same path formula. */
  const PATH = `
  vec3 path(float u){ return vec3(3.6 * sin(u), 2.9 * sin(u) * cos(u), .80 * cos(u)); }
  void frame(float u, out vec3 T, out vec3 B, out vec3 N){ T = normalize(path(u + .01) - path(u - .01)); B = normalize(vec3(-T.y, T.x, 0.)); N = cross(T, B); float a = .55 * sin(2. * u + .5); vec3 b = B * cos(a) + N * sin(a); N = N * cos(a) - B * sin(a); B = b; }
  const float TAU = 6.2831853; const vec3 TEAL = vec3(.10,.62,.52), MINT = vec3(.45,1.,.86), HOT = vec3(1.,.21,.075);
  float near(float u, float c, float w){ float d = abs(fract((u - c) / TAU + .5) - .5) * TAU; return smoothstep(w, 0., d); }
  `;
  const LOOPU = 'uniform mat4 uVP; uniform vec4 uAsk; uniform float uFlow, uT, uFlip; uniform vec3 uEye;';
  const LOOPV = `#version 300 es
  precision highp float; ${LOOPU} out vec3 vP, vN; out vec2 vA; ${PATH}
  void main(){ int c = gl_VertexID % 6, f = gl_VertexID / 6; float i = float(f % 300), j = float(f / 300); vec2 k = c == 0 ? vec2(0,0) : c == 1 || c == 3 ? vec2(1,0) : c == 2 || c == 5 ? vec2(0,1) : vec2(1,1);
    float u = (i + k.x) / 300. * TAU, b = (j + k.y) / 16. * TAU; vec3 T, B, N; frame(u, T, B, N); vec2 cs = vec2(cos(b), sin(b)), q = sign(cs) * pow(abs(cs), vec2(.34));
    vP = path(u) + B * q.x * .46 + N * q.y * .050; vec2 n = normalize(sign(cs) * pow(abs(cs), vec2(1.66)) * vec2(.12, 1.) + 1e-5); if (abs(q.x) > .985) n = normalize(vec2(sign(q.x), n.y * .3)); vN = normalize(B * n.x + N * n.y); vA = vec2(u, q.x * (q.y >= 0. ? 1. : 1.) + (q.y < 0. ? 10. : 0.));
    if (uFlip > .5) { vP.y = -4.3 - vP.y; vN.y = -vN.y; } gl_Position = uVP * vec4(vP, 1.); }`;
  /* a ribbon of clear glass in a steel frame, with thin light fibres between the lanes */
  const LOOPF = HEAD + GLASS + `uniform vec4 uAsk; uniform float uFlow, uFlip; uniform vec3 uEye; in vec3 vP, vN; in vec2 vA; ${PATH}
  void main(){ float under = step(5., vA.y), s = vA.y - under * 10., u = vA.x; vec3 V = normalize(uEye - vP), N = normalize(vN); if (dot(N, V) < 0.) N = -N; float nv = max(dot(N, V), 0.), fr = .04 + .96 * pow(1. - nv, 5.), rim = smoothstep(.875, .90, abs(s)), sh = uFlip > .5 ? .8 : shade(vP, N), d = max(dot(N, uL), 0.);
    vec3 wob = vec3(sin(u * 17. + s * 2.), cos(u * 13. - s * 3.), sin(u * 23.)) * .012, Nb = normalize(N + wob); vec3 bg = behind(vP, V, Nb, .16, .04), R = reflect(-V, Nb);
    vec3 c = bg * vec3(.55,.86,.80) * .8 + vec3(.012,.040,.037) * (.4 + 1.3 * d * sh) + env(R, 0.) * fr * 1.25 + env(R, 0.) * vec3(.016,.026,.025);
    float lane = (s / .90 * .5 + .5) * 3., lf = abs(fract(lane + .5) - .5), li = floor(lane + .5), px = fwidth(lane), run = fract(u / TAU * 4. - uFlow * (.55 + .5 * h1(li + 2.)) + h1(li * 3.)), pulse = exp(-(1. - run) * 11.) + .5 * exp(-run * 60.); vec3 pc = h1(li * 5. + 1.) > .72 ? HOT : MINT;
    float fibre = smoothstep(.020 + px, .004, lf) * (1. - rim), halo = exp(-lf * 15.) * (1. - rim); c += (TEAL * .16 + pc * pulse * 1.9) * fibre + pc * pulse * halo * .16;
    float br = (h1(floor(s * 900.)) - .5) * .05; vec3 steel = mix(env(normalize(reflect(-V, N) + br), 0.), env(normalize(reflect(-V, N) + N * .7), 0.), .35) * vec3(.56,.64,.63) * (.45 + .55 * sh) + vec3(.012,.020,.019); c = mix(c, steel, rim); c += MINT * smoothstep(.014, .003, abs(abs(s) - .885)) * (.35 + 1.1 * pow(fract(u / TAU * 2. - uFlow * .35), 9.));
    /* the four problems: x breach, y one person's data, z lawsuit, w too much data */
    if (uAsk.x > .001) { float wound = near(u, 1.25, .62), crack = smoothstep(.055, .0, abs(vnoise(vec3(u * 9., s * 2.6, 1.)) - .5)) + .7 * smoothstep(.04, .0, abs(vnoise(vec3(u * 21., s * 6., 4.)) - .5)); c = mix(c, c * .55 + HOT * wound * (.16 + 1.5 * crack * (.75 + .25 * sin(uT * 5.))), uAsk.x * smoothstep(0., .35, wound)); }
    c *= 1. - .55 * uAsk.y; c = mix(c, vec3(dot(c, vec3(.3,.5,.2))) * vec3(.66,.90,1.) + vec3(.02,.05,.07), uAsk.z * .85); c += vec3(.45,.80,1.) * uAsk.z * (rim * .10 + .10 * smoothstep(.45, .85, vnoise(vec3(u * 14., s * 5., 2.))));
    if (under > .5) c *= .55; if (uFlip > .5) c *= .5; o = vec4(c, 1.); }`;
  /* pages travelling on the glass, three lanes */
  const TILEV = `#version 300 es
  precision highp float; ${LOOPU} out vec2 vU; out vec3 vP, vN; out vec4 vK; flat out vec2 vI; ${PATH} ${SHEET}
  float h(float n){ return fract(sin(n * 91.345 + 3.1) * 47453.5453); }
  void main(){ float i = float(gl_InstanceID), a = h(i), b = h(i + .37), d = h(i + .71), e = h(i + .13), lane = mod(i, 3.) - 1.; vec2 q = sheetUV();
    float u = mod(((floor(i / 3.) + .33 * lane + .22 * (a - .5)) / 58. + uFlow * .10) * TAU, TAU); vec3 T, B, N; frame(u, T, B, N);
    float mine = step(e, .075), size = 1. + uAsk.y * (mine * .75 - (1. - mine) * .18), lift = .098 + uAsk.y * mine * (.34 + .05 * sin(uT * 2. + i)); vec3 pos = path(u) + B * (lane * .272 + (b - .5) * .03); size *= step(h(i + 8.), .66 + .3 * uAsk.x * near(u, 1.25, .6));
    float wound = near(u, 1.25, .60), leaks = uAsk.x * step(d, .80) * step(.10, wound), age = fract(d * 9. + uT * .20); vec3 fly = normalize(N * (.6 + a) + B * (b - .5) * 2.4 + T * (e - .5) * 1.8); pos += leaks * fly * age * (.4 + age) * 2.6 + leaks * vec3(0., -.9, 0.) * age * age;
    float fall = clamp(uAsk.w * 1.5 - e * .5, 0., 1.) * step(.30, d); pos.y -= fall * fall * 2.6; size *= (1. - fall) * (1. - leaks * smoothstep(.75, 1., age));
    float turn = (b - .5) * .34; vec3 X = B * cos(turn) + T * sin(turn), Y = T * cos(turn) - B * sin(turn), Z = N; float tip = .015 + .05 * a + uAsk.y * mine * .9; Y = normalize(Y * cos(tip) + Z * sin(tip)); X = X * sign(dot(cross(X, Y), Z));
    if (leaks > .5) { float r = (uT * (.8 + d) + i) * smoothstep(0., .15, age); vec3 Zx = cross(X, Y); X = normalize(X * cos(r) + Zx * sin(r)); Y = normalize(Y * cos(r * .7) + cross(X, Y) * sin(r * .7)); Y = normalize(Y - X * dot(X, Y)); }
    sheet(q, pos + N * lift, X, Y, vec2(.215,.290) * size, .022 + .035 * a + leaks * .12 * sin(uT * 2. + i), (a - .5), vP, vN); vU = q; vI = vec2(floor(h(i + 4.) * 7.99), i); vK = vec4(u, step(.45, h(i + 6.)), mine, max(leaks, 0.));
    vec4 w = vec4(vP, 1.); if (uFlip > .5) w.y = -4.3 - w.y; gl_Position = uVP * w; }`;
  const TILEF = HEAD + PAPER + `uniform vec4 uAsk, uGates; uniform float uFlip; uniform vec3 uEye; in vec2 vU; in vec3 vP, vN; in vec4 vK; flat in vec2 vI;
  void main(){ float u = vK.x, g1 = smoothstep(uGates.x - .03, uGates.x + .03, u), g3 = smoothstep(uGates.z - .03, uGates.z + .03, u) * uGates.w, found = max(mix(1., g1, uGates.w), vK.w); vec3 V = normalize(uEye - vP);
    vec3 c = paper(vU, vI.x, normalize(vN), V, vP, vK.y * found, g3 * (1. - vK.w), mix(vec3(1.), vec3(.93,.97,.955), h1(vI.y)), vec3(1.,.26,.09) * vK.w * .55 + vec3(1.,.80,.60) * uAsk.y * vK.z * .8, .10);
    c = mix(c, c * .12, uAsk.y * (1. - vK.z)); c = mix(c, vec3(dot(c, vec3(.3,.5,.2))) * vec3(.74,.94,1.12), uAsk.z * .85); if (uFlip > .5) c *= .45; o = vec4(c * exp(-max(0., length(uEye - vP) - 10.) * .05), 1.); }`;
  const GATEV = `#version 300 es
  precision highp float; ${LOOPU} uniform vec4 uGates; out vec3 vP, vN; out vec2 vA; flat out int vG; ${PATH}
  void main(){ int c = gl_VertexID % 6, f = gl_VertexID / 6; float i = float(f % 96), j = float(f / 96); vec2 k = c == 0 ? vec2(0,0) : c == 1 || c == 3 ? vec2(1,0) : c == 2 || c == 5 ? vec2(0,1) : vec2(1,1); vG = gl_InstanceID; float u = vG == 0 ? uGates.x : vG == 1 ? uGates.y : uGates.z; vec3 T, B, N; frame(u, T, B, N);
    float a = (i + k.x) / 96. * TAU, b = (j + k.y) / 18. * TAU; vec2 cs = vec2(cos(a), sin(a)), sq = sign(cs) * pow(abs(cs), vec2(.55)), t = vec2(cos(b), sin(b)), tq = sign(t) * pow(abs(t), vec2(.5)); vec3 out_ = normalize(B * cs.x * .8 + N * cs.y); vec3 mid = path(u) + N * .26 + B * sq.x * .74 + N * sq.y * .56;
    vP = mix(path(u), mid + out_ * tq.x * .050 + T * tq.y * .105, uGates.w); vN = normalize(out_ * t.x + T * t.y); vA = vec2(a, b); if (uFlip > .5) { vP.y = -4.3 - vP.y; vN.y = -vN.y; } gl_Position = uVP * vec4(vP, 1.); }`;
  const GATEF = HEAD + LIGHT + `uniform float uFlip; uniform vec3 uEye; in vec3 vP, vN; in vec2 vA; flat in int vG; ${PATH}
  void main(){ vec3 V = normalize(uEye - vP), N = normalize(vN), R = reflect(-V, N); float fr = pow(1. - max(dot(N, V), 0.), 4.), inner = smoothstep(-.45, -.92, cos(vA.y)); vec3 k = vG == 0 ? vec3(.30,.95,.80) : vG == 1 ? vec3(1.,.30,.13) : vec3(.72,.95,1.);
    float br = (h1(floor(vA.y * 90.)) - .5) * .05; vec3 c = mix(env(normalize(R + br), 0.), env(normalize(R + N * .7), 0.), .3) * mix(vec3(.34,.40,.39), vec3(1.), fr) * (.5 + .5 * shade(vP, N)) + vec3(.010,.018,.017); float seg = fract(vA.x / TAU * 12.); c *= mix(.3, 1., smoothstep(.0, .012, min(seg, 1. - seg)));
    c += k * inner * (.55 + .8 * pow(fract(vA.x / TAU * 2. - uT * .22), 5.)); if (uFlip > .5) c *= .5; o = vec4(c, 1.); }`;
  const ROOM = HEAD + `uniform float uFloor; void main(){ vec2 u = gl_FragCoord.xy / uR, p = (gl_FragCoord.xy - .5 * uR) / uR.y; vec3 c = mix(vec3(.0015,.007,.008), vec3(.003,.014,.015), u.y); c += vec3(.004,.050,.044) * exp(-dot(p - vec2(.28,.10), p - vec2(.28,.10)) * 2.4); c += vec3(.040,.010,.005) * exp(-dot(p - vec2(-.75,-.30), p - vec2(-.75,-.30)) * 3.2); o = vec4(c, 1.); }`;
  const GROUNDV = `#version 300 es
  precision highp float; uniform mat4 uVP; out vec3 vP; void main(){ vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; vP = vec3(q.x * 26., -2.15, q.y * 26.); gl_Position = uVP * vec4(vP, 1.); }`;
  const GROUNDF = HEAD + `uniform vec3 uEye; uniform float uFloor; in vec3 vP; void main(){ vec3 V = normalize(uEye - vP); float fr = pow(1. - max(V.y, 0.), 3.), d = length(vP.xz), a = mix(.86, .42, fr); vec3 c = vec3(.002,.010,.011) + vec3(.010,.090,.080) * exp(-d * d * .075) * .55; vec2 g = abs(fract(vP.xz * .5) - .5); c += vec3(.05,.20,.18) * smoothstep(.012 + fwidth(vP.x), .0, .5 - max(g.x, g.y)) * .10 * exp(-d * .25); a *= 1. - smoothstep(6., 17., d); o = vec4(c * a * uFloor, a * uFloor); }`;
  const DUSTV = `#version 300 es
  precision highp float; uniform mat4 uVP; uniform float uT; uniform vec2 uR; out vec2 vQ; out float vB; float h(float n){ return fract(sin(n * 78.233 + 1.7) * 43758.5453); }
  void main(){ float i = float(gl_InstanceID); vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; vec3 p = (vec3(h(i), h(i + .3), h(i + .6)) - .5) * vec3(13., 6., 9.); p += .25 * vec3(sin(uT * .3 + i), cos(uT * .23 + i * 2.), sin(uT * .2 + i * 3.)); vec4 c = uVP * vec4(p, 1.); float big = (.006 + .016 * h(i + .9)); c.xy += q * big * vec2(uR.y / uR.x, 1.) * min(c.w, 9.) ; vQ = q; vB = (.25 + .75 * h(i + 2.)) * smoothstep(.4, 2., c.w); gl_Position = c; }`;
  const DUSTF = HEAD + `in vec2 vQ; in float vB; void main(){ float r = length(vQ); if (r > 1.) discard; o = vec4(vec3(.20,.75,.64) * (1. - r * r) * vB * .10, 0.); }`;

  /* light bloom, tone and grain shared by all scenes */
  const DOWN = `#version 300 es
  precision highp float; uniform sampler2D uS; uniform vec2 uP; uniform float uCut; out vec4 o; void main(){ vec2 u = gl_FragCoord.xy * uP; vec3 c = vec3(0.); for (int x = -1; x <= 1; x += 2) for (int y = -1; y <= 1; y += 2) c += min(texture(uS, u + vec2(x, y) * uP * .25).rgb, vec3(12.)); c *= .25; float l = max(c.r, max(c.g, c.b)); o = vec4(c * smoothstep(uCut, uCut + .7, l), 1.); }`;
  const BLUR = `#version 300 es
  precision highp float; uniform sampler2D uS; uniform vec2 uP, uD; out vec4 o; void main(){ vec2 u = gl_FragCoord.xy * uP; vec3 c = texture(uS, u).rgb * .227; float w[4] = float[](.1946, .1216, .054, .0162); for (int i = 0; i < 4; i++) { vec2 d = uD * uP * (float(i) + 1.) * 1.35; c += (texture(uS, u + d).rgb + texture(uS, u - d).rgb) * w[i]; } o = vec4(c, 1.); }`;
  const POST = HEAD + `uniform sampler2D uS, uB1, uB2; uniform float uDay, uTint; uniform vec4 uFlash; vec3 aces(vec3 x){ return clamp(x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14), 0., 1.); }
  void main(){ vec2 u = gl_FragCoord.xy / uR, q = u - .5; vec2 e = 1. / uR; vec3 c = texture(uS, u).rgb, soft = (texture(uS, u + vec2(e.x, 0.)).rgb + texture(uS, u - vec2(e.x, 0.)).rgb + texture(uS, u + vec2(0., e.y)).rgb + texture(uS, u - vec2(0., e.y)).rgb) * .25, b = texture(uB1, u).rgb * .46 + texture(uB2, u).rgb * .48; c = max(c + clamp(c - soft, -.35, .35) * .55, 0.);
    if (uDay > .5) { c += b * .10; c = pow(clamp(c, 0., 1.), vec3(.96)); } else { c += b; c = pow(aces(c * 1.12), vec3(1. / 2.2)); c *= 1. - dot(q, q) * .62; }
    if (uTint > .5) { float blue = max(c.b - c.r, 0.); c += uDay > .5 ? vec3(0., .02, -.10) * blue : vec3(-.05, .10, -.40) * blue; } if (any(isnan(c)) || any(isinf(c))) c = vec3(.1,.2,.28); c = mix(c, uFlash.rgb, clamp(uFlash.a * (1.15 - dot(q, q) * .9 * (1. - uFlash.a)), 0., 1.)); c += (h2(gl_FragCoord.xy + fract(uT) * 91.) - .5) * (uDay > .5 ? .006 : .010); o = vec4(c, 1.); }`;


  root.FourIG = root.FourIG || {};
  root.FourIG.makePacer = steady => {
    /* a fast story keeps one size: changing it while scrolling would look blurry */
    if (steady) { let size = 1.4e6, late = 0; return (gap, dt, moving, w, h) => { late = gap > 30 && gap < 300 ? late + 1 : Math.max(0, late - .3); if (late > 24 && size > 1.15e6) { size *= .84; late = 0; } const k = Math.min(devicePixelRatio || 1, 2, Math.sqrt(size / (w * h))); return [Math.round(w * k), Math.round(h * k)]; }; }
    let run = 1.6e6, rest = 2.6e6, slow = 0, lazy = 0, calm = 0;
    return (gap, dt, moving, w, h) => {
      calm = moving ? 0 : calm + dt; const resting = calm > .35, late = gap > 25 && gap < 300;
      if (resting) { lazy = late ? lazy + 1 : Math.max(0, lazy - .15); if (lazy > 20 && rest > 1.1e6) { rest *= .84; lazy = 0; } } else { slow = late ? slow + 1 : Math.max(0, slow - .2); if (slow > 7 && run > 6e5) { run *= .82; slow = 0; } }
      const k = Math.min(devicePixelRatio || 1, 2, Math.sqrt((resting ? Math.max(rest, run) : run) / (w * h))); return [Math.max(2, Math.round(w * k)), Math.max(2, Math.round(h * k))];
    };
  };
  root.FourIG.makeScenes = function (cv) {
  const gl = cv.getContext('webgl2', { antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: true });
  if (!gl || !gl.getExtension('EXT_color_buffer_float')) return null;
  const build = (v, f) => { const p = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u }; };
  gl.getExtension('OES_texture_float_linear');
  const P = {}, need = { hall: [FULL, HALL], card: [CARDV, CARDF], ring: [RINGV, RINGF], veil: [VEILV, VEILF], night: [FULL, NIGHT], glass: [GLASSV, GLASSF], day: [FULL, DAY], down: [FULL, DOWN], blur: [FULL, BLUR], post: [FULL, POST],
    room: [FULL, ROOM], loop: [LOOPV, LOOPF], tile: [TILEV, TILEF], tilez: [TILEV, EMPTY], loopz: [LOOPV, EMPTY], cardz: [CARDV, EMPTY], gate: [GATEV, GATEF], ground: [GROUNDV, GROUNDF], dust: [DUSTV, DUSTF] };
  const prog = n => P[n] || (P[n] = build(...need[n]));
  const blank = gl.createVertexArray(); gl.bindVertexArray(blank);

  let T = null;
  const target = (w, h, z) => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, w, h); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h, z }; };
  function targets(w, h, most) {
    if (T && T.w === w && T.h === h && T.most === most) return; if (T) T.all.forEach(x => { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); });
    if (T) { gl.deleteRenderbuffer(T.mc); gl.deleteRenderbuffer(T.mz); gl.deleteFramebuffer(T.mf); }
    const q = d => [Math.max(1, w / d | 0), Math.max(1, h / d | 0)], a = target(w, h), b = [4, 4, 16, 16].map(d => target(...q(d)));
    /* smooth edges: draw to a multisampled buffer first */
    const n = Math.min(most, gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES)[0] || 0), mf = gl.createFramebuffer(), mc = gl.createRenderbuffer(), mz = gl.createRenderbuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, mf); gl.bindRenderbuffer(gl.RENDERBUFFER, mc); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.RGBA16F, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, mc);
    gl.bindRenderbuffer(gl.RENDERBUFFER, mz); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, mz);
    T = { w, h, most, a, b, all: [a, ...b], mf, mc, mz };
  }
  const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = a => { const l = Math.hypot(...a); return a.map(v => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  function view(eye, at, fov, asp, sx, sy, up, far) { const z = unit(sub(eye, at)), x = unit(cross(up || [0, 1, 0], z)), y = cross(z, x), t = 1 / Math.tan(fov / 2), V = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1], n = .04, f = far || 60, Pm = [t / asp, 0, 0, 0, 0, t, 0, 0, -sx, -sy, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0], o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += Pm[k * 4 + r] * V[c * 4 + k]; return o; }

  /* the documents printed on the glass */
  let docs = null;
  function makeDocs() {
    if (docs) return; const F = 'Manrope, "Segoe UI", sans-serif', tex = c => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
    const text = [['Employee record', 'Harbour & Pine Ltd', ['Name', '*Maria Lindqvist'], ['National ID', '*000-48-2917'], ['Role', 'Payroll analyst'], ['Bank account', '*DEMO 0042 7781 90'], ['Start date', '4 March 2019'], ['Personal email', '*maria@freemail.example']],
      ['Refund request', 'Customer care', ['From', '*Mina Sato'], ['Order', 'Two charges in May'], ['Pay into', '*DEMO 7714 0026 58'], ['Status', 'Waiting for finance'], ['Phone', '*555 0142'], ['Email', '*mina@freemail.example']],
      ['Service contract', 'Legal department', ['Client', 'Northgate IT'], ['Signed by', '*Daniel Brandt'], ['Term', '36 months'], ['Notice', '90 days'], ['Direct line', '*555 0177'], ['Renewal', '1 February 2027']]];
    docs = text.map(([title, from, ...rows]) => { const a = document.createElement('canvas'), b = document.createElement('canvas'); a.width = b.width = 1024; a.height = b.height = 1354; const c = a.getContext('2d'), k = b.getContext('2d'); c.fillStyle = k.fillStyle = '#000';
      c.font = `600 62px ${F}`; c.fillText(title, 92, 168); c.font = `500 32px ${F}`; c.fillText(from, 94, 222); c.fillRect(94, 268, 836, 3);
      rows.forEach(([l, v], i) => { const y = 352 + i * 118; c.font = `500 28px ${F}`; c.fillText(l, 94, y); const hot = v[0] === '*', s = hot ? v.slice(1) : v; c.font = `600 44px ${F}`; c.fillText(s, 94, y + 52); if (hot) { k.beginPath(); k.roundRect(82, y + 8, c.measureText(s).width + 26, 62, 8); k.fill(); } });
      c.font = `400 25px Georgia, "Times New Roman", serif`; ['This record is kept for seven years after the agreement has ended,', 'unless a law or an open legal matter asks us to keep it for longer.', 'Only the people who need it to do their work may see it. You can', 'ask for a copy at any time by writing to the team named above.', 'It replaces every earlier version sent to you by post.'].forEach((s, i) => c.fillText(s, 94, 1100 + i * 40)); return [tex(a), tex(b)]; });
  }


  const matter = root.FourIG.matter.make(gl), toScene = () => { gl.bindFramebuffer(gl.FRAMEBUFFER, T.mf); gl.viewport(0, 0, T.w, T.h); };
  /* copy what is drawn so far, so glass can bend it */
  const grab = (pts, VP) => { let r = [0, 0, T.w, T.h]; if (pts) { let a = 1, b = 1, c = -1, d = -1; for (const p of pts) { const w = VP[3] * p[0] + VP[7] * p[1] + VP[11] * p[2] + VP[15]; if (w < .05) { a = b = -1; c = d = 1; break; } const x = (VP[0] * p[0] + VP[4] * p[1] + VP[8] * p[2] + VP[12]) / w, y = (VP[1] * p[0] + VP[5] * p[1] + VP[9] * p[2] + VP[13]) / w; a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } const px = (v, n) => Math.max(0, Math.min(n, Math.round((v * .5 + .5) * n))); r = [px(a - .05, T.w), px(b - .07, T.h), px(c + .05, T.w), px(d + .07, T.h)]; if (r[2] <= r[0] || r[3] <= r[1]) return; }
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, T.mf); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, T.a.f); gl.blitFramebuffer(...r, ...r, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.bindFramebuffer(gl.FRAMEBUFFER, T.mf); };
  const boxOf = (x, y, z) => [-1, 1].flatMap(a => [-1, 1].flatMap(b => [-1, 1].map(c => [a * x, b * y, c * z])));
  const LIGHTS = { h: { C: [1.02, 1, .95], amb: [.09, .24, .23], low: [.03, .07, .07] }, b: { C: [1.0, .98, .94], amb: [.13, .22, .26], low: [.04, .07, .09] } };
  let S = null;
  const base = n => { const { p, u } = prog(n); gl.useProgram(p); if (u.uR) gl.uniform2f(u.uR, T.w, T.h); if (u.uT) gl.uniform1f(u.uT, S.t); if (u.uMouse) gl.uniform2f(u.uMouse, ...S.mouse); if (u.uSky) gl.uniform3f(u.uSky, ...(S.mode === 'b' && S.tint ? [.20, .68, .57] : [.32, .63, .76])); matter.dress(u, T.a.t); return u; };
  const bind = (loc, t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(loc, i); };
  const DRAW = {
    h(asp) {
      Object.assign(matter.light, LIGHTS.h); matter.cast([0, -.1, 0], 4.7, 1.5, m => { for (const [n, k] of [['tilez', 0], ['loopz', 1]]) { const u = base(n); gl.uniformMatrix4fv(u.uVP, false, m); if (u.uAsk) gl.uniform4fv(u.uAsk, S.ask); if (u.uFlow) gl.uniform1f(u.uFlow, S.flow); if (u.uFlip) gl.uniform1f(u.uFlip, 0); k ? gl.drawArrays(gl.TRIANGLES, 0, 300 * 16 * 6) : gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, ROWS, 174); } }); toScene(); gl.disable(gl.DEPTH_TEST);
      const u0 = base('room'); if (u0.uFloor) gl.uniform1f(u0.uFloor, S.floor); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST);
      const VP = S.vp = view(S.eye, S.at, S.fov || .74, asp, S.sx, S.sy, S.up), put = (n, flip) => { const u = base(n); gl.uniformMatrix4fv(u.uVP, false, VP); if (u.uEye) flip && n === 'tile' ? gl.uniform3f(u.uEye, S.eye[0], -4.3 - S.eye[1], S.eye[2]) : gl.uniform3fv(u.uEye, S.eye); if (u.uAsk) gl.uniform4fv(u.uAsk, S.ask); if (u.uFlow) gl.uniform1f(u.uFlow, S.flow); if (u.uFlip) gl.uniform1f(u.uFlip, flip); if (u.uGates) gl.uniform4fv(u.uGates, S.gates); if (u.uFloor) gl.uniform1f(u.uFloor, S.floor); return u; };
      const all = flip => { put('tile', flip); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, ROWS, 174); put('loop', flip); gl.drawArrays(gl.TRIANGLES, 0, 300 * 16 * 6); if (S.gates[3] > .01) { put('gate', flip); gl.drawArraysInstanced(gl.TRIANGLES, 0, 96 * 18 * 6, 3); } };
      if (S.floor > .01) { grab(boxOf(4.2, 2, 1.4).map(p => [p[0], -4.3 - p[1], p[2]]), VP); all(1); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST); put('ground', 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.clear(gl.DEPTH_BUFFER_BIT); } grab(boxOf(4.2, 2, 1.4), VP);
      all(0); put('dust', 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 160); gl.depthMask(true); gl.disable(gl.BLEND);
    },
    a() { const u = base('hall'); for (const [k, v] of [['uGo', S.go], ['uShift', S.sx], ['uLift', S.sy], ['uGate', S.gate], ['uRisk', S.risk], ['uHint', S.hint], ['uZoom', S.zoom]]) gl.uniform1f(u[k], v); gl.drawArrays(gl.TRIANGLES, 0, 3); },
    b(asp) {
      const N_ = 1140; Object.assign(matter.light, LIGHTS.b); matter.cast([.4, 0, 0], 6.4, 2.1, m => { const u = base('cardz'); gl.uniformMatrix4fv(u.uVP, false, m); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, ROWS, N_); }); toScene(); gl.disable(gl.DEPTH_TEST);
      const un = base('night'); gl.uniform1f(un.uTeal, S.tint ? 1 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST);
      const VP = S.vp = view(S.eye, S.at, .74, asp, S.sx, S.sy);
      let u = base('card'); gl.uniformMatrix4fv(u.uVP, false, VP); gl.uniform3fv(u.uEye, S.eye); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, ROWS, N_);
      u = base('ring'); gl.uniformMatrix4fv(u.uVP, false, VP); gl.uniform3fv(u.uEye, S.eye); gl.drawArrays(gl.TRIANGLES, 0, 220 * 28 * 6);
      u = base('veil'); gl.uniformMatrix4fv(u.uVP, false, VP); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.depthMask(true); gl.disable(gl.BLEND);
    },
    c(asp) {
      makeDocs(); base('day'); gl.drawArrays(gl.TRIANGLES, 0, 3);
      const t = S.t, u = base('glass'), VP = S.vp = view(S.eye, S.at, .70, asp, S.sx, S.sy), N = 6; gl.uniformMatrix4fv(u.uVP, false, VP); gl.uniform3fv(u.uEye, S.eye);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      for (let k = N - 1; k >= 0; k--) {
        const at = [k * 1.52 - .62 + .05 * Math.sin(t * .5 - k), .05 * Math.sin(t * .62 - k * 1.7) + k * .06, -k * 1.55], d = docs[k % 3];
        gl.uniform2f(u.uYaw, .34 - .02 * k + .025 * Math.sin(t * .4 - k * 2), .03 * Math.sin(t * .33 - k)); bind(u.uDoc, d[0], 0); bind(u.uHot, d[1], 1); gl.uniform1f(u.uBlur, Math.min(5, k * .95));
        gl.uniform1f(u.uPhase, Math.max(0, Math.min(1.35, S.read * 2.1 - k * .16))); gl.uniform1f(u.uGrow, 1.8); gl.uniform1f(u.uShade, 1); gl.uniform3f(u.uAt, at[0] + .16, at[1] - .16, at[2] - .25); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.uniform1f(u.uGrow, 1.04); gl.uniform1f(u.uShade, 0); gl.uniform3f(u.uAt, ...at); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      gl.disable(gl.BLEND);
    }
  };
  const more = root.FourIG.worlds ? root.FourIG.worlds({ gl, need, base, bind, HEAD, view, blank, state: () => S, matter, toScene, grab }) : null; if (more) DRAW.w = more.draw;
  function paint(state, W, H) {
    S = state; S.H = H; const day = S.mode === 'c' || (S.mode === 'w' && !!more.themes[more.info[S.world].theme].day);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } targets(W, H, S.smooth || 4);
    const flat = S.mode === 'a'; gl.bindFramebuffer(gl.FRAMEBUFFER, flat ? T.a.f : T.mf); gl.viewport(0, 0, W, H); gl.clear(gl.COLOR_BUFFER_BIT | (flat ? 0 : gl.DEPTH_BUFFER_BIT)); gl.disable(gl.DEPTH_TEST); DRAW[S.mode](W / H); gl.disable(gl.DEPTH_TEST);
    if (!flat) { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, T.mf); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, T.a.f); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST); }
    const pass = (n, src, dst, set) => { gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f); gl.viewport(0, 0, dst.w, dst.h); const { p, u } = prog(n); gl.useProgram(p); bind(u.uS, src.t, 0); gl.uniform2f(u.uP, 1 / dst.w, 1 / dst.h); set(u); gl.drawArrays(gl.TRIANGLES, 0, 3); }, [b0, b1, b2, b3] = T.b;
    pass('down', T.a, b0, u => gl.uniform1f(u.uCut, day ? 1 : S.mode === 'a' ? .7 : .92)); pass('blur', b0, b1, u => gl.uniform2f(u.uD, 1, 0)); pass('blur', b1, b0, u => gl.uniform2f(u.uD, 0, 1));
    pass('down', b0, b2, u => gl.uniform1f(u.uCut, -1)); pass('blur', b2, b3, u => gl.uniform2f(u.uD, 1, 0)); pass('blur', b3, b2, u => gl.uniform2f(u.uD, 0, 1));
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); const u = base('post'); bind(u.uS, T.a.t, 0); bind(u.uB1, b0.t, 1); bind(u.uB2, b2.t, 2); gl.uniform1f(u.uDay, day ? 1 : 0); gl.uniform4f(u.uFlash, ...S.flash); gl.uniform1f(u.uTint, S.tint && (S.mode === 'a' || S.mode === 'c') ? 1 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  /* prepare everything early so no scene stutters when it first appears */
  const warm = list => { matter.print(); for (const n of list || ['hall', 'card', 'cardz', 'ring', 'veil', 'night', 'glass', 'day', 'down', 'blur', 'post']) prog(n); if (!list) makeDocs(); };
  return { paint, warm, canvas: cv, worlds: more };
  };
})(window);
}
