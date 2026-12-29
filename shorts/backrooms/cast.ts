// THE SMARTEST MAN IN THE WORLD: the hero of the whole series, the same in every episode (series rule of the user). And the shadow of episode 1.
import { cloth, curve, dark, light, oval, rng, shape, stroke, type Ctx, type P } from "./lib/pen"; import type { Who } from "./lib/puppet";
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
  back: (h) => { const s = h.t * 5; mop(h.c, [[-50 - s, -34], [-61 - s, -18], [-56 - s, -4], [-61 - s, 9], [-52 - s, 17], [-49 - s, 27], [-36, 24], [0, 10], [36, 24], [49 - s, 26], [53 - s, 15], [61 - s, 8], [56 - s, -5], [61 - s, -18], [50 - s, -34], [0, -50]], [], 0.22); },
  front: (h) => { const s = h.t * 9;
    mop(h.c, [[-50, 2, 1], [-59, -8], [-56, -20], [-68, -29], [-64, -43], [-55, -50], [-63, -63], [-52, -74], [-38, -71], [-35, -86], [-18, -93], [-6, -84], [6, -97], [24, -95], [28, -82], [42, -87], [55, -76], [52, -62], [67, -57], [70, -42], [58, -33], [65, -21], [57, -10], [50, 2, 1],
      [47, -13], [42 + s, -24, 1], [34 + s, -21], [25 + s, -27], [21 + s, -39, 1], [17 + s, -28], [5 + s, -22], [-7 + s, -25, 1], [-3 + s, -31], [-4 + s, -40, 1], [-12 + s, -28], [-24 + s, -21], [-38 + s, -23, 1], [-46, -12]],
      [[[-4 + s, -40], [1 + s, -52], [-10 + s, -64], [-6, -84]], [[21 + s, -39], [25 + s, -53], [15 + s, -66], [28, -82]], [[-38 + s, -23], [-35 + s, -37], [-47, -47], [-38, -71]], [[42 + s, -24], [39 + s, -38], [50, -48], [52, -62]], [[-22 + s, -23], [-18 + s, -40], [-28 + s, -54], [-20, -74]]]);
  },
};

/** THE SHADOW: 398 units high = almost the ceiling. Origin between the feet. f = frame (it trembles), hands in units. */
export type Shadow = { f: number; bow?: number; tilt?: number; R: [number, number]; L: [number, number]; fR?: [number, number]; fL?: [number, number]; glow?: number; look?: [number, number]; shake?: number };
export const SHADOW_H = 392;
export const drawShadow = (c: Ctx, p: Shadow) => {
  const q = Math.floor(p.f / 2), r = rng(q * 31 + 7), K = p.shake ?? 1, j = (a: number) => (r() - 0.5) * 2 * a * K, BK = "#050407", bow = (p.bow ?? 0) + j(1.6);
  c.save(); c.scale(1.045, 1.045); const hip: P = [j(1), -176], neck: P = [bow, -312 + j(1.2)], head: P = [bow * 1.7 + j(1.6), -357 + j(1.4)];
  /** a thin black limb that gets thinner to the middle and thicker at the joints; a pale edge from behind keeps it readable in the dark */
  const parts: (() => void)[] = [], tube = (a: P, e: P, b: P, w0: number, w1: number, s: number) => { const n = 26, L: P[] = [], R: P[] = [], z = rng(s + q * 13); for (let i = 0; i <= n; i++) { const t = i / n, m = 1 - t, x = m * m * a[0] + 2 * m * t * e[0] + t * t * b[0], y = m * m * a[1] + 2 * m * t * e[1] + t * t * b[1], dx = 2 * m * (e[0] - a[0]) + 2 * t * (b[0] - e[0]), dy = 2 * m * (e[1] - a[1]) + 2 * t * (b[1] - e[1]), d = Math.hypot(dx, dy) || 1, w = w0 + (w1 - w0) * t + 2.2 * Math.exp(-(((t - 0.5) / 0.1) ** 2)), k = (z() - 0.5) * 1.3 * K; L.push([x - dy / d * (w + k), y + dx / d * (w + k)]); R.unshift([x + dy / d * (w - k), y - dx / d * (w - k)]); } const o = [...L, ...R]; parts.push(() => { c.beginPath(); o.forEach((v, i) => i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1])); c.closePath(); }); };
  const ball = (x: number, y: number, a: number, b = a, t = 0) => parts.push(() => { c.beginPath(); c.ellipse(x, y, a, b, t, 0, 7); });
  const mid = (a: P, b: P, side: number, k: number): P => [(a[0] + b[0]) / 2 + side * k, (a[1] + b[1]) / 2 + k * 0.25];
  const fR = p.fR ?? [-15, 0], fL = p.fL ?? [16, 0], A = (k: number): P => [k * 9, hip[1] + 4];
  tube(A(-1), mid(A(-1), [fR[0], -fR[1]], -1, 12), [fR[0], -fR[1] - 4], 7, 4.4, 3); tube(A(1), mid(A(1), [fL[0], -fL[1]], 1, 12), [fL[0], -fL[1] - 4], 7, 4.4, 4); ball(fR[0] - 5, -fR[1] - 5, 13, 5.6); ball(fL[0] + 5, -fL[1] - 5, 13, 5.6);
  // body: narrow, long ribs
  const body: P[] = [[neck[0] - 5, neck[1]], [neck[0] - 27 + j(0.7), neck[1] - 3], [neck[0] * 0.7 - 20 + j(0.7), neck[1] + 52], [hip[0] - 11 + j(0.7), hip[1] - 40], [hip[0] - 15, hip[1] + 8], [hip[0] + 15, hip[1] + 8], [hip[0] + 11 + j(0.7), hip[1] - 40], [neck[0] * 0.7 + 21 + j(0.7), neck[1] + 52], [neck[0] + 27 + j(0.7), neck[1] - 3], [neck[0] + 5, neck[1]]];
  parts.push(() => { c.beginPath(); c.moveTo(body[0][0], body[0][1]); for (let i = 1; i <= body.length; i++) { const a = body[i % body.length], b = body[(i + 1) % body.length]; c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } c.closePath(); });
  tube([neck[0], neck[1] + 8], [neck[0], neck[1] - 8], [head[0], head[1] + 18], 5, 3.8, 5);
  const sR: P = [neck[0] - 23, neck[1] + 10], sL: P = [neck[0] + 23, neck[1] + 10]; ball(sR[0], sR[1], 7.4); ball(sL[0], sL[1], 7.4); ball(-8, hip[1] + 3, 6.6); ball(8, hip[1] + 3, 6.6); tube(sR, mid(sR, p.R, -1, 34), p.R, 6.4, 4, 6); tube(sL, mid(sL, p.L, 1, 34), p.L, 6.4, 4, 7); ball(p.R[0], p.R[1], 14); ball(p.L[0], p.L[1], 14);
  const ht = (p.tilt ?? 0) + j(0.03); ball(head[0], head[1], 19, 30, ht);
  c.lineJoin = "round"; for (const [w, a] of [[7, 0.08], [3, 0.3]] as const) for (const d of parts) { d(); c.lineWidth = w; c.strokeStyle = `rgba(126,122,134,${a})`; c.stroke(); }
  for (const d of parts) { d(); c.fillStyle = BK; c.fill(); }
  // it frays into smoke: thin black wisps that rise from the shoulders, the arms and the back of the head
  const v = rng(99); for (let i = 0; i < 90; i++) { const arm = i % 3, sd = i % 2 ? 1 : -1, h = sd < 0 ? p.R : p.L, a = sd < 0 ? sR : sL, u = v(), life = ((p.f / (26 + v() * 20)) + v()) % 1, x0 = arm === 0 ? a[0] + (h[0] - a[0]) * u + sd * 13 * Math.sin(u * 3.14) : arm === 1 ? neck[0] * 0.8 + sd * (24 - u * 10) : head[0] + sd * 15 * u, y0 = arm === 0 ? a[1] + (h[1] - a[1]) * u : arm === 1 ? neck[1] + u * 120 : head[1] - 14 + u * 30, l = 10 + v() * 20, y = y0 - life * 8, w = (1 - life) * (2.4 + v() * 3), s1 = Math.sin(p.f * 0.12 + i) * 6 + sd * 7 * life; stroke(c, [[x0, y + 4], [x0 + s1 * 0.5 + sd * 3, y - l * 0.4], [x0 + s1 + sd * 2, y - l]], w, `rgba(5,4,7,${0.62 * (1 - life)})`); }
  // eyes: small, white, glowing
  const G = p.glow ?? 1, [lx, ly] = p.look ?? [0, 0]; if (G > 0) { c.save(); c.translate(head[0], head[1]); c.rotate(ht); for (const k of [-1, 1]) { const x = k * 8 + lx * 3, y = -2 + ly * 3, g = c.createRadialGradient(x, y, 0, x, y, 17); g.addColorStop(0, `rgba(236,244,255,${0.75 * G})`); g.addColorStop(0.3, `rgba(214,228,255,${0.26 * G})`); g.addColorStop(1, "rgba(200,220,255,0)"); c.fillStyle = g; c.beginPath(); c.arc(x, y, 17, 0, 7); c.fill(); c.globalAlpha = G; oval(c, x, y, 3, 3.6, "#FFFFFF"); c.globalAlpha = 1; } c.restore(); } c.restore();
};
