// Yamaguchi short · THE FILM: short acts for many people. `act` puts somebody on a spot and lets them breathe, `walk` lets them go on planted feet,
// `film` strings shots together (cuts on frames of the narration), `hold` puts a thing between two hands.
import * as THREE from "three";
import type { Pose3 } from "../../../kit/character/skeleton";
import { E, type Expr, type Extras, type Member, type Prop } from "./chars";
import { body, bump, headM, mix, mixF, mixV, ramp, stance, steps, type Foot, type Gait, type HandAt, type V3 } from "./move";
import { side } from "./rig";
import type { Actor, Cam } from "./stage";
import type { Feet, Hooks, Shot, Take } from "./take";
export type Who = { a: Actor; ft: Feet; p: Pose3; /** hands and head in metres */ R: V3; L: V3; head: V3 };
export type Act = { m: Member; x: number; z: number; y?: number; g: number; R?: HandAt; L?: HandAt; fwd?: number; sd?: number; up?: number; curl?: number; feet?: { R: Foot; L: Foot }; air?: { R?: boolean; L?: boolean }; eR?: V3; eL?: V3; /** which way the knees point: outwards, up, forwards */ kneeR?: V3; kneeL?: V3; /** head beside the lens (rad) */ look?: number; tilt?: number; ex?: Expr; seed?: number; props?: Prop[]; over?: Extras; /** how much they breathe and sway (1) */ alive?: number; open?: number };
const m3 = (p: V3): V3 => [p[0] / 2, p[1] / 2, p[2] / 2];
/** the arm hanging at the side of this body */
export const rest = (m: Member, k = 0): V3 => [Math.max(0.53 * m.body.w + 0.22, side(m.body, 0.34) + 0.2, side(m.body, 0.12) + 0.2) + 0.04 * k, 0.12, 0.16 + 0.05 * k];
export const act = (c: Cam, f: number, o: Act): Who => { const y = o.y ?? 0, s = o.seed ?? 0, k = o.alive ?? 1, br = Math.sin(f / 9 + s * 1.7) * k, at: V3 = [o.x * 2, y * 2, o.z * 2], az = Math.atan2(c.pos[0] - o.x, c.pos[2] - o.z), feet = o.feet ?? stance(o.m, at, o.g, { open: o.open });
  const p = body({ m: o.m, at, g: o.g, feet, air: o.air, up: (o.up ?? -0.02) + 0.008 * br, fwd: (o.fwd ?? 0) + 0.008 * Math.sin(f / 11 + s) * k, sd: (o.sd ?? 0) + 0.014 * Math.sin(f / 17 + s * 2.3) * k, curl: o.curl, R: o.R ?? { b: rest(o.m, br) }, L: o.L ?? { b: rest(o.m, -br) }, eR: o.eR ?? [0.8, -0.3, -0.5], eL: o.eL ?? [0.8, -0.3, -0.5], kneeR: o.kneeR, kneeL: o.kneeL, head: { turn: az + (o.look ?? 0), tilt: (o.tilt ?? 0) + 0.02 * Math.sin(f / 13 + s * 2) * k } });
  return { a: { m: o.m, faceCam: false, pose: p, over: { seed: s, ex: o.ex ?? E.calm, props: o.props, ...o.over } }, ft: { m: o.m, x: o.x, z: o.z, y }, p, R: m3(p.handR), L: m3(p.handL), head: headM(o.m, p) }; };
/** walking: `from` = start (m), g = heading, v = metres a second, t0 = phase; stops softly when `stop` (frame) is given */
export type Walk = Omit<Act, "x" | "z" | "feet" | "air"> & { from: [number, number]; v: number; step?: number; start?: number; stop?: number; first?: number; /** swinging arms (rad-ish) */ swing?: number; keepR?: boolean; keepL?: boolean };
export const walk = (c: Cam, f: number, o: Walk): Who => { const b = o.m.body, vD = (o.v * 2) / 30, y = o.y ?? 0, F: V3 = [Math.sin(o.g), 0, Math.cos(o.g)], T = 10, S0 = o.start ?? -99, way0 = (q: number) => { if (o.stop === undefined || q < o.stop - T) return vD * q; const e = Math.min(1, (q - o.stop + T) / T); return vD * (o.stop - T + T * (e - (e * e) / 2)); }, way = (q: number) => { if (o.start === undefined) return way0(q); const u = q - S0; return u <= 0 ? 0 : u < 8 ? (vD * u * u) / 16 : way0(q) - vD * (S0 + 4); }, s = way(f), G: Gait = { o: [o.from[0] * 2, y * 2, o.from[1] * 2], g: o.g, step: o.step ?? 0.95 * b.leg + 0.12, down: 1.08, lift: 0.13 * b.leg, kick: 0.18, wide: 0.1 * b.w + 0.05, first: o.first ?? 0 }, st = steps(G, s), x = G.o[0] + F[0] * s, z = G.o[2] + F[2] * s;
  const end = o.stop === undefined ? 0 : ramp(f, o.stop - 5, o.stop + 6), fin = stance(o.m, [G.o[0] + F[0] * way(1e6), y * 2, G.o[2] + F[2] * way(1e6)], o.g), feet = end > 0 ? { R: { t: mixV(st.R.t, fin.R.t, ramp(f, o.stop! - 5, o.stop! + 2)), h: mix(st.R.h, fin.R.h, end), p: st.R.p * (1 - end) }, L: { t: mixV(st.L.t, fin.L.t, ramp(f, o.stop! - 2, o.stop! + 6)), h: mix(st.L.h, fin.L.h, end), p: st.L.p * (1 - end) } } : o.start !== undefined && f < S0 + 9 ? (() => { const a = stance(o.m, G.o, o.g), k = ramp(f, S0, S0 + 7); return { R: mixF(a.R, st.R, k, 0.03), L: mixF(a.L, st.L, k, 0.03) }; })() : st;
  const ph = Math.sin(Math.PI * (st.u - 0.5)) * (o.first ? -1 : 1) * (1 - end) * (o.start === undefined ? 1 : ramp(f, S0 + 2, S0 + 10)), sw = (o.swing ?? 0.34) * ph, r = rest(o.m), arm = (sd: 1 | -1): V3 => [r[0], r[1] + 0.05 * Math.abs(sw), r[2] - sd * sw];
  const w = act(c, f, { ...o, x: x / 2, z: z / 2, g: o.g + 0.06 * ph, feet, air: { R: st.R.t[1] > y * 2 + 0.005 || st.R.p > 0.8, L: st.L.t[1] > y * 2 + 0.005 || st.L.p > 0.8 }, up: (o.up ?? -0.02) - 0.03 - 0.03 * Math.cos(2 * Math.PI * (st.u - 0.1)) * (1 - end), sd: (o.sd ?? 0) + 0.03 * ph, fwd: (o.fwd ?? 0.03), R: o.R ?? { b: arm(1) }, L: o.L ?? { b: arm(-1) } }); return w; };
export type Cut = { from: number; to: number; play: (t: number, f: number, h?: Hooks) => Shot };
const none = () => undefined;
/** the shots of one place; `use` = the takes of the tests: their things are only seen in their own shots */
export const film = (cuts: Cut[], set?: Take["set"]): Take & { cuts: Cut[] } => ({ cuts, frames: cuts[cuts.length - 1].to, set, play: (f, h) => { const c = cuts.find((q) => f < q.to) ?? cuts[cuts.length - 1]; void none; return c.play(f - c.from, f, h); } });
/** everybody of a shot */
export const crowd = (cam: Cam, l: Who[], o: Partial<Shot> = {}): Shot => ({ cam, cast: l.map((w) => w.a), feet: l.map((w) => w.ft), minFace: 0.012, ...o });
/** a flat thing (paper) held in two hands: its lower corners in the hands, leaning a little back, facing where `n` points */
export const hold = (o: THREE.Object3D, R: V3, L: V3, h: number, back = 0.12, lift = 0) => { const r = new THREE.Vector3(...R), l = new THREE.Vector3(...L), x = l.clone().sub(r).normalize(), up = new THREE.Vector3(0, 1, 0).addScaledVector(x, -x.y).normalize(), z = new THREE.Vector3().crossVectors(x, up).normalize(), u = up.multiplyScalar(Math.cos(back)).addScaledVector(z, -Math.sin(back)), n = new THREE.Vector3().crossVectors(x, u); o.position.copy(r).add(l).multiplyScalar(0.5).addScaledVector(u, h / 2 + lift).addScaledVector(n, 0.03); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, u, n)); o.visible = true; return { x, u, n }; };
/** camera path between two cameras */
export const glide = (t: number, a: Cam, b: Cam): Cam => ({ ...a, pos: mixV(a.pos, b.pos, t), target: mixV(a.target, b.target, t), fov: mix(a.fov, b.fov, t), roll: mix(a.roll ?? 0, b.roll ?? 0, t) });
/** a short knock (stamp, door): the picture jumps and calms */
export const knock = (c: Cam, t: number, k = 0.02): Cam => { if (t < 0 || t > 12) return c; const e = k * Math.exp(-t / 2.6) * Math.cos(t * 2.1); return { ...c, target: [c.target[0], c.target[1] + e, c.target[2]], roll: (c.roll ?? 0) + e * 14 }; };
