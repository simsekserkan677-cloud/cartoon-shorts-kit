// TESTS · small helpers: a person with the things of the sheets, a face that changes softly, a jump and a landing by numbers.
import type { At } from "../lib/act"; import { carry } from "../lib/carry"; import type { Expr } from "../lib/chars"; import { mix, sm } from "../lib/move"; import type { Foot, V3 } from "../lib/move"; import type { Pose3 } from "../../../kit/character/skeleton";
/** somebody of the cast with the things he carries on the sheets */
export const P = (m: At["m"], x: number, z: number, o: Partial<At> = {}): At => { const c = carry(m); return { m, x, z, ...c, ...o, over: { ...c.over, ...o.over } }; };
/** from one face to the next: brows, look and lids move, mouth and eyes change in the middle */
export const mixEx = (a: Expr, b: Expr, t: number): Expr => { if (t <= 0) return a; if (t >= 1) return b; const s = t < 0.5 ? a : b, n = (x?: number, y?: number) => mix(x ?? 0, y ?? 0, t), g = (e: Expr) => e.gaze ?? [0, 0], w = (e: Expr) => e.brow ?? { ang: 0, h: 0 }; return { eye: s.eye, mouth: s.mouth, gaze: [mix(g(a)[0], g(b)[0], t), mix(g(a)[1], g(b)[1], t)], brow: { ang: mix(w(a).ang, w(b).ang, t), h: mix(w(a).h, w(b).h, t) }, quirk: n(a.quirk, b.quirk), droop: n(a.droop, b.droop), low: n(a.low, b.low), well: n(a.well, b.well) }; };
/** faces along the time: [frame of the change, face]; each change takes `d` frames */
export const faces = (f: number, d: number, ...k: [number, Expr][]): Expr => { let e = k[0][1]; for (let i = 1; i < k.length; i++) { const t = sm((f - k[i][0]) / d); if (t > 0) e = mixEx(k[i - 1][1], k[i][1], t); } return e; };
/** a smooth way with given speeds at both ends (value, change per frame) */
export const herm = (f: number, f0: number, y0: number, v0: number, f1: number, y1: number, v1: number) => { const h = f1 - f0, t = Math.min(1, Math.max(0, (f - f0) / h)), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * v0 + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * h * v1; };
/** the foot of a finished pose, as `body` takes it */
export const footFrom = (p: Pose3["footR"]): Foot => { const k = p.toe ?? 0; return { t: [p.p[0] + Math.sin(p.heading) * 0.27 * Math.cos(k), p.p[1] - 0.034 - 0.27 * Math.max(0, Math.sin(k)), p.p[2] + Math.cos(p.heading) * 0.27 * Math.cos(k)] as V3, h: p.heading, p: k }; };
