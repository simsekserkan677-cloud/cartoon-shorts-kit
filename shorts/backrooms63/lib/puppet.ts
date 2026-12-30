// Backrooms short · THE FLAT CARD PEOPLE. One person = one drawing: thin dark bendable limbs, a capsule body with real clothes, a big white head.
// Units: head radius about 48, y down. Origin = the point between the feet on the ground. Arms are given in the frame of the body (0,0 = hips, up is negative).
import { curve, dark, dot, INK, light, oval, rrect, shape, soft, stroke, type Ctx, type P } from "../../backrooms/lib/pen";


export type Eye = "dot" | "wide" | "closed" | "happy" | "half" | "squint";
export type Mouth = "flat" | "smile" | "smirk" | "grin" | "laugh" | "gasp" | "o" | "wobble" | "frown" | "clench" | "pout" | "none";
export type Expr = { /** one eye closed: -1 left in the picture, 1 right */ wink?: -1 | 1; eye: Eye; brow: [inner: number, outer: number, up: number]; mouth: Mouth; look?: [number, number]; tears?: number; sweat?: number; m?: number; shake?: number; joy?: boolean };
export const E: Record<string, Expr> = {
  calm: { eye: "dot", brow: [0, 0, 0], mouth: "smile", m: 0.8 }, kind: { eye: "dot", brow: [-2, 1, 1], mouth: "smile", m: 1.1 }, serious: { eye: "dot", brow: [2, -1, -1], mouth: "flat" },
  happy: { eye: "happy", brow: [-1, 1, 4], mouth: "laugh", m: 0.9 }, grin: { eye: "dot", brow: [-1, 1, 4], mouth: "grin", m: 1.1 }, proud: { eye: "happy", brow: [0, 1, 3], mouth: "grin", m: 1 }, laugh: { eye: "happy", brow: [-2, 2, 6], mouth: "laugh", m: 1.25 },
  shock: { eye: "wide", brow: [-1, 1, 8], mouth: "gasp", m: 1.1 }, freeze: { eye: "wide", brow: [-4, 3, 7], mouth: "clench", m: 1, sweat: 2 }, amazed: { eye: "wide", brow: [-1, 2, 8], mouth: "laugh", m: 1.1 },
  worry: { eye: "dot", brow: [-6, 3, 1], mouth: "wobble", sweat: 1 }, sad: { eye: "dot", brow: [-6, 3, 0], mouth: "frown", look: [0, 0.7] }, cry: { eye: "dot", brow: [-7, 3, 1], mouth: "wobble", tears: 1 }, joytears: { eye: "happy", brow: [-4, 2, 5], mouth: "laugh", m: 1.05, tears: 1 },
  no: { eye: "dot", brow: [7, -3, -2], mouth: "frown" }, shout: { eye: "dot", brow: [6, -2, 1], mouth: "clench", m: 1.25 }, stern: { eye: "half", brow: [3, 0, -1], mouth: "flat" }, doubt: { eye: "half", brow: [-2, 2, 3], mouth: "smirk", look: [0.5, 0] },
  asleep: { eye: "closed", brow: [-2, 1, 0], mouth: "flat", m: 0.7 }, wake: { eye: "wide", brow: [-2, 1, 6], mouth: "o", m: 0.7 }, love: { eye: "dot", brow: [-4, 1, 3], mouth: "smile", m: 1.25 }, focus: { eye: "half", brow: [1, 1, 1], mouth: "smirk", look: [0.2, 1] }, dread: { eye: "wide", brow: [-6, 4, 5], mouth: "grin", m: 1.05, sweat: 1 },
};
export type Face = { eye: { s: number; sep: number; y?: number; lash?: boolean; tall?: number; lid?: boolean }; brow: { th: number; w: number; col: string; y?: number; round?: number; /** the brow never goes higher (hairline, cap) */ top?: number }; mouthW?: number; mouthY?: number; wrinkle?: number; freckles?: boolean };
export type Garment = (g: G) => void;
export type Body = { rx: number; ry: number; sq?: number; jaw?: number; W: number; B: number; belly?: number; H: number; leg: number; arm: number; /** colour of sleeves and trousers */ cloth: string; shoe: string; hem?: { len: number; w: number }; limb?: number };
export type Head = { t: number; rx: number; ry: number; f: Face; e: Expr; c: Ctx };
export type Who = { name: string; body: Body; face: Face; wear: Garment; /** behind the body and the head */ back?: (h: Head) => void; /** on the skin, under the eyes */ skin?: (h: Head) => void; /** over the face: hair, glasses, hats */ front?: (h: Head) => void; /** on the body, over the clothes, in body units */ over?: (g: G) => void };
export type Arm = { h: [number, number]; /** side of the elbow: 1 = outwards */ b?: number; /** drawn behind the body */ z?: -1 };
export type Pose = { e: Expr; R: Arm; L: Arm; /** feet: x and height over the ground; toes −1 left, 1 right */ fR?: [number, number, number?]; fL?: [number, number, number?]; kR?: number; kL?: number; hip?: [number, number]; lean?: number; turn?: number; tilt?: number; nod?: number; /** which arm is drawn first (under the other); default R */ first?: "L"; legs?: false; /** only for one gesture ("shhh") */ finger?: [side: 0 | 1, x: number, y: number]; /** arms drawn over the head */ top?: [boolean, boolean]; /** body units: things between the head and the top arms */ prop?: (c: Ctx) => void; /** the tie flies: drawn before the head, in body units; the tie of the suit is covered */ tie?: (c: Ctx) => void; /** hair blown upwards: [0..1, phase] */ blow?: [number, number]; /** bare of shoes: striped socks */ sock?: [boolean, boolean]; /** joints worked out in space and laid on the card (units, y down, origin between the feet) */ j?: Joints };
export type Joints = { legs?: { k: P; a: P; toe: number; z: number }[]; legsOver?: boolean; arms?: { e: P; h: P; behind?: boolean }[] };
/** what a check may ask: where everything ended up (in the drawing's own units, y up is negative) */
export type Report = { over: number; hands: [number, number][]; head: [number, number, number, number] };

export type UV = [number, number, number?];
export class G {
  constructor(public c: Ctx, public b: Body, public t: number) {}
  get L() { return this.b.H + (this.b.hem?.len ?? 0); }
  /** half width at the height v (0 = neck, 1 = lower edge) */
  hw(v: number) {
    const { W, B, belly = 0, H, hem } = this.b, y = v * this.L / H, cap = 0.3 * W / 37, k = Math.min(1, y);
    let w = W + (B - W) * (k * k * (3 - 2 * k)) + belly * Math.sin(Math.PI * Math.min(1, Math.max(0, (k - 0.12) / 0.95))) ** 1.4;
    if (y < cap) w *= 0.42 + 0.58 * Math.sqrt(1 - (1 - y / cap) ** 2);
    if (hem && y > 0.72) { const q = (y - 0.72) / (this.L / H - 0.72); w += (hem.w - B) * q ** 1.15; }
    if (!hem && y > 0.8) w *= 0.6 + 0.4 * Math.sqrt(Math.max(0, 1 - ((y - 0.8) / 0.2) ** 2));
    return w;
  }
  P(u: number, v: number): P { const q = u + this.t * 0.34 * (1 - u * u); return [q * this.hw(Math.max(0, Math.min(1, v))), -this.b.H + v * this.L + (this.b.hem ? 3 * (1 - q * q) * v : 0)]; }
  outline(): P[] { const r: P[] = [], l: P[] = [], n = 22; for (let i = 0; i <= n; i++) { const v = i / n, w = this.hw(v), y = -this.b.H + v * this.L, k = i === n && this.b.hem ? 1 : 0; r.push([w, y, k]); l.unshift([-w, y, k]); } return this.b.hem ? [...r, [this.hw(1) * 0.5, -this.b.H + this.L + 2.6], [0, -this.b.H + this.L + 3.2], [-this.hw(1) * 0.5, -this.b.H + this.L + 2.6], ...l] : [...r, ...l]; }
  pts(p: UV[]): P[] { return p.map(([u, v, k]) => { const q = this.P(u, v); return [q[0], q[1], k]; }); }
  fill(f: string | CanvasPattern) { this.c.fillStyle = f; this.c.fillRect(-120, -this.b.H - 20, 240, this.L + 60); }
  /** a piece of cloth with an outline */
  poly(p: UV[], f: string | CanvasPattern | null, w = 2.6, ink = INK) { shape(this.c, this.pts(p), f, w, ink); }
  line(p: UV[], w = 2, col = INK, dash?: number[]) { stroke(this.c, this.pts(p), w, col, dash); }
  stitch(p: UV[], col = "#FFFFFF", a = 0.75) { this.c.save(); this.c.globalAlpha = a; stroke(this.c, this.pts(p), 1.05, col, [2.6, 2.4]); this.c.restore(); }
  button(u: number, v: number, r: number, col: string) { const [x, y] = this.P(u, v); dot(this.c, x, y, r, col, 1.3); dot(this.c, x - r * 0.3, y, r * 0.17, INK); dot(this.c, x + r * 0.3, y, r * 0.17, INK); }
  pocket(u: number, v: number, w: number, h: number, f: string | CanvasPattern, o: { flap?: boolean; st?: string; round?: boolean } = {}) {
    const a: UV[] = [[u - w, v, 1], [u + w, v, 1], [u + w, v + h * 0.72, o.round ? 0 : 1], [u + w * 0.5, v + h, 0], [u - w * 0.5, v + h, 0], [u - w, v + h * 0.72, o.round ? 0 : 1]]; this.poly(a, f, 2.1);
    if (o.st) this.stitch([[u - w * 0.82, v + h * 0.1, 1], [u - w * 0.82, v + h * 0.7], [u - w * 0.4, v + h * 0.88], [u + w * 0.4, v + h * 0.88], [u + w * 0.82, v + h * 0.7], [u + w * 0.82, v + h * 0.1, 1]], o.st);
    if (o.flap) { this.poly([[u - w * 1.08, v - h * 0.06, 1], [u + w * 1.08, v - h * 0.06, 1], [u + w * 1.08, v + h * 0.26, 1], [u, v + h * 0.4, 1], [u - w * 1.08, v + h * 0.26, 1]], f, 2.1); const q = this.P(u, v + h * 0.24); dot(this.c, q[0], q[1], 1.5, "#D9CFB8", 1); }
  }
  fold(p: UV[], a = 0.34, w = 6) { soft(this.c, this.pts(p), w, "#1A1024", a); }
  shine(p: UV[], a = 0.3, w = 7) { soft(this.c, this.pts(p), w, "#FFFFFF", a); }
}

const lerpN = (a: number, b: number, t: number) => a + (b - a) * t;
const LIMB = 4.4, HAND = 10.2;
/** two bones of fixed length, drawn as one bent rubber line */
const bend = (s: P, h: P, l1: number, l2: number, side: number): { e: P; h: P; over: number } => {
  const dx = h[0] - s[0], dy = h[1] - s[1], d0 = Math.hypot(dx, dy) || 1e-3, d = Math.min(d0, (l1 + l2) * 0.999), ux = dx / d0, uy = dy / d0, a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), q = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  return { e: [s[0] + ux * a - uy * q * side, s[1] + uy * a + ux * q * side], h: [s[0] + ux * d, s[1] + uy * d], over: Math.max(0, d0 - d) };
};
const limb = (c: Ctx, s: P, e: P, h: P, w: number, col: string) => {
  const k = 0.42, m = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], a = m(e, s, k), b = m(e, h, k), line = () => { c.beginPath(); c.moveTo(s[0], s[1]); c.lineTo(a[0], a[1]); c.quadraticCurveTo(e[0], e[1], b[0], b[1]); c.lineTo(h[0], h[1]); };
  c.lineCap = c.lineJoin = "round"; line(); c.lineWidth = w + 4.6; c.strokeStyle = INK; c.stroke(); line(); c.lineWidth = w; c.strokeStyle = col; c.stroke();
  c.save(); c.translate(-w * 0.2, -w * 0.12); line(); c.lineWidth = w * 0.24; c.strokeStyle = "rgba(190,205,255,.3)"; c.stroke(); c.restore();
};
/** the white end of the shirt sleeve, just before the hand */
const cuff = (c: Ctx, e: P, h: P) => { const dx = h[0] - e[0], dy = h[1] - e[1], d = Math.hypot(dx, dy) || 1, at = (k: number): P => [h[0] - dx / d * k, h[1] - dy / d * k], a = at(13), b = at(6); c.lineCap = "butt"; c.beginPath(); c.moveTo(a[0] - dx / d * 2, a[1] - dy / d * 2); c.lineTo(b[0], b[1]); c.lineWidth = LIMB + 6.6; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineWidth = LIMB + 2; c.strokeStyle = "#FFFFFF"; c.stroke(); };
const hand = (c: Ctx, x: number, y: number) => { dot(c, x, y, HAND, "#FCFAFD", 3.2); };
/** a leather shoe; d: toes -1 left, 0 to the lens, 1 right */
export const SOCK = ["#26396F", "#F6C928"];
/** long thin sock up to the calf: the leg itself goes on, the same width, and bends softly into a slim foot; level yellow and navy stripes, no sole, no cap at the toe; k = the knee */
const sock = (c: Ctx, x: number, y: number, d: number, k: P) => {
  const a: P = [x, y - 8], q = Math.hypot(k[0] - a[0], k[1] - a[1]) || 1, up = q * 0.86, u = [(k[0] - a[0]) / q, (k[1] - a[1]) / q], s = d < 0 ? -1 : 1, W = 9.4, p: P[] = [], n = 60;
  const put = (B: P[], m2: number) => { for (let i = p.length ? 1 : 0; i <= m2; i++) { const t = i / m2, m = 1 - t; p.push([0, 1].map((h) => m ** 3 * B[0][h] + 3 * m * m * t * B[1][h] + 3 * m * t * t * B[2][h] + t ** 3 * B[3][h]) as unknown as P); } }, top: P = [a[0] + u[0] * up, a[1] + u[1] * up], bend: P = [a[0] + u[0] * 6, a[1] + u[1] * 6];
  put([top, [top[0] + (bend[0] - top[0]) / 3, top[1] + (bend[1] - top[1]) / 3], [top[0] + (bend[0] - top[0]) * 0.67, top[1] + (bend[1] - top[1]) * 0.67], bend], 30); put([bend, [bend[0] - u[0] * 7, bend[1] - u[1] * 7], [x + s * 1, y - 4.2], [x + s * 11.5, y - 3.9]], 30);
  const wide = (i: number) => W * (1 - 0.24 * Math.max(0, (i - 42) / 18)), seg = (from: number, to: number, o: number, col: string) => { for (let i = from; i < to; i++) { c.beginPath(); c.moveTo(...(p[i] as [number, number])); const e = p[Math.min(n, i + 1)]; c.lineTo(...(e as [number, number])); c.lineCap = "butt"; c.lineWidth = wide(i) + o; c.strokeStyle = col; c.stroke(); if (i > 28) dot(c, ...(p[i] as [number, number]), (wide(i) + o) / 2, col); } };
  const dist = [0]; for (let i = 1; i <= n; i++) dist.push(dist[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const T = dist[n], bands = 11;
  seg(0, n, 5.6, INK); dot(c, ...(p[n] as [number, number]), wide(n) / 2 + 2.8, INK); seg(0, n, 0, SOCK[1]); dot(c, ...(p[n] as [number, number]), wide(n) / 2, SOCK[1]);
  // stripes as short cross pieces, so that they stay level round the bend
  for (let b = 0; b < bands; b += 2) { const f = dist.findIndex((l) => l >= T * b / bands), g = dist.findIndex((l) => l >= T * (b + 1) / bands - 0.01); c.beginPath(); for (let i = f; i <= g; i++) { if (i === f) c.moveTo(...(p[i] as [number, number])); else c.lineTo(...(p[i] as [number, number])); } c.lineCap = "butt"; c.lineJoin = "round"; c.lineWidth = wide(f); c.strokeStyle = SOCK[0]; c.stroke(); }
};
/** a shoe that hangs by its heel from 0,0, toe down; m = 1 or -1: to which side its sole looks */
export const hungShoe = (c: Ctx, m: number) => { const q = (a: number, b: number): P => [-m * (b + 7), a]; shape(c, [q(-2, 1), q(-3, -12), q(3, -15), q(9, -11.5), q(15, -10), q(24, -9), q(30, -4.5), q(30.5, 1)], "#8A512B", 3); shape(c, [q(0, -13.6), q(5, -12.6), q(3, -9.5), q(-0.5, -10)], "#3A2114", 1.6);
  stroke(c, [q(-2.5, 2.2), q(8, 2), q(15, 1.4), q(31, 2.2)], 4.6, "#24130C"); stroke(c, [q(7.2, 2.2), q(-0.5, 2.6)], 2, "#6B3A20"); for (const l of [9.5, 13, 16.5]) stroke(c, [q(l, -11), q(l + 1.4, -6.4)], 1.7, "#F2E3C4"); stroke(c, [q(23, -6.4), q(27.4, -3.6)], 1.8, "rgba(255,226,190,.75)"); };
export const shoe = (c: Ctx, x: number, y: number, d: number, col = "#8A512B") => foot(c, x, y, d, col);
const foot = (c: Ctx, x: number, y: number, d: number, col: string) => {
  const w = 10 + Math.abs(d) * 5, x0 = x + d * 7, p: P[] = [[x0 - w, y - 1.5], [x0 - w * 0.92, y - 9], [x0 - d * w * 0.35, y - 14.5], [x0 + w * 0.92, y - 9], [x0 + w, y - 1.5], [x0, y - 0.4]];
  shape(c, p, col, 3.2); stroke(c, [[x0 - w + 1, y - 2.6], [x0, y - 1.4], [x0 + w - 1, y - 2.6]], 3, "#3A2114"); stroke(c, [[x0 - w * 0.55, y - 9.4], [x0 - w * 0.1, y - 11]], 1.8, "rgba(255,226,190,.65)"); stroke(c, [[x0 + d * 3 - 3, y - 10.6], [x0 + d * 3 + 3, y - 9.8]], 1.4, "#3A2114");
};

export const headPath = (b: Body): P[] => { const p: P[] = [], n = 28, q = 2 + (b.sq ?? 0) * 2; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, C = Math.cos(a), S = Math.sin(a), r = 1 / (Math.abs(C) ** q + Math.abs(S) ** q) ** (1 / q), y = r * S; p.push([b.rx * r * C * (1 + (b.jaw ?? 0) * y), b.ry * y]); } return p; };

const face = (h: Head, w: Who) => {
  const { c, f, e, t, rx, ry } = h, sx = t * rx * 0.34, look = e.look ?? [0, 0], ey = (f.eye.y ?? -1), S = f.eye.s;
  const side = (k: number) => ({ x: sx + k * f.eye.sep * rx * (1 - Math.max(0, k * t) * 0.24), q: 1 - Math.max(0, k * t) * 0.16 });
  if (f.wrinkle) { c.save(); c.globalAlpha = f.wrinkle; for (const k of [-1, 1]) { const { x } = side(k); stroke(c, [[x + k * 13 * S, ey + 1], [x + k * 17 * S, ey - 2]], 1.5); stroke(c, [[x + k * 13 * S, ey + 5], [x + k * 17 * S, ey + 6]], 1.5); stroke(c, [[x - 5, ey + 13 * S], [x + 1, ey + 14.6 * S], [x + 6, ey + 13 * S]], 1.4); } c.restore(); }
  if (f.freckles) for (const k of [-1, 1]) for (const [a, b] of [[0, 0], [5, 3], [-5, 3.4], [1, 6]]) dot(c, side(k).x + k * 5 + a, ey + 14 + b, 1.15, "#C98A62");
  for (const k of [-1, 1]) {
    const { x, q } = side(k), a = 4.9 * S * q, b = 6.6 * S * (f.eye.tall ?? 1);
    if (e.wink === k) { stroke(c, [[x - 8 * S * q, ey + 3], [x, ey - 3 * S], [x + 8 * S * q, ey + 3]], 3.3); } else
    if (e.eye === "dot" || e.eye === "half") {
      const px = x + look[0] * 3.4, py = ey + look[1] * 3, half = e.eye === "half"; c.save(); if (half) { c.beginPath(); c.rect(x - 16, py - b * 0.2, 32, 30); c.clip(); } oval(c, px, py, a, b, INK); oval(c, px - a * 0.32, py - b * 0.36, a * 0.34, b * 0.27, "#FFFFFF"); dot(c, px + a * 0.36, py + b * 0.4, a * 0.16, "rgba(255,255,255,.7)"); c.restore();
      if (half) { stroke(c, [[x - a * 1.75, py - b * 0.12], [x, py - b * 0.3], [x + a * 1.75, py - b * 0.12]], 2.7); }
      else if (f.eye.lid !== false) stroke(c, [[x - a * 1.5, ey - b * 0.72 + (k > 0 ? 0 : 1)], [x, ey - b * 1.12], [x + a * 1.5, ey - b * 0.72 + (k > 0 ? 1 : 0)]], 2.3);
    }
    if (e.eye === "wide") { oval(c, x, ey - 1, 11.2 * S * q, 12.4 * S, "#FFFFFF", 2.7); dot(c, x + look[0] * 4, ey - 1 + look[1] * 4, 3.7 * S, INK); dot(c, x + look[0] * 4 - 1.2, ey - 2.2 + look[1] * 4, 1.1 * S, "#FFFFFF"); }
    if (e.eye === "closed") stroke(c, [[x - 8 * S * q, ey], [x, ey + 4.6 * S], [x + 8 * S * q, ey]], 3);
    if (e.eye === "happy") stroke(c, [[x - 8 * S * q, ey + 3], [x, ey - 5 * S], [x + 8 * S * q, ey + 3]], 3.3);
    if (e.eye === "squint") { stroke(c, [[x + k * 8 * S, ey - 5], [x - k * 5 * S, ey, 1], [x + k * 8 * S, ey + 5]], 3); }
    if (f.eye.lash) { const y0 = e.eye === "closed" ? ey + 1 : e.eye === "wide" ? ey - 7 * S : e.eye === "happy" ? ey + 1 : ey - b * 0.7, o = e.eye === "wide" ? 9 * S * q : 7 * S * q, d = e.eye === "closed" ? 1 : -1; for (const [i, l] of [[0, 5], [1, 4.4]]) stroke(c, [[x + k * (o - i * 3), y0 + d * i * 2.6], [x + k * (o - i * 3 + l * (1 - i * 0.35)), y0 + d * (i * 2.6 + l * (0.55 + i * 0.4))]], 2); }
    const bw = f.brow.w * 10.5 * q, r = (f.brow.round ?? 1.6) * (e.brow[0] < -3 ? 0.35 : 1), hi = Math.min(e.brow[0] * 0.95, e.brow[1] * 0.9 + 1, (e.brow[0] * 0.95 - e.brow[1] * 0.2) * 0.5 - r), by = Math.max(ey + (f.brow.y ?? -17) - e.brow[2] * 0.9 - (e.eye === "wide" ? 3.4 : 0), f.brow.top === undefined ? -99 : f.brow.top - hi);
    stroke(c, [[x - k * bw, by + e.brow[0] * 0.95], [x, by + (e.brow[0] * 0.95 - e.brow[1] * 0.2) * 0.5 - r], [x + k * bw, by + e.brow[1] * 0.9 + 1]], f.brow.th, f.brow.col);
  }
  const mw = (f.mouthW ?? 1), M = e.m ?? 1, my = ry * 0.46 + (f.mouthY ?? 0), mx = sx * 1.12, W = 13 * mw * M, teeth = (y0: number, hh: number, ww: number, rows: number) => { for (let i = -2; i <= 2; i++) stroke(c, [[mx + i * ww * 0.36, y0], [mx + i * ww * 0.35, y0 + hh]], 1.25); if (rows > 1) stroke(c, [[mx - ww, y0 + hh / 2], [mx + ww, y0 + hh / 2]], 1.4); };
  if (e.mouth === "smile") { stroke(c, [[mx - W, my - 2], [mx, my + 5.6], [mx + W, my - 2]], 3); }
  if (e.mouth === "smirk") stroke(c, [[mx - W * 0.7, my + 1.4], [mx + W * 0.2, my + 2.6], [mx + W * 0.95, my - 3.4]], 3);
  if (e.mouth === "flat") stroke(c, [[mx - W * 0.7, my + 1], [mx, my + 0.4], [mx + W * 0.7, my + 1]], 3);
  if (e.mouth === "frown") stroke(c, [[mx - W * 0.8, my + 5], [mx, my - 1.6], [mx + W * 0.8, my + 5]], 3);
  if (e.mouth === "pout") stroke(c, [[mx - W * 0.5, my + 3], [mx, my], [mx + W * 0.5, my + 3]], 3);
  if (e.mouth === "wobble") stroke(c, [[mx - W, my + 3], [mx - W * 0.6, my - 0.6], [mx - W * 0.2, my + 3], [mx + W * 0.2, my - 0.6], [mx + W * 0.6, my + 3], [mx + W, my]], 2.8);
  if (e.mouth === "o") oval(c, mx, my + 2, W * 0.42, W * 0.5, "#4A1D26", 2.7);
  if (e.mouth === "gasp") { oval(c, mx, my + 4, W * 0.68, W * 0.98, "#4A1D26", 2.9); c.save(); c.beginPath(); c.ellipse(mx, my + 4, W * 0.68 - 1.3, W * 0.98 - 1.3, 0, 0, 7); c.clip(); oval(c, mx, my + 4 + W * 0.86, W * 0.6, W * 0.42, "#D9707C"); c.fillStyle = "#FFFFFF"; c.fillRect(mx - W, my + 4 - W, W * 2, W * 0.27); c.restore(); }
  if (e.mouth === "clench") { const hh = 11 * M; rrect(c, mx - W, my - 4, W * 2, hh, 4.6, "#FFFFFF", 2.8); teeth(my - 4, hh, W, 2); }
  if (e.mouth === "grin") { const p: P[] = [[mx - W, my - 4, 1], [mx, my - 1.4], [mx + W, my - 4, 1], [mx + W * 0.62, my + 7 * M], [mx, my + 10.5 * M], [mx - W * 0.62, my + 7 * M]]; shape(c, p, "#FFFFFF"); c.save(); c.beginPath(); curve(c, p, true); c.clip(); teeth(my - 5, 18, W, 1); c.restore(); shape(c, p, null, 2.9); }
  if (e.mouth === "laugh") { const p: P[] = [[mx - W, my - 5, 1], [mx, my - 3], [mx + W, my - 5, 1], [mx + W * 0.72, my + 9 * M], [mx, my + 15 * M], [mx - W * 0.72, my + 9 * M]]; shape(c, p, "#4A1D26"); c.save(); c.beginPath(); curve(c, p, true); c.clip(); oval(c, mx, my + 16 * M, W * 0.62, 8 * M, "#D9707C"); c.fillStyle = "#FFFFFF"; c.fillRect(mx - W - 2, my - 8, W * 2 + 4, 9.4); c.restore(); shape(c, p, null, 2.9); }
  const drop = (x: number, y: number, s: number, col = "#8FD0F4") => { shape(c, [[x, y - 7 * s, 1], [x + 3.7 * s, y], [x, y + 4 * s], [x - 3.7 * s, y]], col, 1.7); dot(c, x - 1.1 * s, y + 0.4 * s, 0.9 * s, "#FFFFFF"); };
  if (e.tears) for (const k of [-1, 1]) { const x = side(k).x + k * 6.4 * S; drop(x, ey + 14, 0.95); }
  if (e.sweat) for (let i = 0; i < e.sweat; i++) { const k = (t > 0 ? -1 : 1) * (i ? -1 : 1); drop(sx * 0.4 + k * rx * 0.78, ey - 1 + i * 3, 0.95); }
};

/** locks that stand up in the wind of the fall, the colours of his own hair; the roots are hidden by the hair itself */
const blown = (c: Ctx, k: number, ph: number) => { const L = [[-45, 22, 10, 0], [-33, 36, 11.5, 1.1], [-18, 46, 12.5, 2.3], [-2, 52, 13, 3.1], [15, 47, 12.5, 4.2], [31, 38, 11.5, 5], [44, 24, 10, 6.1]], N = 12, at = (l: number[], t: number, d = 0): [number, number] => [l[0] + d * (1 - 0.6 * t) + l[0] * 0.1 * t + t * k * (5.5 * Math.sin(ph + l[3] - t * 3.2) + 3.4 * Math.sin(t * 7 + l[3])), -36 - 15 * (1 - (l[0] / 50) ** 2) - l[1] * k * t], body = (w: number, col: (t: number) => string) => { for (let i = 0; i < N; i++) for (const l of L) { const a = at(l, i / N), b = at(l, (i + 1) / N); c.lineCap = "round"; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineWidth = 2 * l[2] * (1 - 0.62 * ((i + 0.5) / N) ** 1.5) + w; c.strokeStyle = col(i / N); c.stroke(); } };
  body(8.4, () => INK); body(0, (t) => t < 0.35 ? "#E9B64A" : t < 0.7 ? "#F1C763" : "#F8D67C"); for (const l of L) for (const [d, col, w] of [[-4, "#FFF3BE", 2.6], [1, "#94611C", 2], [5.5, "#C98F30", 1.8]] as const) { const p: P[] = []; for (let i = 0; i <= 8; i++) p.push(at(l, i / 8 * 0.86, d)); stroke(c, p, w, col); } };

/** draws one person; returns where the hands and the head are, and how far a hand missed its aim (must be 0) */
export const person = (c: Ctx, w: Who, p: Pose): Report => {
  const b = w.body, t = p.turn ?? 0, g = new G(c, b, t), L = b.limb ?? 1, hx = p.hip?.[0] ?? 0, hipX = Math.min(b.B * 0.42, 17), wide = Math.max(Math.abs((p.fR?.[0] ?? -hipX - 5) - hx + hipX), Math.abs((p.fL?.[0] ?? hipX + 5) - hx - hipX)) + 4, st = Math.sqrt((b.leg * 0.99) ** 2 - wide * wide), hy = -(p.hip?.[1] ?? st), lean = p.lean ?? 0, rep: Report = { over: 0, hands: [], head: [0, 0, 0, 0] };
  const rot = (x: number, y: number): [number, number] => [hx + x * Math.cos(lean) - y * Math.sin(lean), hy + x * Math.sin(lean) + y * Math.cos(lean)];
  const head: Head = { c, t, rx: b.rx, ry: b.ry, f: w.face, e: p.e }, hyy = -b.H - b.ry * 0.84 + (p.nod ?? 0), inHead = (fn: () => void) => { c.save(); c.translate(t * 3, hyy + b.ry * 0.84); c.rotate(p.tilt ?? 0); c.translate(0, -b.ry * 0.84); fn(); c.restore(); };
  const sh = (k: number): P => { const [x, y] = [k * (g.hw(0.25 * b.H / g.L) - 4.5), -b.H * 0.76]; return [x, y]; };
  const arm = (a: Arm, k: number) => { const J = p.j?.arms?.[k < 0 ? 0 : 1]; if (J) { const q = rot(...(sh(k) as [number, number])); c.save(); c.rotate(-lean); c.translate(-hx, -hy); limb(c, q, J.e, J.h, LIMB * L, b.cloth); cuff(c, J.e, J.h); hand(c, J.h[0], J.h[1]); c.restore(); rep.hands[k < 0 ? 0 : 1] = [J.h[0], J.h[1]]; return; } const s = sh(k), r = bend(s, [a.h[0], a.h[1]], b.arm / 2, b.arm / 2, -k * (a.b ?? 1)); rep.over = Math.max(rep.over, r.over); rep.hands[k < 0 ? 0 : 1] = rot(r.h[0], r.h[1]); limb(c, s, r.e, r.h, LIMB * L, b.cloth); cuff(c, r.e, r.h); hand(c, r.h[0], r.h[1]); };
  const body = (fn: () => void) => { c.save(); c.translate(hx, hy); c.rotate(lean); fn(); c.restore(); };
  // far things first
  body(() => { if (w.back) inHead(() => w.back!(head)); if (p.R.z === -1 || p.j?.arms?.[0]?.behind) arm(p.R, -1); if (p.L.z === -1 || p.j?.arms?.[1]?.behind) arm(p.L, 1); });
  const J = p.j?.legs, legs3 = () => { for (const i of J![0].z < J![1].z ? [0, 1] : [1, 0]) { const l = J![i], k = i ? 1 : -1; limb(c, rot(k * hipX, -6), l.k, l.a, LIMB * 1.06 * L, b.cloth); if (p.sock?.[i]) sock(c, l.a[0], l.a[1] + 8, l.toe, l.k); else foot(c, l.a[0], l.a[1] + 8, l.toe, b.shoe); } };
  if (J) { if (!p.j!.legsOver) legs3(); } else if (p.legs !== false) for (const k of [-1, 1]) {
    const f = (k < 0 ? p.fR : p.fL) ?? [k * (hipX + 5), 0, k], s: P = rot(k * hipX, -6) as unknown as P, an: P = [f[0], -f[1] - 8], r = bend(s, an, (b.leg - 8) / 2 + 3, (b.leg - 8) / 2 + 3, (k < 0 ? p.kR : p.kL) ?? k * -1);
    rep.over = Math.max(rep.over, r.over); limb(c, s, r.e, r.h, LIMB * 1.06 * L, b.cloth); foot(c, r.h[0], r.h[1] + 8, f[2] ?? k, b.shoe);
  }
  body(() => {
    const o = g.outline(); c.save(); c.beginPath(); curve(c, o, true); c.clip(); w.wear(g); if (p.tie) { g.poly([[-0.17, 0.23, 1], [0.17, 0.23, 1], [0.21, 0.55], [0.07, 0.68], [-0.07, 0.68], [-0.21, 0.55]], "#FFFFFF", 0); g.button(0, 0.36, 1.5, "#E8E4EE"); g.button(0, 0.54, 1.5, "#E8E4EE"); }
    // light from the upper left, the shadow of the head on the chest
    const m = Math.max(b.W, b.B, b.hem?.w ?? 0) + (b.belly ?? 0), q = c.createLinearGradient(-m, 0, m, 0); q.addColorStop(0, "rgba(255,248,232,.16)"); q.addColorStop(0.35, "rgba(255,248,232,0)"); q.addColorStop(0.62, "rgba(28,14,44,0)"); q.addColorStop(1, "rgba(28,14,44,.4)"); c.fillStyle = q; c.fillRect(-140, -b.H - 10, 280, g.L + 40);
    const s = c.createLinearGradient(0, -b.H + b.ry * 0.2, 0, -b.H + b.ry * 0.2 + 26); s.addColorStop(0, "rgba(24,12,36,.42)"); s.addColorStop(1, "rgba(24,12,36,0)"); c.fillStyle = s; c.fillRect(-140, -b.H - 10, 280, b.ry * 0.2 + 40);
    c.restore(); shape(c, o, null, 4.4); w.over?.(g);
    if (J && p.j!.legsOver) { c.save(); c.rotate(-lean); c.translate(-hx, -hy); legs3(); c.restore(); }
    for (const k of p.first === "L" ? [1, -1] : [-1, 1]) { const a = k < 0 ? p.R : p.L; if (a.z !== -1 && !p.top?.[k < 0 ? 0 : 1] && !p.j?.arms?.[k < 0 ? 0 : 1]?.behind) arm(a, k); }
    p.tie?.(c);
    inHead(() => {
      if (p.blow && p.blow[0] > 0.02) blown(c, p.blow[0], p.blow[1]);
      const hp = headPath(b), gr = c.createRadialGradient(-b.rx * 0.25, -b.ry * 0.2, b.rx * 0.5, 0, 0, b.rx * 1.12); gr.addColorStop(0, "#FFFFFF"); gr.addColorStop(0.72, "#FAF8FC"); gr.addColorStop(1, "#DAD3E6"); shape(c, hp, gr, 4.8);
      w.skin?.(head); face(head, w); w.front?.(head);
    });
    p.prop?.(c); 
    for (const k of [-1, 1]) if (p.top?.[k < 0 ? 0 : 1]) arm(k < 0 ? p.R : p.L, k);
    if (p.finger) { // hand and finger are one piece: one outline round both, a soft short finger with a round tip
      const [i, x, y] = p.finger, a = (i ? p.L : p.R).h, piece = (o: number, col: string) => { for (let q = 0; q <= 60; q++) { const t = q / 60, r = 3.3 + 1.1 * Math.max(0, 1 - Math.max(0, t - 0.2) / 0.16); dot(c, a[0] + (x - a[0]) * t, a[1] + (y - a[1]) * t, r + o, col); } dot(c, a[0], a[1], HAND - 1.6 + o, col); }; piece(3.2, INK); piece(0, "#FCFAFD"); }
  });
  const hh = rot(t * 3, hyy); rep.head = [hh[0], hh[1], b.rx, b.ry]; return rep;
};
