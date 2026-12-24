// Colditz short · DRAWING on the head card: curves, ink lines, the round head that turns (`turner`), combed hair (`sweep`), nap of felt and wool.
// Units: D (head width = 1), origin = head centre, y down.
import { INK } from "../../../kit/character/paint";
import { rim, type Head } from "../../violet/lib/head";
export type Cx = CanvasRenderingContext2D; export type P = [number, number];
export const OV = 3.24; const PI = Math.PI, EYE = "#2B1820";
export const rnd = (s: number) => { const v = Math.sin(s * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
export const tone = (hex: string, k: number) => { const n = parseInt(hex.slice(1), 16), f = (v: number) => Math.max(0, Math.min(255, Math.round(k <= 1 ? v * k : v + (255 - v) * (k - 1)))); return `rgb(${f((n >> 16) & 255)},${f((n >> 8) & 255)},${f(n & 255)})`; };
export const curve = (pts: P[], closed = false, p = new Path2D(), start = true) => { const n = pts.length, g = (i: number) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]); if (start) p.moveTo(...pts[0]); else p.lineTo(...pts[0]);
  for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); p.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]); } if (closed) p.closePath(); return p; };
export const LW = 0.03;
export const inked = (x: Cx, p: Path2D, fill: string | CanvasGradient, w = LW) => { x.lineJoin = x.lineCap = "round"; x.strokeStyle = INK; x.lineWidth = w * 2; x.stroke(p); x.fillStyle = fill; x.fill(p); };
export const stroke = (x: Cx, p: Path2D, col: string, w: number) => { x.lineJoin = x.lineCap = "round"; x.strokeStyle = col; x.lineWidth = w; x.stroke(p); };
export const clipTo = (x: Cx, p: Path2D, fn: () => void) => { x.save(); x.clip(p); fn(); x.restore(); };
export const grad = (x: Cx, a: P, b: P, stops: [number, string][]) => { const g = x.createLinearGradient(...a, ...b); for (const [t, c] of stops) g.addColorStop(t, c); return g; };
export const ellipse = (cx: number, cy: number, rx: number, ry: number, rot = 0) => { const p = new Path2D(); p.ellipse(cx, cy, Math.max(0.001, rx), Math.max(0.001, ry), rot, 0, 7); return p; };
export const seg = (a: P, c: P, b: P) => { const q = new Path2D(); q.moveTo(...a); q.quadraticCurveTo(...c, ...b); return q; };
export const op = (H: Head, deg: number, g = 0): P => { const q = rim(H, (deg * PI) / 180, g); return [q[0], -q[1]]; };
export const headPath = (H: Head, g = 0) => { const p = new Path2D(); for (let i = 0; i < 90; i++) { const q = op(H, i * 4, g); if (i) p.lineTo(...q); else p.moveTo(...q); } p.closePath(); return p; };
export const mirror = (h: P[]): P[] => [...h, ...h.slice(1, -1).reverse().map(([a, b]) => [-a, b] as P)];

/** the round head: x of a feature at rest → x when the head is turned by t; c = how narrow it looks there */
export type Turn = { t: number; R: number; x: (v: number) => number; c: (v: number) => number; p: (q: P[]) => P[]; /** angle on the head (deg, 0 = nose, 90 = the ear on the right of the picture) → x at radius r */ at: (deg: number, r?: number) => number; seen: (deg: number) => boolean };
export const turner = (R: number, turn: number): Turn => { const t = Math.max(-0.88, Math.min(0.88, turn)), ph = (v: number) => Math.asin(Math.max(-1, Math.min(1, v / R)));
  const x = (v: number) => R * Math.sin(Math.max(-PI / 2, Math.min(PI / 2, ph(v) + t))) + (Math.abs(v) > R ? (v - Math.sign(v) * R) : 0);
  return { t, R, x, c: (v) => Math.max(0.42, Math.min(1.04, Math.cos(ph(v) + t) / Math.max(0.3, Math.cos(ph(v))))), p: (q) => q.map(([a, b]) => [x(a), b] as P), at: (d, r = R) => r * Math.sin((d * PI) / 180 + t), seen: (d) => Math.cos((d * PI) / 180 + t) > 0 }; };
export type HairC = { col: string; hi: string };
export const hairGrad = (x: Cx, h: HairC) => grad(x, [-0.4, -0.62], [0.35, 0.0], [[0, h.hi], [0.35, h.col], [1, tone(h.col, 0.8)]]);
export const strands = (x: Cx, h: HairC, i: number, q: Path2D, k = 1) => { const m = i % 4; stroke(x, q, m === 1 ? h.hi : m === 3 ? tone(h.col, 1.18) : tone(h.col, 0.52), (m === 1 ? 0.012 : 0.0085) * k); };
/** hair combed from a hairline over the skull; the hairline turns with the head, the outer edge is the head outline + vol */
export const sweep = (x: Cx, H: Head, T: Turn, h: HairC, o: { aR: number; aL: number; vol: (t: number) => number; line: P[]; n?: number; bend?: number; shine?: number; w?: number }) => { const line = T.p(o.line), out: P[] = [], N = 40; for (let i = 0; i <= N; i++) { const t = i / N; out.push(op(H, o.aR + (o.aL - o.aR) * t, o.vol(t))); }
  if (T.t > 0.05 && o.aL < 200) { for (let i = 1; i <= 6; i++) out.push(op(H, o.aL + (i / 6) * Math.max(8, 211 - o.aL) * Math.min(1, T.t / 0.7), o.vol(1) + 0.012)); } if (T.t < -0.05 && o.aR > -20) { for (let i = 1; i <= 6; i++) out.unshift(op(H, o.aR - (i / 6) * Math.max(8, 31 + o.aR) * Math.min(1, -T.t / 0.7), o.vol(0) + 0.012)); }   // the nape, on the side that is turned to us
  const p = curve(out); curve(line, false, p, false); p.closePath(); inked(x, p, hairGrad(x, h), o.w ?? LW);
  clipTo(x, p, () => { const n = o.n ?? 34, at = (u: number): P => { const k = u * (line.length - 1), i = Math.min(line.length - 2, Math.floor(k)), t = k - i; return [line[i][0] + (line[i + 1][0] - line[i][0]) * t, line[i][1] + (line[i + 1][1] - line[i][1]) * t]; };
    for (let i = 0; i <= n; i++) { const u = (i + 0.6 * rnd(i)) / n, a = at(Math.min(1, u)), b = op(H, o.aL + (o.aR - o.aL) * (u * 0.86 + 0.07), o.vol(1 - Math.min(1, u)) * 1.05); strands(x, h, i, seg(a, [(a[0] + b[0]) / 2 + (o.bend ?? 0.05) * Math.sign(a[0] || 1), (a[1] + b[1]) / 2 - 0.02], b)); }
    if (Math.abs(T.t) > 0.05) { const lf = T.t > 0, e = lf ? line[0] : line[line.length - 1], e2 = lf ? at(0.16) : at(0.84), n0 = 13; for (let i = 0; i < n0; i++) { const u = (i + 0.5) / n0, b = lf ? out[Math.round((N + 6) * 0.72 + u * (N + 6) * 0.28)] ?? out[out.length - 1] : out[Math.round((1 - u) * (N + 6) * 0.28)], a: P = [e[0] + (e2[0] - e[0]) * (1 - u), e[1] + (e2[1] - e[1]) * (1 - u)]; strands(x, h, i, seg(a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.02], b)); } }
    const s = o.shine ?? 0.4; if (s) { x.globalAlpha = s; const a = op(H, 130, -0.02), b = op(H, 113, 0.0), c = op(H, 97, -0.02); stroke(x, seg([a[0] + 0.02, a[1]], b, c), "#FFFFFF", 0.024); x.globalAlpha = 1; } }); return p; };
export const V = (a: number, b: number) => (t: number) => a + (b - a) * Math.pow(Math.max(0, Math.sin(PI * t)), 1.6);
export const nap = (x: Cx, p: Path2D, c: string, n = 700, al = 0.1) => clipTo(x, p, () => { for (let i = 0; i < n; i++) { const a = (rnd(i) - 0.5) * 2, b = -1.35 + 1.4 * rnd(i * 3.3); x.strokeStyle = i % 2 ? `rgba(255,255,255,${al})` : `rgba(0,0,0,${al * 1.3})`; x.lineWidth = 0.004; x.beginPath(); x.moveTo(a, b); x.lineTo(a + 0.018, b + 0.006 * (rnd(i * 7) - 0.5)); x.stroke(); } void c; });
export const round = (x: Cx, p: Path2D, k = 1) => clipTo(x, p, () => { x.fillStyle = grad(x, [-0.52, 0], [0.56, 0], [[0, `rgba(255,255,255,${0.05 * k})`], [0.22, `rgba(255,255,255,${0.2 * k})`], [0.45, "rgba(255,255,255,0)"], [1, `rgba(0,0,20,${0.42 * k})`]]); x.fillRect(-1.5, -1.5, 3, 2); });
export const starPath = (cx: number, cy: number, r: number, rot = 0) => { const p = new Path2D(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + rot + (i * PI) / 5, k = i % 2 ? r * 0.46 : r; if (i) p.lineTo(cx + k * Math.cos(a), cy + k * Math.sin(a)); else p.moveTo(cx + k * Math.cos(a), cy + k * Math.sin(a)); } p.closePath(); return p; };
