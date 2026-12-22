// Mitchell short · ACTING: one call puts a character somewhere in metres with ready-made arm poses (shared by the places of scenes 5–13).
import { D_SCALE, type Actor } from "./stage";
import { laughing, seated, stance, type Extras, type Member } from "./chars";
import { headBalls, headOf, type Ball } from "./shot";
import { local, type Face, type Pose3, type V3 } from "../../../kit/character/skeleton";
export const toD = (x: number) => x / D_SCALE, D3 = (p: V3): V3 => [toD(p[0]), toD(p[1]), toD(p[2])];
export const sm = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
export const mixV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export type Arms = "fold" | "rest" | "hips" | "chin" | "neck" | "up" | "wave" | "salute" | "belly" | "cap" | "cheeks";
export type Who = { m: Member; x: number; z: number; /** floor height (m) */ y?: number; turn?: number; sit?: number; seed?: number; arms?: Arms; handR?: V3; handL?: V3; pointR?: V3; pointL?: V3; face: Face; over?: Extras; lean?: number; tilt?: number; amp?: number; bodyCam?: number; /** the head turns this way (rad, like turn); default = the body's turn */ look?: number; weight?: 1 | -1 };
/** hips in D */
const hipsOf = (w: Who): V3 => [toD(w.x), w.sit !== undefined ? toD(w.sit) + 0.04 : toD(w.y ?? 0) + 1.21, toD(w.z)];
export const person = (w: Who, f: number): Actor => { const turn = w.turn ?? 0, h = hipsOf(w), s = w.seed ?? 0, L = (r: number, u: number, k: number) => local(h, turn, r, u, k), b = 0.012 * Math.sin(f / 10 + s * 1.7), wv = Math.sin(f / 3 + s);
  const A: Record<Arms, [V3, V3]> = { fold: [L(-0.16, 0.6 + b, 0.56), L(0.18, 0.5 + b, 0.6)], rest: [L(0.62, 0.12 + b, 0.16), L(-0.62, 0.12 + b, 0.16)], hips: [L(0.66, 0.16 + b, 0.1), L(-0.66, 0.16 + b, 0.1)], chin: [L(0.3, 0.86 + b, 0.55), L(-0.1, 0.42, 0.56)], neck: [L(0.42, 1.02 + b, 0.3), L(-0.5, 0.14, 0.2)], up: [L(0.92, 1.35 + 0.06 * wv, 0.25), L(-0.92, 1.35 - 0.06 * wv, 0.25)], wave: [L(0.95 + 0.12 * wv, 1.35, 0.25), L(-0.62, 0.14, 0.16)], salute: [L(0.62, 1.5, 0.3), L(-0.6, 0.12, 0.14)], belly: [L(0.18, 0.42 + b, 0.52), L(-0.18, 0.42 - b, 0.52)], cap: [L(0.5, 1.2 + b, 0.78), L(-0.5, 1.2 + b, 0.78)], cheeks: [L(0.6, 1.05 + b, 0.4), L(-0.6, 1.05 - b, 0.4)] };
  let [hR, hL] = A[w.arms ?? "rest"]; if (w.handR) hR = D3(w.handR); if (w.handL) hL = D3(w.handL);
  const ln = w.lean ?? 0, lean: [number, number] = [Math.sin(turn) * ln + b, Math.cos(turn) * ln], tilt = w.tilt ?? 0.025 * Math.sin(f / 12 + s * 2);
  const base: Pose3 = w.sit !== undefined ? seated({ at: [h[0], h[2]], turn, seat: toD(w.sit), handR: hR, handL: hL, face: w.face, head: { turn: w.look ?? turn, tilt }, lean }) : stance({ at: [h[0], h[2]], turn, floor: toD(w.y ?? 0), weight: w.weight ?? (s % 2 ? 1 : -1), open: 0.08, lean, handR: [0, 0, 0], handL: [0, 0, 0], handRAt: hR, handLAt: hL, face: w.face, head: { turn: w.look ?? turn, tilt } });
  return { m: w.m, bodyCam: w.bodyCam, pose: w.amp ? laughing(base, f, { phase: s * 3, amp: w.amp, side: s % 2 ? 0.15 : -0.15, fold: 0.06 }) : base, over: { seed: s, pointR: w.pointR && D3(w.pointR), pointL: w.pointL && D3(w.pointL), ...w.over } }; };
/** running on the spot (the ground slides by): arms pump, knees come up */
export const runner = (w: Who, f: number, per = 11): Actor => { const a = person(w, f), g = w.turn ?? 0, p = (f / per) * Math.PI * 2 + (w.seed ?? 0) * 1.3, y0 = toD(w.y ?? 0), h: V3 = [toD(w.x), y0 + 1.16 + 0.09 * Math.abs(Math.sin(p)), toD(w.z)], fl: V3 = [toD(w.x), y0 + 0.034, toD(w.z)];
  const foot = (s: number, q: number) => ({ p: local(fl, g, 0.2 * s, Math.max(0, 0.62 * Math.sin(q)), 0.62 * Math.cos(q) - 0.05), heading: g, toe: Math.sin(q) > 0 ? 0.7 * Math.sin(q) : 0 }), arm = (s: number, q: number) => local(h, g, 0.56 * s, 0.52 + 0.2 * Math.sin(q), 0.3 + 0.42 * Math.sin(q));
  return { ...a, pose: { ...a.pose, hips: h, lean: [Math.sin(g) * 0.2, Math.cos(g) * 0.2], footR: foot(1, p), footL: foot(-1, p + Math.PI), kneePoleR: [Math.sin(g), 0.2, Math.cos(g)], kneePoleL: [Math.sin(g), 0.2, Math.cos(g)], handR: arm(1, p + Math.PI / 2 + Math.PI), handL: arm(-1, p + Math.PI / 2) } }; };
/** alarmed on the spot: both feet flat on the ground side by side, two straight legs of one length; only the arms and the body move; the hand on side `inner` stays on the belly (somebody stands next to him there) */
export const planted = (w: Who, f: number, inner: 1 | -1 = 1): Actor => { const a = person(w, f), g = w.turn ?? 0, p = (f / 11) * Math.PI * 2 + (w.seed ?? 0) * 1.3, y0 = toD(w.y ?? 0), h: V3 = [toD(w.x), y0 + 1.2 + 0.006 * Math.sin(p), toD(w.z)], fl: V3 = [toD(w.x), y0 + 0.034, toD(w.z)];
  const foot = (s: number) => ({ p: local(fl, g, 0.21 * s, 0, 0), heading: g + 0.35 * s, toe: 0 }), arm = (s: number, q: number) => (s === inner ? local(h, g, 0.17 * s, 0.5 + 0.03 * Math.sin(q), 0.56) : local(h, g, 0.58 * s, 0.5 + 0.1 * Math.sin(q), 0.32 + 0.2 * Math.sin(q)));
  return { ...a, pose: { ...a.pose, hips: h, lean: [Math.sin(g) * 0.1, Math.cos(g) * 0.1], footR: foot(1), footL: foot(-1), kneePoleR: [Math.sin(g), 0, Math.cos(g)], kneePoleL: [Math.sin(g), 0, Math.cos(g)], handR: arm(1, p * 0.5), handL: arm(-1, p * 0.5 + Math.PI) } }; };
/** resting head of a character for the camera solver */
export const headAt = (w: Who, cam: V3 = [w.x, (w.y ?? 0) + 1.4, w.z + 4]): V3 => headOf(seated({ at: [toD(w.x), toD(w.z)], turn: w.turn ?? 0, seat: hipsOf(w)[1] - 0.04, handR: [0, 0, 0], handL: [0, 0, 0], face: w.face, lean: [0, 0] }), cam);
/** the whole figure: head, body width and feet (for shots that show the character from head to toe) */
export const full = (w: Who, half = 0.33): Ball[] => { const y = w.y ?? 0, r = [Math.cos(w.turn ?? 0), -Math.sin(w.turn ?? 0)]; return [...balls(w), ...[-1, 1].map((s) => ({ p: [w.x + r[0] * s * half, y + (w.sit !== undefined ? w.sit - y + 0.3 : 0.8), w.z + r[1] * s * half] as V3, r: 0.02 })), { p: [w.x + 0.12 * Math.sin(w.turn ?? 0), y + 0.03, w.z + 0.12 * Math.cos(w.turn ?? 0)], r: 0.03 }]; };
export const balls = (w: Who, tears = false): Ball[] => headBalls(headAt(w), w.m, tears);
