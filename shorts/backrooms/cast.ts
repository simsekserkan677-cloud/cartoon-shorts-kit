// THE SMARTEST MAN IN THE WORLD: the hero of the whole series, the same in every episode (series rule of the user). And the shadow of episode 1.
import { cloth, curve, dark, dot, light, oval, rng, shape, stroke, type Ctx, type P } from "./lib/pen"; import type { Who } from "./lib/puppet";
const NAVY = "#26396F", BLOND = "#EDC04E", TIE = "#F6C928";
/** a mass of hair with long waves that follow each other; lines = the partings between the waves */
const mop = (c: Ctx, p: P[], lines: P[][], shade = 0) => {
  c.save(); c.beginPath(); curve(c, p, true); c.clip(); const g = c.createLinearGradient(-30, -90, 30, 20); g.addColorStop(0, "#FFE48A"); g.addColorStop(0.45, BLOND); g.addColorStop(1, "#D9A238"); c.fillStyle = g; c.fillRect(-90, -110, 180, 150);
  lines.forEach((l, i) => { for (const [d, w, k, a] of [[-7, 2.6, "#FFF6C4", 0.75], [-3.5, 1.6, "#C98F2C", 0.6], [4, 1.8, "#FFF1AE", 0.6], [8, 1.5, "#C98F2C", 0.55], [11.5, 2, "#FFF6C4", 0.45]] as const) { c.globalAlpha = a; stroke(c, l.map(([x, y], n): P => [x + d * (0.45 + 0.75 * Math.sin((n + 0.6) / l.length * 3.1)), y + Math.sin(i * 2 + n) * 1.5]), w, k); } }); c.globalAlpha = 1;
  if (shade) { c.fillStyle = `rgba(90,50,10,${shade})`; c.fillRect(-90, -110, 180, 150); }
  for (const l of lines) stroke(c, l, 2.4, "#8A5A18"); c.restore(); shape(c, p, null, 4.2);
};
export const GENIUS: Who = {
  name: "GENIUS", body: { rx: 51, ry: 50, W: 25, B: 27, H: 88, leg: 74, arm: 74, cloth: NAVY, shoe: "#8A512B" },
  face: { eye: { s: 1.12, sep: 0.36, y: 7, tall: 1.12 }, brow: { th: 5, w: 1.12, col: "#A8742A", y: -16, round: 2, top: -13 }, mouthW: 0.95, mouthY: 5 },
  wear: (g) => {
    const cl = cloth(g.c, NAVY, "twill"); g.fill(cl);
    g.poly([[-0.95, 0, 1], [0.95, 0, 1], [0.4, 0.5], [0, 0.76, 1], [-0.4, 0.5]], "#FFFFFF", 2.4);
    g.poly([[-0.15, 0.12, 1], [0.15, 0.12, 1], [0.09, 0.22, 1], [0.17, 0.55], [0, 0.68, 1], [-0.17, 0.55], [-0.09, 0.22, 1]], TIE, 2.2); g.line([[-0.1, 0.22], [0.1, 0.22]], 1.8); g.line([[-0.13, 0.42], [0.1, 0.34]], 1.6, "#C99614"); g.line([[-0.16, 0.55], [0.14, 0.45]], 1.6, "#C99614");
    for (const k of [-1, 1]) g.poly([[k * 0.1, 0.1, 1], [k * 0.62, 0.05, 1], [k * 0.46, 0.3, 1]], "#FFFFFF", 2);
    for (const k of [-1, 1]) g.poly([[k * 0.84, 0, 1], [k * 1, 0.2, 1], [k * 0.84, 0.32, 1], [k * 0.94, 0.39, 1], [k * 0.02, 0.8, 1], [k * 0.02, 0.73, 1], [k * 0.34, 0.5]], cloth(g.c, light(NAVY, 0.1), "twill"), 2.4);
    g.line([[0.02, 0.74], [0.03, 0.88], [0.1, 1]], 2.2); g.button(0.14, 0.8, 2.5, "#C9A54A"); g.button(0.15, 0.91, 2.5, "#C9A54A");
    for (const k of [-1, 1]) g.poly([[k * 0.42, 0.81, 1], [k * 0.86, 0.79, 1], [k * 0.86, 0.85, 1], [k * 0.42, 0.87, 1]], dark(NAVY, 0.12), 1.8);
    g.fold([[-0.8, 0.5], [-0.5, 0.6]], 0.25, 4); g.fold([[0.8, 0.52], [0.5, 0.62]], 0.25, 4);
  },
  back: (h) => { const s = h.t * 5; mop(h.c, [[-49 - s, -30], [-55 - s, -16], [-52 - s, -4], [-56 - s, 7], [-50 - s, 15], [-40, 18], [0, 10], [40, 18], [50 - s, 15], [56 - s, 6], [52 - s, -5], [55 - s, -16], [49 - s, -30], [0, -45]], [], 0.22); },
  front: (h) => { const s = h.t * 9; // short and lying on the head: never more than 14 units above the skull
    mop(h.c, [[-50, 1, 1], [-55, -9], [-52, -18], [-58, -26], [-51, -36], [-51, -45], [-40, -49], [-33, -58], [-20, -57], [-9, -63], [3, -59], [15, -64], [26, -57], [38, -55], [43, -46], [53, -41], [52, -31], [58, -23], [53, -13], [55, -6], [50, 1, 1],
      [47, -13], [42 + s, -24, 1], [34 + s, -21], [25 + s, -26], [22 + s, -34, 1], [17 + s, -27], [5 + s, -22], [-7 + s, -25, 1], [-3 + s, -29], [-3 + s, -36, 1], [-12 + s, -28], [-24 + s, -21], [-38 + s, -23, 1], [-46, -12]],
      [[[-3 + s, -36], [3 + s, -43], [0 + s, -50], [8, -59]], [[22 + s, -34], [27 + s, -41], [24 + s, -48], [31, -56]], [[-38 + s, -23], [-35 + s, -32], [-42, -40], [-36, -53]], [[42 + s, -24], [41 + s, -33], [47, -39]], [[-21 + s, -23], [-16 + s, -34], [-23 + s, -44], [-15, -58]]]);
  },
};

/** THE SHADOW: almost as high as the ceiling. A cracked porcelain mask on a much too long, crooked neck; body, arms and legs are black cables wound round each other. Origin between the feet. f = frame (it trembles, the cables creep), hands in units; bow > 0: the neck leans to the right. */
export type Shadow = { f: number; bow?: number; tilt?: number; R: [number, number]; L: [number, number]; fR?: [number, number]; fL?: [number, number]; glow?: number; look?: [number, number]; shake?: number };
type Way = (t: number) => [x: number, y: number, half: number];
const quad = (a: P, e: P, b: P, w: (t: number) => number): Way => (t) => { const m = 1 - t; return [m * m * a[0] + 2 * m * t * e[0] + t * t * b[0], m * m * a[1] + 2 * m * t * e[1] + t * t * b[1], w(t)]; };
/** n cables wound round a way; the half turns behind are drawn first, the ones in front lie over them */
const rope = (c: Ctx, way: Way, n: number, turns: number, w: number, ph: number) => {
  const N = 90, at = (t: number, k: number): { p: P; z: number } => { const [x, y, h] = way(t), [x1, y1] = way(Math.min(1, t + 0.01)), [x0, y0] = way(Math.max(0, t - 0.01)), d = Math.hypot(x1 - x0, y1 - y0) || 1, a = ph + k / n * Math.PI * 2 + t * turns * Math.PI * 2 + 0.5 * Math.sin(t * 9 + k * 2), q = h * Math.sin(a) * (0.82 + 0.18 * Math.sin(k * 5)); return { p: [x - (y1 - y0) / d * q, y + (x1 - x0) / d * q], z: Math.cos(a) }; };
  const runs: { z: number; p: P[] }[] = []; for (let k = 0; k < n; k++) { let r: P[] = [], s = 0; for (let i = 0; i <= N; i++) { const q = at(i / N, k), g = q.z >= 0 ? 1 : -1; if (s && g !== s) { r.push(q.p); runs.push({ z: s, p: r }); r = []; } s = g; r.push(q.p); } runs.push({ z: s, p: r }); }
  for (const z of [-1, 1]) for (const r of runs) { if (r.z !== z || r.p.length < 2) continue; const line = (wd: number, col: string, dx = 0, dy = 0) => { c.beginPath(); r.p.forEach((v, i) => i ? c.lineTo(v[0] + dx, v[1] + dy) : c.moveTo(v[0] + dx, v[1] + dy)); c.lineCap = c.lineJoin = "round"; c.lineWidth = wd; c.strokeStyle = col; c.stroke(); }; line(w + 1.6, "#000000"); line(w, z > 0 ? "#17151B" : "#0A090C"); if (z > 0) line(w * 0.2, "rgba(172,170,188,.55)", -w * 0.2, -w * 0.12); }
};
/** the old porcelain mask, 56 wide, 72 high, its own middle at 0,0 */
const mask = (c: Ctx, p: Shadow, j: (a: number) => number) => {
  const O: P[] = [[0, -36], [17, -33], [27, -19], [28, -2], [24, 15], [14, 30], [0, 36], [-14, 30], [-24, 15], [-28, -2], [-27, -19], [-17, -33]];
  const g = c.createRadialGradient(-8, -12, 4, 0, 0, 40); g.addColorStop(0, "#F3EDE0"); g.addColorStop(0.6, "#DDD4C2"); g.addColorStop(1, "#9E9584"); shape(c, O, g, 3.4, "#0B090D");
  c.save(); c.beginPath(); curve(c, O, true); c.clip();
  const r = rng(41); for (let i = 0; i < 34; i++) { const x = (r() - 0.5) * 54, y = (r() - 0.5) * 70, a = r() * 7; stroke(c, [[x, y], [x + Math.cos(a) * 5, y + Math.sin(a) * 5], [x + Math.cos(a + 0.7) * 10, y + Math.sin(a + 0.7) * 10]], 0.35, "rgba(70,62,54,.5)"); }
  for (const [x, y, q, a] of [[20, 20, 22, 0.3], [-22, -26, 18, 0.26], [0, 38, 18, 0.3]]) { const z = c.createRadialGradient(x, y, 0, x, y, q); z.addColorStop(0, `rgba(72,68,60,${a})`); z.addColorStop(1, "rgba(72,68,60,0)"); c.fillStyle = z; c.fillRect(-40, -45, 80, 90); }
  // a chip is gone at the edge, and the long cracks
  shape(c, [[14, -40, 1], [30, -36, 1], [30, -20, 1], [22, -22, 1], [20, -27, 1], [15, -28, 1]], "#08070A", 0.9, "#6F675A");
  const K = "#2A2420"; for (const [l, w] of [[[[16, -28], [13, -23], [15, -18], [12, -13]], 1.3], [[[13, -23], [6, -24], [3, -29], [-3, -30]], 0.9], [[[-12, -36], [-9, -29], [-13, -24], [-10, -18], [-12, -14]], 1.4], [[[-9, -29], [-3, -25], [-2, -19]], 0.8], [[[-28, 0], [-22, 2], [-20, 7]], 1], [[[-13, -24], [-20, -22], [-23, -17]], 0.8], [[[12, 1], [14, 4], [13, 7]], 1.1], [[[4, 36], [2, 31], [5, 27], [3, 24]], 1.1]] as [P[], number][]) stroke(c, l.map(([x, y]): P => [x, y, 1]), w, K);
  c.restore();
  // sockets: black holes; far inside a tiny white light
  const G = p.glow ?? 1, [lx, ly] = p.look ?? [0, 0]; for (const k of [-1, 1]) { const x = k * 11.5, y = -6; shape(c, [[x - k * 7.5, y - 4], [x, y - 9.4], [x + k * 8.4, y - 5], [x + k * 9, y + 4], [x + k * 1, y + 8.4], [x - k * 7, y + 5]], "#020203", 1.2, "#3B342D"); const X = x + lx * 3 + j(0.25), Y = y + ly * 2.4 + j(0.25), z = c.createRadialGradient(X, Y, 0, X, Y, 7); z.addColorStop(0, `rgba(236,244,255,${0.7 * G})`); z.addColorStop(0.35, `rgba(214,228,255,${0.2 * G})`); z.addColorStop(1, "rgba(200,220,255,0)"); c.fillStyle = z; c.fillRect(X - 7, Y - 7, 14, 14); c.globalAlpha = G; dot(c, X, Y, 1.55, "#FFFFFF"); c.globalAlpha = 1; }
  // the grin: from edge to edge, a row of long old teeth
  const up = (x: number) => 7 + 7.5 * (1 - (x / 24) ** 2), lo = (x: number) => 6.4 + 19 * (1 - (x / 24) ** 2) ** 0.8, xs = Array.from({ length: 25 }, (_, i) => -24 + i * 2), M: P[] = [...xs.map((x): P => [x, up(x)]), ...xs.slice(1, -1).reverse().map((x): P => [x, lo(x)])]; M[0][2] = 1; M[24][2] = 1;
  shape(c, M, "#070507", 0); c.save(); c.beginPath(); curve(c, M, true); c.clip(); const t = rng(8);
  for (let i = -7; i <= 7; i++) { const x = i * 3.05, a = up(x), b = lo(x), m = a + (b - a) * (0.5 + (t() - 0.5) * 0.1), v = t(), col = v > 0.6 ? "#EDE4CC" : v > 0.25 ? "#DFD3B4" : "#CBBD9B"; for (const [y0, y1] of [[a - 2, m - 0.35], [m + 0.45, b + 2]]) { c.beginPath(); c.roundRect(x - 1.3, y0, 2.6, y1 - y0, 0.9); c.fillStyle = col; c.fill(); } }
  c.restore(); shape(c, M, null, 1.7, "#1A1416"); for (const k of [-1, 1]) stroke(c, [[k * 24, 7], [k * 26, 3.4]], 1.3, "#2A2420");
};
export const drawShadow = (c: Ctx, p: Shadow) => {
  const q = Math.floor(p.f / 2), r = rng(q * 31 + 7), K = p.shake ?? 1, j = (a: number) => (r() - 0.5) * 2 * a * K, bow = p.bow ?? 0, S = bow < 0 ? -1 : 1, ph = p.f * 0.035;
  c.save(); c.scale(1.045, 1.045);
  const hip: P = [j(0.8), -166], sh: P = [bow * 0.5 + j(1.2), -256 + j(0.8)], ht = S * 0.36 + (p.tilt ?? 0) + j(0.025), head: P = [sh[0] + S * 25 + j(1.2), -349 + j(1)], chin: P = [head[0] - Math.sin(ht) * 27, head[1] + Math.cos(ht) * 27];
  const fR = p.fR ?? [-15, 0], fL = p.fL ?? [16, 0], arm = (s: P, h: P, k: number) => quad(s, [(s[0] + h[0]) / 2 + k * 30, (s[1] + h[1]) / 2 + 6], h, (t) => 4.4 - 1.5 * t), sR: P = [sh[0] - 20, sh[1] + 9], sL: P = [sh[0] + 20, sh[1] + 9];
  const neck: Way = (t) => { const m = 1 - t, a = sh, b: P = [sh[0] - S * 26, sh[1] - 26], d: P = [chin[0] - S * 24, chin[1] + 26], e = chin; return [m ** 3 * a[0] + 3 * m * m * t * b[0] + 3 * m * t * t * d[0] + t ** 3 * e[0], m ** 3 * a[1] + 3 * m * m * t * b[1] + 3 * m * t * t * d[1] + t ** 3 * e[1], 5.6 - 1.4 * Math.sin(t * 3.14)]; };
  const leg = (k: number, f: [number, number]) => quad([hip[0] + k * 6, hip[1]], [(k * 6 + f[0]) / 2 + k * 9, (hip[1] - f[1]) / 2], [f[0], -f[1] - 6], (t) => 4.8 - 1.4 * t), trunk: Way = (t) => [sh[0] + (hip[0] - sh[0]) * t, sh[1] + 1 + (hip[1] + 4 - sh[1]) * t, 9 + 13 * Math.exp(-(((t - 0.2) / 0.3) ** 2)) + 2.5 * t];
  // a pale breath behind everything keeps the black readable in the dark
  const ways: [Way, number][] = [[leg(-1, fR), 11], [leg(1, fL), 11], [trunk, 26], [neck, 13], [arm(sR, p.R, -1), 11], [arm(sL, p.L, 1), 11]]; for (const [w, a] of [[9, 0.05], [4, 0.1]]) for (const [y, o] of ways) { c.beginPath(); for (let i = 0; i <= 30; i++) { const v = y(i / 30); if (i) c.lineTo(v[0], v[1]); else c.moveTo(v[0], v[1]); } c.lineCap = "round"; c.lineWidth = o + w; c.strokeStyle = `rgba(150,146,160,${a})`; c.stroke(); }
  const foot = (f: [number, number], k: number) => { oval(c, f[0] + k * 5, -f[1] - 5.5, 13, 5.8, "#0C0B0F", 1.2, "#000000"); stroke(c, [[f[0] + k * 5 - 7, -f[1] - 8.4], [f[0] + k * 5 + 2, -f[1] - 9.6]], 1, "rgba(172,170,188,.5)"); };
  rope(c, leg(-1, fR), 4, 3.2, 4.2, 1 + ph); rope(c, leg(1, fL), 4, -3.2, 4.2, 2 - ph); foot(fR, -1); foot(fL, 1);
  // loose cable ends hang from the hips and the shoulders
  for (const [x, y, l, k] of [[-13, -186, 30, -1], [12, -180, 24, 1], [-3, -168, 34, 1], [-15, -232, 26, -1], [15, -226, 32, 1]]) { const v = Math.sin(p.f * 0.13 + l) * 3 + j(0.8), w: P[] = [[x + hip[0], y], [x + k * 9, y + l * 0.4], [x + k * 5 + v, y + l * 0.8], [x + k * 9 + v, y + l]]; stroke(c, w, 3.8, "#000000"); stroke(c, w, 2.6, "#141217"); stroke(c, w.map(([a, b]): P => [a - 0.6, b]), 0.6, "rgba(172,170,188,.5)"); }
  const yoke: Way = (t) => [sR[0] - 1 + (sL[0] - sR[0] + 2) * t, sR[1] - 6 * Math.sin(t * 3.14), 4.6]; rope(c, trunk, 9, 1.7, 5.4, ph); rope(c, trunk, 6, -1.3, 4.2, 2 - ph); rope(c, yoke, 4, 1.6, 4.6, ph);
  rope(c, neck, 5, 2.4, 4, ph + 1);
  for (const [s, h, k] of [[sR, p.R, -1], [sL, p.L, 1]] as [P, P, number][]) { rope(c, arm(s, h, k), 4, k * 3.6, 3.8, 1 + k * ph); dot(c, h[0], h[1], 13.6, "rgba(150,146,160,.14)", 0); dot(c, h[0], h[1], 12.6, "#0C0B0F", 1.6, "#000000"); stroke(c, [[h[0] - 8, h[1] - 2], [h[0] - 5.6, h[1] - 6.6], [h[0] - 1, h[1] - 8.6]], 1.3, "rgba(172,170,188,.55)"); }
  c.save(); c.translate(head[0], head[1]); c.rotate(ht); mask(c, p, j); c.restore(); c.restore();
};
