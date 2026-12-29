// Backrooms short · the pen: smooth outlines, woven cloth and hair for flat card characters. Everything is a pure function of its seed: no trembling lines.
export type Ctx = CanvasRenderingContext2D;
/** a point; a third value 1 makes it a sharp corner */
export type P = [number, number, number?];
export const INK = "#1B1214";
export const rng = (s: number) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
/** a colour mixed with another one */
export const mixc = (a: string, b: string, k: number) => { const x = hex(a), y = hex(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, "0")).join(""); };
export const dark = (c: string, k: number) => mixc(c, "#140C1C", k), light = (c: string, k: number) => mixc(c, "#FFF8E8", k);
export const alpha = (c: string, a: number) => { const [r, g, b] = hex(c); return `rgba(${r},${g},${b},${a})`; };

/** a smooth line through the points (Catmull-Rom), added to the current path */
export const curve = (c: Ctx, p: P[], closed = false, k = 1) => {
  const n = p.length, at = (i: number) => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))], m = k / 6;
  c.moveTo(p[0][0], p[0][1]);
  if (!closed && n === 3 && !p[1][2]) { c.quadraticCurveTo(2 * p[1][0] - (p[0][0] + p[2][0]) / 2, 2 * p[1][1] - (p[0][1] + p[2][1]) / 2, p[2][0], p[2][1]); return; } // three points: one round arc, never a V
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = at(i - 1), b = at(i), d = at(i + 1), e = at(i + 2), s = b[2] ? 0 : m, t = d[2] ? 0 : m;
    c.bezierCurveTo(b[0] + (d[0] - a[0]) * s, b[1] + (d[1] - a[1]) * s, d[0] - (e[0] - b[0]) * t, d[1] - (e[1] - b[1]) * t, d[0], d[1]);
  }
  if (closed) c.closePath();
};
export const shape = (c: Ctx, p: P[], fill: string | CanvasPattern | CanvasGradient | null, w = 0, ink = INK, closed = true) => {
  c.beginPath(); curve(c, p, closed); if (fill) { c.fillStyle = fill; c.fill(); }
  if (w) { c.lineWidth = w; c.strokeStyle = ink; c.lineJoin = c.lineCap = "round"; c.stroke(); }
};
export const stroke = (c: Ctx, p: P[], w: number, col = INK, dash?: number[]) => { c.save(); if (dash) c.setLineDash(dash); c.beginPath(); curve(c, p); c.lineWidth = w; c.strokeStyle = col; c.lineJoin = c.lineCap = "round"; c.stroke(); c.restore(); };
/** a soft line: several wide thin-coloured strokes on each other */
export const soft = (c: Ctx, p: P[], w: number, col: string, a: number) => { for (let i = 1; i <= 6; i++) { c.beginPath(); curve(c, p); c.lineWidth = w * i / 6; c.strokeStyle = alpha(col, a / 5); c.lineJoin = c.lineCap = "round"; c.stroke(); } };
export const dot = (c: Ctx, x: number, y: number, r: number, fill: string, w = 0, ink = INK) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill(); if (w) { c.lineWidth = w; c.strokeStyle = ink; c.stroke(); } };
export const oval = (c: Ctx, x: number, y: number, a: number, b: number, fill: string | null, w = 0, ink = INK, rot = 0) => { c.beginPath(); c.ellipse(x, y, a, b, rot, 0, 7); if (fill) { c.fillStyle = fill; c.fill(); } if (w) { c.lineWidth = w; c.strokeStyle = ink; c.stroke(); } };
export const rrect = (c: Ctx, x: number, y: number, w: number, h: number, r: number, fill: string | CanvasGradient | CanvasPattern | null, lw = 0, ink = INK) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = ink; c.lineJoin = "round"; c.stroke(); } };

export type Weave = "twill" | "knit" | "cotton" | "denim" | "tweed" | "satin" | "corduroy";
const store = new Map<string, HTMLCanvasElement>();
/** woven cloth, 64 × 64 units */
export const cloth = (c: Ctx, col: string, kind: Weave): CanvasPattern => {
  const key = col + kind; let t = store.get(key);
  if (!t) {
    const N = 512, r = rng(kind.length * 77 + 5), u = N / 64; t = document.createElement("canvas"); t.width = t.height = N; const g = t.getContext("2d")!;
    g.fillStyle = col; g.fillRect(0, 0, N, N);
    const D = dark(col, 0.45), L = light(col, 0.45), ln = (x: number, y: number, dx: number, dy: number, w: number, k: string, a: number) => { g.strokeStyle = alpha(k, a); g.lineWidth = w; for (const ox of [0, N, -N]) { g.beginPath(); g.moveTo(x + ox, y); g.lineTo(x + ox + dx, y + dy); g.stroke(); } };
    if (kind === "cotton" || kind === "satin") for (let i = 0; i < (kind === "satin" ? 700 : 3800); i++) { const v = r() > 0.5; ln(r() * N, r() * N, v ? 0 : 14 + r() * 26, v ? 14 + r() * 26 : 0, 1.4, r() > 0.5 ? D : L, 0.1 + r() * 0.1); }
    if (kind === "twill" || kind === "denim") { for (let i = -N; i < N * 2; i += 8) ln(i, 0, N, N, 2.4, D, kind === "denim" ? 0.26 : 0.15); for (let i = 0; i < 2600; i++) { const l = 5 + r() * 12; ln(r() * N, r() * N, l, l, 1.8, r() > 0.45 ? L : D, kind === "denim" ? 0.3 : 0.14); } }
    if (kind === "tweed") for (let i = 0; i < 9000; i++) { const l = 4 + r() * 9, s = r() > 0.5 ? 1 : -1; ln(r() * N, r() * N, l * s, l, 2.4, [D, L, light(col, 0.75), dark(col, 0.7)][Math.floor(r() * 4)], 0.24); }
    if (kind === "knit") for (let y = 0; y < N; y += 16) for (let x = 0; x < N; x += 16) { ln(x + 1, y, 7, 11, 5, L, 0.24); ln(x + 15, y, -7, 11, 5, L, 0.17); ln(x + 1, y + 6, 7, 10, 2.2, D, 0.4); ln(x + 15, y + 6, -7, 10, 2.2, D, 0.4); }
    if (kind === "corduroy") for (let x = 0; x < N; x += 16) { ln(x + 2, 0, 0, N, 4, D, 0.42); ln(x + 9, 0, 0, N, 5, L, 0.26); for (let k = 0; k < 44; k++) ln(x + 5 + r() * 8, r() * N, 0, 5, 2, D, 0.16); }
    for (let i = 0; i < 26; i++) { const x = r() * N, y = r() * N, q = 40 + r() * 80, k = r() > 0.5 ? D : L; for (const ox of [-N, 0, N]) for (const oy of [-N, 0, N]) { const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, q); gr.addColorStop(0, alpha(k, 0.1)); gr.addColorStop(1, alpha(k, 0)); g.fillStyle = gr; g.fillRect(x + ox - q, y + oy - q, q * 2, q * 2); } }
    store.set(key, t); void u;
  }
  const p = c.createPattern(t, "repeat")!; p.setTransform(new DOMMatrix().scale(64 / 512)); return p;
};

/** a mass of hair: one outlined shape, strands inside it run along `flow` (default: away from the crown) */
export const hair = (c: Ctx, p: P[], o: { col: string; hi?: string; seed?: number; crown?: [number, number]; flow?: (x: number, y: number) => [number, number]; curl?: number; n?: number; w?: number; len?: number; shade?: number }) => {
  const { col, hi = light(col, 0.6), seed = 1, crown = [0, -60], curl = 0.25, w = 3.6, len = 17 } = o, r = rng(seed), xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), x0 = Math.min(...xs) - 4, x1 = Math.max(...xs) + 4, y0 = Math.min(...ys) - 4, y1 = Math.max(...ys) + 4;
  c.save(); c.beginPath(); curve(c, p, true); c.clip();
  const g = c.createLinearGradient(x0, y0, x1 * 0.4 + x0 * 0.6, y1); g.addColorStop(0, mixc(col, hi, 0.2)); g.addColorStop(0.5, col); g.addColorStop(1, dark(col, 0.24)); c.fillStyle = g; c.fillRect(x0, y0, x1 - x0, y1 - y0);
  const n = o.n ?? Math.round((x1 - x0) * (y1 - y0) / 16); c.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0); let [dx, dy] = o.flow ? o.flow(x, y) : [x - crown[0], y - crown[1]]; const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m;
    const l = len * (0.55 + r() * 0.9), b = (r() - 0.5) * 2 * curl * l, t = r(), k = t > 0.82 ? mixc(col, hi, 0.75) : t > 0.5 ? mixc(col, hi, 0.34) : t > 0.2 ? dark(col, 0.32) : dark(col, 0.55);
    c.beginPath(); c.moveTo(x - dx * l / 2, y - dy * l / 2); c.quadraticCurveTo(x - dy * b, y + dx * b, x + dx * l / 2, y + dy * l / 2); c.strokeStyle = alpha(k, 0.3 + r() * 0.3); c.lineWidth = 0.6 + r() * 1.3; c.stroke();
  }
  soft(c, p.concat([p[0]]), 15, "#140C1C", o.shade ?? 0.26); c.restore();
  c.beginPath(); curve(c, p, true); c.lineWidth = w; c.strokeStyle = INK; c.lineJoin = c.lineCap = "round"; c.stroke();
};
