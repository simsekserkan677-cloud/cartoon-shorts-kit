// Colditz short · SCENE 11, the longer flight (user, 25 December 2026). The take-off up to film frame 1959 is test d as approved (takes/tfly.ts, not touched); from there three new shots:
//   s11a the glider climbs, old Bill and three onlookers cannot stand still · s11b close beside it in the air: checks and laughing pilot, "and the plane flies!" · s11c Bill, eyes full, the glider flies into the golden sun.
// Every shot has its own smooth path of the glider (`path`, worked out once in small steps), so nothing trembles. Pure numbers: film_qc.mjs and cockpit_qc.mjs measure them without drawing.
import * as THREE from "three";
import { BILL_OLD, PILOT } from "../cast";
import { GIRL, LANKY, TEEN } from "../crowd";
import { cam } from "../lib/act";
import { E } from "../lib/chars";
import { bump, clamp, mix, mixV, ramp, tr, tv } from "../lib/move";
import { fieldY } from "../lib/onlookers";
import { act, crowd, glide, type Who } from "../lib/play";
import { hipOf, side } from "../lib/rig";
import type { Cam } from "../lib/stage";
import type { Shot } from "../lib/take";
import { T } from "../timing";
import type { V3 } from "../../../kit/character/skeleton";
/** a glider in the air: place (m), heading (0 = +z, PI/2 = +x), nose down +, bank (+ = to its right), way flown */
export type Air = { p: V3; yaw: number; pitch: number; roll: number; s: number };
type Way = { p: V3; yaw: number; v: number; /** climb (rad), nose against the path (rad), bank (rad) at t seconds */ climb: (t: number) => number; nose: number; bank: (t: number) => number; /** does it turn as it banks */ turn?: boolean };
const path = (w: Way, frames: number): ((f: number) => Air) => { const N = 16, dt = 1 / 30 / N, l: Air[] = [], p: V3 = [...w.p]; let yaw = w.yaw, s = 0; for (let f = 0; f <= frames; f++) { const t = f / 30; l.push({ p: [...p], yaw, pitch: -w.climb(t) - w.nose, roll: w.bank(t), s }); for (let i = 0; i < N; i++) { const q = t + i * dt, g = w.climb(q); p[0] += w.v * Math.cos(g) * Math.sin(yaw) * dt; p[2] += w.v * Math.cos(g) * Math.cos(yaw) * dt; p[1] += w.v * Math.sin(g) * dt; s += w.v * dt; if (w.turn) yaw -= ((9.81 * Math.tan(w.bank(q))) / w.v) * dt; } } return (f) => l[Math.round(clamp(f, 0, frames))]; };
const M = new THREE.Matrix4(), P = new THREE.Matrix4();
/** a point of the glider (its own metres) in the world */
export const onAir = (q: Air, a: V3): V3 => { M.makeRotationY(q.yaw).setPosition(...q.p); P.makeRotationFromEuler(new THREE.Euler(q.pitch, 0, q.roll)); return new THREE.Vector3(...a).applyMatrix4(P).applyMatrix4(M).toArray() as V3; };
const sm = (t: number) => { const k = clamp(t); return k * k * (3 - 2 * k); };
export const NA = T.s11b - T.s11a, NB = T.s11c - T.s11b, NC = T.end - T.s11c;
/** direction of the low sun of the last shot: where the light of the airfield comes from, only lower */
export const SUN: V3 = (() => { const h = Math.hypot(0.78, 0.46), e = 0.215; return [(-0.78 / h) * Math.cos(e), Math.sin(e), (0.46 / h) * Math.cos(e)]; })();
const FS: V3 = [SUN[0] / Math.cos(0.215), 0, SUN[2] / Math.cos(0.215)], RS: V3 = [-FS[2], 0, FS[0]];
const WA = path({ p: [5.9, 3.85, -6.55], yaw: Math.PI / 2 + 0.01, v: 12, nose: 0.02, climb: (t) => mix(0.42, 0.68, sm(t / 1.4)), bank: (t) => 0.035 * Math.sin(t * 1.9 + 0.4) }, NA);
const WB = path({ p: [28.2, 13, -12.6], yaw: Math.PI / 2 + 0.25, v: 12.5, nose: 0.0, climb: (t) => 0.05 - 0.05 * sm(t / 1.6), bank: (t) => mix(0.07, 0.3, sm((t - 0.1) / 1.5)), turn: true }, NB);
export const CC: V3 = [6.2, 1.12, -9.6];
const cc = (d: number, r: number, y: number): V3 => [CC[0] + FS[0] * d + RS[0] * r, y, CC[2] + FS[2] * d + RS[2] * r];
const WC = path({ p: cc(24, -2.35, 8.6), yaw: Math.atan2(FS[0], FS[2]) - 0.085, v: 12, nose: -0.05, climb: (t) => mix(0.24, 0.14, sm(t / 2)), bank: (t) => mix(0.16, -0.04, sm(t / 2)) }, NC);
/** the glider at film frame f (new shots only) */
export const airAt = (f: number): Air => (f < T.s11b ? WA(f - T.s11a) : f < T.s11c ? WB(f - T.s11b) : WC(f - T.s11c));
/** the pilot, strapped in exactly as in the approved take (seat, hands and feet in the metres of the glider), he leans with it */
export const SEAT = { x: -0.2, z: 0.745, top: 0.546, floor: 0.365 };
const pilot = (c: Cam, f: number, ex: Parameters<typeof act>[2]["ex"], back = false): Who => { const q = airAt(f), b = PILOT.body, w = (p: V3): V3 => onAir(q, p), d = (p: V3): V3 => { const a = w(p); return [a[0] * 2, a[1] * 2, a[2] * 2]; }, legR = clamp(side(b, 0.12) * 0.46 * 0.94, 0.1, 0.215), hip = w([SEAT.x, SEAT.top + legR / 2 - 0.038, SEAT.z]), g = q.yaw, up = -1.0, az = Math.atan2(c.pos[0] - hip[0], c.pos[2] - hip[2]);
  const o = act(c, f, { m: PILOT, x: hip[0], z: hip[2], y: hip[1] - (hipOf(b) + up) / 2, g: g - 0.12, seed: 4, up, alive: 0.25, fwd: q.pitch * 0.95 + 0.02, sd: q.roll - 0.052, feet: { R: { t: d([SEAT.x - 0.085, SEAT.floor + 0.05, 1.3]), h: g, p: 0 }, L: { t: d([SEAT.x + 0.085, SEAT.floor + 0.05, 1.3]), h: g, p: 0 } }, R: { m: w([-0.235, 0.83, 0.995]) }, L: { m: w([-0.075, 0.72, 0.98]) }, eR: [0, -1, -0.3], eL: [0, -1, -0.3], ex, look: back ? g - az : -0.1, tilt: q.roll * 0.8 });
  o.a.pose.kneePoleR = o.a.pose.kneePoleL = [Math.sin(g) * 0.3, 1, Math.cos(g) * 0.3]; return o; };
/** a look from p: yaw (deg, 0 = −z, 90 = +x) and up (deg) */
const look3 = (p: V3, yaw: number, up: number, fov = 50): Cam => { const a = (yaw * Math.PI) / 180; return cam(p, [p[0] + 10 * Math.sin(a), p[1] + 10 * Math.tan((up * Math.PI) / 180), p[2] - 10 * Math.cos(a)], fov); };
// ---- s11a ----
const A0 = look3([-14.9, 0.98, -2.75], 78.9, 7.0), A1 = look3([-14.76, 0.98, -2.8], 78.9, 8.4), EA: V3 = [-14.5, 0, -2.9];
/** a spot by yaw (deg) and distance (m) from the lens */
const at = (yaw: number, d: number): [number, number] => [EA[0] + d * Math.sin((yaw * Math.PI) / 180), EA[2] - d * Math.cos((yaw * Math.PI) / 180)];
const shotA = (f: number): Shot => { const t = f - T.s11a, c = glide(ramp(t, -8, NA + 6), A0, A1), S = (T0: number, k = 0) => Math.sin((2 * Math.PI * (t + k)) / T0), hop = (T0: number, k = 0) => Math.max(0, S(T0, k));
  const [bx, bz] = at(71.9, 2.95), az = Math.atan2(c.pos[0] - bx, c.pos[2] - bz), up = ramp(t, 4, 18), [gx, gz] = at(87.6, 4.6), [tx, tz] = at(81.2, 6.3), [ux, uz] = at(84.7, 8.6), sky = tr(t, [0, -0.25], [40, -0.8]);
  const bill = act(c, f, { m: BILL_OLD, x: bx, z: bz, g: az + 0.55, seed: 1, ex: t < 14 ? { ...E.awe, gaze: [0.75, sky] } : { ...E.joy, gaze: [0.7, sky] }, look: tr(t, [0, 0.18], [30, 0.32]), tilt: tr(t, [0, 0], [30, 0.06]), up: 0.02 * hop(15) * up - 0.01, fwd: tr(t, [0, 0.05], [22, -0.04]), R: { b: [0.6, 0.08, 0.34] }, L: { b: tv(t, [0, [0.55, 0.5, 0.42]], [6, [0.57, 0.55, 0.44]], [18, [0.24, 0.84, 0.52]], [26, [0.22, 0.6, 0.54]], [34, [0.24, 0.85, 0.52]], [46, [0.22, 0.62, 0.54]]) }, props: [{ t: "crook", hand: "R", tip: [2 * bx - 0.95, 0.02, 2 * bz + 0.35], dir: -1 }] });
  if (bill.a.pose.head) bill.a.pose.head.faceY = tr(t, [0, -0.02], [30, -0.045]);
  const row = (m: typeof GIRL, x: number, z: number, o: Partial<Parameters<typeof act>[2]>) => { const a = Math.atan2(c.pos[0] - x, c.pos[2] - z); return act(c, f, { m, x, z, y: fieldY(x, z), g: a + 0.5, look: 0.25, ...o }); };
  const girl = row(GIRL, gx, gz, { seed: 15, ex: { ...E.joy, gaze: [-0.4, sky] }, look: -0.12, g: Math.atan2(c.pos[0] - gx, c.pos[2] - gz) - 0.35, up: -0.05 + 0.07 * hop(13), R: { b: [0.6, 1.5 + 0.16 * S(13), 0.2] }, L: { b: [0.6, 1.5 + 0.16 * S(13, 2), 0.2] } });
  const teen = row(TEEN, tx, tz, { seed: 17, ex: { ...E.awe, gaze: [0.4, sky] }, look: 0.12, R: { b: [0.13, 0.62, 0.62] }, L: { b: tv(t, [0, [0.17, 0.64, 0.62]], [10, [0.17, 0.64, 0.62]], [22, [0.6, 1.3, 0.4]], [46, [0.62, 1.36, 0.4]]) } });
  const lanky = row(LANKY, ux, uz, { seed: 14, ex: { ...E.joy, gaze: [0.2, sky] }, look: 0, g: Math.atan2(c.pos[0] - ux, c.pos[2] - uz) - 0.3, up: 0.03 * hop(16, 5), R: { b: [0.17 + 0.09 * (0.5 + 0.5 * S(9)), 0.98, 0.7] }, L: { b: [0.17 + 0.09 * (0.5 + 0.5 * S(9)), 1.0, 0.7] } });   // claps: raised hands would seem to hold the rope behind him
  return crowd(c, [bill, girl, teen, lanky, pilot(c, f, E.joy, true)]); };
// ---- s11b: the lens flies along, a little ahead on the right side and a little higher; it comes closer ----
const shotB = (f: number): Shot => { const t = f - T.s11b, u = ramp(t, -10, NB + 4), q = airAt(f), yaw = q.yaw, F: V3 = [Math.sin(yaw), 0, Math.cos(yaw)], R: V3 = [-Math.cos(yaw), 0, Math.sin(yaw)], psi = mix(0.86, 0.66, u), d = mix(11.8, 7.0, u), k = q.p, o: V3 = [k[0] + d * (Math.cos(psi) * F[0] + Math.sin(psi) * R[0]), k[1] + mix(2.0, 2.05, u), k[2] + d * (Math.cos(psi) * F[2] + Math.sin(psi) * R[2])], tg: V3 = [k[0] + F[0] * mix(-0.1, 0.45, u) + R[0] * mix(0.1, 0.2, u), k[1] + mix(0.95, 0.86, u), k[2] + F[2] * mix(-0.1, 0.45, u) + R[2] * mix(0.1, 0.2, u)], c = cam(o, tg, 50);
  return crowd(c, [pilot(c, f, t < 26 ? { ...E.joy } : { ...E.laugh })]); };
// ---- s11c ----
const yawS = (Math.atan2(FS[0], -FS[2]) * 180) / Math.PI - 7, C0 = look3(CC, yawS, 6.0), C1 = look3([CC[0] + FS[0] * 0.42 - RS[0] * 0.1, CC[1] + 0.02, CC[2] + FS[2] * 0.42 - RS[2] * 0.1], yawS, 7.4), B9 = cc(2.95, -0.66, 0);
const shotC = (f: number): Shot => { const t = f - T.s11c, c = glide(sm((t + 6) / (NC + 6)), C0, C1), az = Math.atan2(c.pos[0] - B9[0], c.pos[2] - B9[2]), sigh = bump(t, 12, 50);
  const w = act(c, f, { m: BILL_OLD, x: B9[0], z: B9[2], g: az + 0.5, seed: 1, ex: { ...E.moved, gaze: [tr(t, [0, 0.66], [60, 0.6]), tr(t, [0, -0.62], [60, -0.72])] }, over: { tears: 0.22 }, look: tr(t, [0, 0.24], [40, 0.32]), tilt: tr(t, [0, 0.02], [44, 0.08]), up: 0.03 * sigh - 0.01, fwd: tr(t, [0, 0.0], [44, -0.04]), R: { b: [0.6, 0.08, 0.34] }, L: { b: tv(t, [0, [0.5, 0.52, 0.44]], [6, [0.48, 0.55, 0.46]], [28, [0.12, 0.76, 0.5]], [62, [0.12, 0.78, 0.5]]) }, props: [{ t: "crook", hand: "R", tip: [2 * B9[0] - 0.8 * RS[0] - 0.12 * FS[0], 0.02, 2 * B9[2] - 0.8 * RS[2] - 0.12 * FS[2]], dir: -1 }] });
  if (w.a.pose.head) w.a.pose.head.faceY = tr(t, [0, -0.025], [36, -0.06]);   // he looks up
  return crowd(c, [w, pilot(c, f, E.joy, true)]); };
export const s11new = { frames: T.end - T.s11a, play: (f: number): Shot => (f < T.s11b ? shotA(f) : f < T.s11c ? shotB(f) : shotC(f)) };
void mixV;
