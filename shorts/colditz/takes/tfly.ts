// Colditz short · TEST d: the take-off of the year 2000. 1: the rope on the grass gets tight, right in front of the nose. 2: the glider runs over the grass past the crowd and lifts off. 3: old Bill watches it climb.
// The flight is worked out once, frame by frame (`FL`): speed, way, height, pitch. The rope always runs from the hook of the glider to the drum of the winch, so it can never come loose.
import * as THREE from "three";
import { BILL_OLD, BUILDER, PILOT } from "../cast";
import { cam } from "../lib/act";
import { E } from "../lib/chars";
import { bump, clamp, mix, mixV, ramp, tr, tv } from "../lib/move";
import { wingAt } from "../lib/glider";
import { crowdAt, fieldY, TR } from "../lib/onlookers";
import { act, crowd, glide, type Who } from "../lib/play";
import type { Cam } from "../lib/stage";
import type { Take } from "../lib/take";
import { hipOf, side } from "../lib/rig";
import type { V3 } from "../../../kit/character/skeleton";
export const CUT2 = 54, CUT3 = 134, FLY_N = 240;
export const WAY = { x: -1.5, z: -7.0, r: Math.PI / 2 }, WINCH: V3 = [82, 0.95, -7.0], REST = -0.0857, HOOK: V3 = [0, 0.52, 2.05];
const GO = 42, TAU = 0.35, ACC = 4.3, UP = 2.15;
export type Fly = { x: number; y: number; pitch: number; roll: number; v: number; s: number };
/** the whole flight; t = seconds since the rope begins to pull */
const FL: Fly[] = (() => { const l: Fly[] = []; let x = 0, y = 0, s = 0; const N = 8, dt = 1 / 30 / N; for (let f = 0; f <= FLY_N; f++) { const t = Math.max(0, (f - GO) / 30), v = Math.min(12.2, ACC * (t - TAU * (1 - Math.exp(-t / TAU)))), k = clamp((t - UP) / 1.9), g = 0.36 * k * k * (3 - 2 * k), rise = clamp((v - 2.6) / 3.2), lv = rise * rise * (3 - 2 * rise), r0 = clamp((t - UP + 0.35) / 0.9), rot = r0 * r0 * (3 - 2 * r0);
  l.push({ x, y, s, v, pitch: mix(REST, 0.012, lv) - 0.045 * rot - 0.8 * g, roll: 0.012 * Math.sin(t * 3.1) * clamp(t) + 0.02 * Math.sin(t * 1.7 + 1) * k }); for (let i = 0; i < N; i++) { x += v * Math.cos(g) * dt; s += v * dt; y += v * Math.sin(g) * dt; } } return l; })();
export const flyAt = (f: number): Fly => FL[Math.max(0, Math.min(FLY_N, Math.round(f)))];
const Mx = new THREE.Matrix4(), Px = new THREE.Matrix4();
/** a point of the glider (its own metres) in the world */
export const onPlane = (f: number, p: V3): V3 => { const q = flyAt(f); Mx.makeRotationY(WAY.r).setPosition(WAY.x + q.x, fieldY(WAY.x + q.x, WAY.z) + q.y, WAY.z); Px.makeRotationFromEuler(new THREE.Euler(q.pitch, 0, q.roll)); return new THREE.Vector3(...p).applyMatrix4(Px).applyMatrix4(Mx).toArray() as V3; };
/** 1 = the rope lies loose in the grass, 0 = tight as a string */
export const slack = (f: number) => 1 - tr(f, [10, 0], [17, 0.1], [27, 0.72], [33, 0.985], [36, 1], [999, 1]);
/** the rope as a row of points, hook first. Loose: in soft curves on the grass; it is pulled straight from the winch. Tight: a line with a small quiver that dies away */
export const ropeAt = (f: number, n = 90): V3[] => { const a = onPlane(f, HOOK), k = slack(f), q = 0.05 * Math.sin((f - 33) * 1.9) * Math.exp(-Math.max(0, f - 33) / 5) * (f > 30 ? 1 : 0); return Array.from({ length: n + 1 }, (_, i) => { const u = (i / n) ** 2.1, L = WINCH[0] - a[0], d = u * L, x = a[0] + d, line = mix(a[1], WINCH[1], u), g = fieldY(x, WAY.z) + 0.03, drop = Math.min(1, d / 0.9), loose = mix(a[1], g, drop * drop * (3 - 2 * drop)), end = Math.min(1, (L - d) / 3), side = k * (0.42 * Math.sin(d * 1.15 + 0.4) + 0.2 * Math.sin(d * 2.3)) * Math.min(1, d / 1.4) * Math.exp(-d / 14); return [x, mix(line, mix(line, loose, end), k ** 0.75) + q * Math.sin(Math.PI * Math.min(1, d / 5)) * Math.exp(-d / 6), WAY.z + side] as V3; }); };
// ---- cameras ----
const C1 = cam([5.0, 1.36, -6.15], [0.4, 1.12, -6.98], 50), C1b = cam([4.6, 1.33, -6.2], [0.4, 1.14, -6.98], 50);
const cam2 = (f: number): Cam => { const u = ramp(f, CUT2, CUT3), q = flyAt(f), px = WAY.x + q.x, az = mix(0.86, 0.7, u); /* beside the glider, a little ahead of it, with a small lag */ const d = mix(8.3, 9.6, u), off: V3 = [d * Math.sin(az), mix(1.35, 1.2, u) + 1.1 * q.y + 3 * Math.max(0, -0.06 - q.pitch) * u, d * Math.cos(az)], tx = px + mix(0.55, 0.1, u); return cam([tx + off[0], off[1], WAY.z + off[2]], [tx, mix(1.45, 1.75, u) + 0.72 * q.y, WAY.z], 50); };
/** a look from p: yaw (deg, 0 = −z, 90 = +x) and up (deg) */
const look3 = (p: V3, yaw: number, up: number): Cam => { const a = (yaw * Math.PI) / 180; return cam(p, [p[0] + 10 * Math.sin(a), p[1] + 10 * Math.tan((up * Math.PI) / 180), p[2] - 10 * Math.cos(a)], 50); };
export const B3: V3 = [-11.745, 0, -3.906]; const C3 = look3([-14.5, 1.0, -3.0], 77.5, 5), C3b = look3([-14.136, 1.02, -3.175], 79, 6.5);
/** the pilot, strapped to the glider: every point is given in the glider's own metres and carried by `onPlane`, so he can never slip. He sits ON the right cushion (its top is at y 0.546), back against the back rest,
 *  hand on the stick, feet at the pedals; arms and body stay inside the hull, only head and shoulders come over the rim (measured by tools/cockpit_qc.mjs) */
export const SEAT = { x: -0.2, z: 0.745, top: 0.546, floor: 0.365 };
const pilot = (c: Cam, f: number, back = false): Who => { const q = flyAt(f), b = PILOT.body, w = (p: V3): V3 => onPlane(f, p), d = (p: V3): V3 => { const a = w(p); return [a[0] * 2, a[1] * 2, a[2] * 2]; }, legR = clamp(side(b, 0.12) * 0.46 * 0.94, 0.1, 0.215), hip = w([SEAT.x, SEAT.top + legR / 2 - 0.038, SEAT.z]), g = WAY.r, up = -1.0, k = clamp(q.v / 6), az = Math.atan2(c.pos[0] - hip[0], c.pos[2] - hip[2]);
  const o = act(c, f, { m: PILOT, x: hip[0], z: hip[2], y: hip[1] - (hipOf(b) + up) / 2, g: g - 0.12, seed: 4, up, alive: 0.25, fwd: q.pitch * 0.95 + 0.02, sd: -0.052, feet: { R: { t: d([SEAT.x - 0.085, SEAT.floor + 0.05, 1.3]), h: g, p: 0 }, L: { t: d([SEAT.x + 0.085, SEAT.floor + 0.05, 1.3]), h: g, p: 0 } }, R: { m: w([-0.235, 0.83, 0.995]) }, L: { m: w([-0.075, 0.72, 0.98]) }, eR: [0, -1, -0.3], eL: [0, -1, -0.3],
    ex: f < GO - 4 ? E.smile : f < GO + 40 ? { ...E.awe, gaze: [0.2, -0.1] } : E.joy, look: back ? g - az : -0.1, tilt: 0.02 * Math.sin(f * 0.9) * k }); o.a.pose.kneePoleR = o.a.pose.kneePoleL = [Math.sin(g) * 0.3, 1, Math.cos(g) * 0.3]; return o; };
export const tfly: Take = { frames: FLY_N, play: (f) => {
  if (f < CUT2) { const c = glide(ramp(f, 0, CUT2 + 8), C1, C1b); return crowd(c, [pilot(c, f)]); }
  if (f < CUT3) { const c = cam2(f), tip = onPlane(0, wingAt(4.72, 0.35, 1)), up = ramp(f, GO + 8, GO + 26), clap = Math.sin(f / 2.6) * ramp(f, GO + 24, GO + 32);
    const b = act(c, f, { m: BUILDER, x: tip[0] - 0.42, z: tip[2] + 0.1, g: 0.6, seed: 3, ex: f < 84 ? E.joy : E.laugh, up: 0.02 * Math.abs(clap), L: { m: mixV([tip[0] - 0.07, tip[1] - 0.06, tip[2] + 0.06], [tip[0] - 0.24, 1.2 + 0.02 * clap, tip[2] + 0.36], up) }, R: { b: [mix(0.5, 0.2, up) + 0.06 * clap, mix(0.3, 0.74, up), mix(0.3, 0.66, up)] } });
    return crowd(c, [pilot(c, f), b, ...crowdAt(c, f, TR, 1, true)]); }
  // old Bill: he leans on his cane, follows the glider with head and eyes; the free hand goes to his heart; a tear, a smile
  const t = f - CUT3, c = glide(ramp(t, 0, FLY_N - CUT3 + 10), C3, C3b), az = Math.atan2(c.pos[0] - B3[0], c.pos[2] - B3[2]), h = ramp(t, 22, 46), sigh = bump(t, 40, 74);
  const w = act(c, f, { m: BILL_OLD, x: B3[0], z: B3[2], g: az + 0.55, seed: 1, ex: t < 26 ? { ...E.awe, gaze: [0.75, tr(t, [0, -0.35], [26, -0.6])] } : { ...E.moved, gaze: [0.7, tr(t, [26, -0.6], [100, -0.8])] }, look: tr(t, [0, 0.2], [30, 0.32], [100, 0.36]), tilt: tr(t, [0, 0], [50, 0.05], [100, 0.07]), up: 0.03 * sigh - 0.01, fwd: tr(t, [0, 0.04], [44, -0.03]), R: { b: [0.6, 0.08, 0.34] }, L: { b: tv(t, [0, [0.55, 0.5, 0.42]], [22, [0.55, 0.52, 0.42]], [46, [0.12, 0.76, 0.5]], [104, [0.12, 0.78, 0.5]]) }, props: [{ t: "crook", hand: "R", tip: [2 * B3[0] - 0.95, 0.02, 2 * B3[2] + 0.35], dir: -1 }] }); void h;
  return crowd(c, [w, pilot(c, f, true)]); } };
