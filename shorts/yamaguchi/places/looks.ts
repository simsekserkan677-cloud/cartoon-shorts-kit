// Yamaguchi short · STEP 2: how the places are shown (frame = view), each with somebody of the approved cast in the right size.
import { E } from "../lib/chars";
import { cam, type At } from "../lib/act";
import type { Look } from "../lib/view";
import { BOSS, CLERK, DRAFTSMAN, KEEPER, FARMER, GRANDMA, SCHOOLBOY, TSUTOMU, TSUTOMU_93, TSUTOMU_OFFICE, TSUTOMU_SOOT, WIFE } from "../cast";
import { LANE } from "../lib/bay";
import { F } from "./home";
import { SET } from "./still";
import { SEAT } from "./carriage";
import { carry } from "../lib/carry";
import { landY } from "./field";
export const fieldLooks = (after: boolean) => (f: number): Look => { const m = after ? TSUTOMU_SOOT : TSUTOMU, bag = !after ? { R: [0.62, 0.02, 0.16] as [number, number, number], props: (p: { turn: number }) => [{ t: "bag" as const, hand: "R" as const, yaw: p.turn - 0.5 }] } : { R: [0.5, 0, 0.2] as [number, number, number], L: [0.52, 0, 0.36] as [number, number, number] };
  if (f === 0) return { cam: cam([-0.75, 1.62, 3.7], [0.5, 1.36, -3], 52), cast: [{ m, x: -0.15, z: 0.4, y: landY(-0.15, 0.4), turn: 0.25, ex: after ? E.dazed : E.calm, seed: 1, ...bag }], aim: [9, [1, 0, -4]] };
  if (f === 1) return { cam: cam([1.15, 2.85, 4.9], [2.0, 0.35, -4], 56), cast: [{ m, x: 0.95, z: 0.2, y: landY(0.95, 0.2), turn: 0.2, ex: after ? E.worry : E.warm, seed: 2, ...bag }], aim: [12, [2, 0, -4]] };
  return { cam: cam([4.05, 1.25, 2.3], [0.2, 1.42, -2.6], 56), cast: [{ m, x: 1.2, z: -0.7, y: landY(1.2, -0.7), turn: 0.5, ex: after ? E.tired : E.curious, seed: 3, ...bag }], aim: [9, [1, 0, -4]] }; };
import { ruinY } from "./ruins";
export const ruinLooks = (f: number): Look => { const m = TSUTOMU_SOOT, arms = { R: [0.5, 0, 0.2] as [number, number, number], L: [0.52, 0, 0.36] as [number, number, number] };
  if (f === 0) return { cam: cam([0.5, 1.72, 4.1], [-0.35, 1.0, -4], 54), cast: [{ m, x: 0.1, z: 0.3, y: ruinY(0.1, 0.3), turn: 0.2, ex: E.tired, seed: 1, ...arms }], aim: [11, [0, 0, -5]] };
  if (f === 1) return { cam: cam([-2.9, 2.6, 4.6], [0.9, 0.1, -5], 57), cast: [{ m, x: -1.0, z: 0.1, y: ruinY(-1.0, 0.1), turn: 0.6, ex: E.worry, seed: 2, ...arms }], aim: [12, [0, 0, -4]] };
  return { cam: cam([3.0, 1.1, 3.0], [-1.1, 1.75, -4], 58), cast: [{ m, x: 1.4, z: -0.9, y: ruinY(1.4, -0.9), turn: -0.3, ex: E.dazed, seed: 3, ...arms }], aim: [11, [-1, 0, -5]] }; };
import { side, type Body } from "../lib/rig";
import type { Bomber } from "../lib/plane";
import type { Fall } from "./fall";
import type * as THREE from "three";
/** the aeroplane: 0 from the front, 1 from the side, 2 from below, 3 the nose very near, 4 an engine very near, 5 the parachutes with the plane far away */
export const airLooks = (f: number, k: { plane: Bomber; chutes: THREE.Group[] }): Look => { const far = f === 5; k.chutes.forEach((c, i) => { c.visible = far; if (i) c.position.set(7.4, -5.2, -9); else c.position.set(0, 0, 0); c.rotation.set(0.05, i, i ? -0.07 : 0.06); }); if (far) k.plane.g.position.set(92, 52, -330); else k.plane.g.position.set(0, 0, 0); k.plane.g.rotation.set(0, far ? 0.5 : 0, 0); k.plane.spin(0.35 + f * 0.9);
  const v: [[number, number, number], [number, number, number], number][] = [[[70, 13, 31], [0, -6.2, 0.6], 54], [[20, 7, 58], [-3.4, -4.2, 0], 50], [[28, -48, 24], [-2.5, 1.5, 1.8], 60], [[19.2, 1.9, 8.4], [8.6, -0.55, 0.2], 44], [[9.6, 1.7, 10.4], [2.6, 0.1, 5.4], 50], [[-2, -1.6, 21], [2.4, -1.9, -3], 48]]; const [p, t, fov] = v[f]; return { cam: cam(p, t, fov, 0.3), aim: [far ? 8 : 26, [0, 0, 0]] }; };
/** the aeroplane seen from the field road on the morning: a small bright cross high up, two parachutes, Tsutomu looks up */
export const upLooks = (f: number, k: { plane: Bomber; chutes: THREE.Group[] }): Look => { k.plane.g.position.set(f ? 62 : 82, f ? 672 : 452, f ? -1010 : -640); k.plane.g.rotation.set(0, 2.5, 0); k.plane.g.traverse((o) => { const t = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined; if (t?.emissive && t.metalness > 0.6 && !t.transparent) { t.emissive.set("#A9B8C8"); t.emissiveIntensity = 0.34; } }); k.plane.spin(0.4); k.chutes.forEach((c, i) => { c.position.set(...((f ? (i ? [-4, 187, -350] : [-28, 215, -375]) : i ? [-26, 214, -350] : [-54, 236, -380]) as [number, number, number])); c.scale.setScalar(f ? 1.2 : 1.35); c.rotation.set(0.04, i, i ? -0.05 : 0.05); }); const bag = { R: [0.62, 0.02, 0.16] as [number, number, number], props: (p: { turn: number }) => [{ t: "bag" as const, hand: "R" as const, yaw: p.turn - 0.5 }] };
  return f === 0 ? { cam: cam([0.42, 1.0, 3.4], [0.04, 1.72, 0], 62), cast: [{ m: TSUTOMU, x: -0.35, z: 0.3, y: landY(-0.35, 0.3), turn: 0.25, look: 0.2, tilt: -0.05, ex: { ...E.curious, gaze: [0.45, -0.95] }, seed: 1, ...bag }], aim: [9, [1, 0, -4]] } : { cam: cam([0.2, 1.5, 6], [0.2, 35, -52], 24, 0.3), aim: [9, [1, 0, -4]] }; };
/** somebody of the cast with the things he carries on the sheets */
const P = (m: At["m"], x: number, z: number, o: Partial<At> = {}): At => { const c = carry(m); return { m, x, z, ...c, ...o, over: { ...c.over, ...o.over } }; };
export const stationLooks = (f: number): Look => {
  if (f === 0) return { cam: cam([-1.75, 1.62, 4.4], [0.35, 1.5, -5], 56), cast: [P(TSUTOMU_SOOT, -1.35, 0.7, { turn: 0.1, ex: E.tired, seed: 1 })], aim: [12, [0, 0, -6]] };
  if (f === 1) return { cam: cam([-1.5, 1.05, 0.9], [2.0, 1.05, -5.4], 58), aim: [10, [1, 0, -5]] };
  return { cam: cam([-3.0, 1.8, -15.4], [0.3, 0.75, -23.5], 58), cast: [P(GRANDMA, -1.42, -19.0, { turn: -0.2, ex: E.calm, seed: 2 }), P(SCHOOLBOY, -2.0, -21.6, { turn: 0.05, ex: E.curious, seed: 5 })], aim: [11, [-1, 0, -21]] }; };
/** inside the train: on the seat behind the back at z = b sits somebody facing the lens */
/** the same farmer, sitting: the long skirt of his smock is short at the hips, otherwise the thighs come through the cloth */
const FARMER_SEATED: At["m"] = { ...FARMER, name: "FarmerSeated", top: { ...FARMER.top, hem: 0.03, flare: 0.04 } };
const ON = (m: At["m"], x: number, b: number, o: Partial<At> = {}): At => P(m, x, b + 0.27, { seat: SEAT, turn: 0, ...o });
export const carriageLooks = (f: number): Look => { const lap = { R: [0.34, 0.2, 0.62] as [number, number, number], L: [0.34, 0.2, 0.62] as [number, number, number] }, T = (b: number) => ON(TSUTOMU_SOOT, b === 0 ? 0.76 : 0.92, b, { ex: E.tired, seed: 1, ...lap }), G = (b: number) => ON(GRANDMA, b === 0 ? -0.86 : -0.92, b, { /* short legs: she sits further to the front, so that the shins hang before the edge */ z: b + 0.35, ex: E.calm, seed: 2 }), B = P(SCHOOLBOY, 0.0, -2.9, { turn: 0, ex: E.curious, seed: 5 });
  if (f === 0) return { cam: cam([0.0, 1.6, 3.3], [0.0, 0.74, 0], 76), cast: [T(0), G(0), B], aim: [6, [0, 0.8, 0]] };
  if (f === 1) return { cam: cam([-0.32, 1.25, 0.95], [1.0, 0.7, -1.9], 56), cast: [T(-1.9)], aim: [5, [0.5, 0.8, -1.4]] };
  return { cam: cam([0.95, 1.42, 0.95], [-0.98, 0.8, -2.6], 58), cast: [G(-1.9), ON(FARMER_SEATED, -0.72, -3.8, { ex: E.neutral, seed: 4, R: lap.R })], aim: [5, [-0.4, 0.8, -1.8]] }; };
/** Nagasaki: 0 the bandaged hero on the lane above the harbour, 1 harbour, ships and hills, 2 the wife with the child in front of the neighbour's gate */
export const nagaLooks = (f: number): Look => {
  if (f === 0) return { cam: cam([0.02, LANE + 1.72, 3.2], [0.42, LANE + 0.72, -4], 56, 0.2), cast: [P(TSUTOMU_OFFICE, -0.26, 0.2, { y: LANE, turn: 0.2, ex: E.hopeful, seed: 1 })], aim: [14, [0, LANE - 2, -6]] };
  if (f === 1) return { cam: cam([1.7, LANE + 3.2, -1.5], [1.2, LANE - 6.6, -40], 52, 0.3), aim: [40, [2, LANE - 12, -26]] };
  return { cam: cam([2.25, LANE + 1.55, 2.25], [-1.1, LANE + 0.86, -0.85], 56, 0.2), cast: [P(WIFE, 0.35, 0.35, { y: LANE, turn: 0.75, ex: E.warm, seed: 2 })], aim: [12, [-2, LANE - 1, -2]] }; };
/** the things near the lens: 0 the bag, 1 the desk, 2 the ointment, 3 luggage in the train */
export const stillLooks = (f: number): Look => { const x = f * SET, v: [[number, number, number], [number, number, number], number][] = [[[-0.16, 0.52, 1.3], [0.02, 0.11, -0.02], 44], [[0.1, 1.18, 1.05], [0.02, -0.02, 0.06], 54], [[0.02, 0.82, 1.1], [0, 0.03, -0.06], 44], [[-0.06, 0.78, 1.95], [0.06, 0.08, 0], 48]], [p, t, fov] = v[f]; return { cam: cam([x + p[0], p[1], p[2]], [x + t[0], t[1], t[2]], fov, 0.02), aim: [1.6, [x, 0.1, 0]] }; };
/** the garden above Nagasaki in the 2000s: 0 the hero at 93 before the whole view, 1 nearer, tree and lamp beside him, 2 the view with flowers */
export const finalLooks = (f: number): Look => {
  if (f === 0) return { cam: cam([0.05, LANE + 1.62, 3.1], [0.18, LANE + 0.86, -4], 54, 0.2), cast: [P(TSUTOMU_93, -0.32, 0.0, { y: LANE + 0.0125, turn: 0.2, ex: E.hopeful, seed: 1 })], aim: [14, [0, LANE - 1, -4]] };
  if (f === 1) return { cam: cam([1.75, LANE + 1.35, 2.35], [-1.2, LANE + 1.12, -1.6], 54, 0.2), cast: [P(TSUTOMU_93, 0.05, -0.35, { y: LANE + 0.0125, turn: 0.55, ex: E.warm, seed: 2 })], aim: [12, [-1, LANE, -2]] };
  return { cam: cam([0.5, LANE + 1.75, 0.6], [0.9, LANE - 2.2, -30], 52, 0.2), aim: [30, [0, LANE - 6, -16]] }; };
/** the tunnel: 0 wife and child in the warm light, 1 the length of the tunnel with the day far away, 2 she sits on the bench */
export const tunnelLooks = (f: number): Look => {
  if (f === 0) return { cam: cam([-0.35, 1.5, 2.95], [0.12, 1.2, -3], 58, 0.05), cast: [P(WIFE, 0.02, 0.0, { y: 0.086, turn: -0.05, ex: E.relief, seed: 2 })], aim: [6, [0, 1, -1]] };
  if (f === 1) return { cam: cam([0.2, 1.35, 1.7], [-0.1, 1.3, -8], 62, 0.05), aim: [8, [0, 1, -3]] };
  return { cam: cam([-0.8, 1.16, 1.5], [1.2, 0.66, -0.26], 55, 0.05), cast: [P(WIFE, 1.065, 0.0, { seat: 0.225, turn: -1.0, ex: E.calm, seed: 3 })], aim: [5, [0.6, 0.8, -0.6]] }; };
/** the house in Nagasaki: 0 the hero sits on the edge of the veranda, wife and child beside him, 1 wife and child near, the room behind, 2 the room */
export const homeLooks = (f: number): Look => {
  if (f === 0) return { cam: cam([1.12, 1.5, 5.4], [1.42, 1.42, 0], 54, 0.2), cast: [P(TSUTOMU_OFFICE, 0.72, 0.78, { seat: 0.46, turn: 0.1, ex: E.warm, seed: 1 }), P(WIFE, 1.85, 1.55, { turn: -0.25, ex: E.warm, seed: 2 })], aim: [9, [0.8, 0.8, 0]] };
  if (f === 1) return { cam: cam([-0.55, 1.5, 4.3], [1.02, 1.12, 0.2], 50, 0.2), cast: [P(WIFE, 0.36, 1.95, { turn: -0.35, ex: E.moved, seed: 2 })], aim: [8, [0.8, 0.8, 0]] };
  return { cam: cam([0.5, F + 1.35, 0.55], [2.35, F + 0.72, -2.6], 62, 0.05), aim: [6, [1.8, 1, -1.4]] }; };
/** the same house after the blast: 0 the hero in front of it, 1 the fallen part and the torn roof, 2 the room under the open roof */
export const brokenLooks = (f: number): Look => {
  if (f === 0) return { cam: cam([0.5, 1.5, 6.0], [0.1, 1.36, 0], 56, 0.2), cast: [P(TSUTOMU_OFFICE, 0.05, 2.95, { y: 0.01, turn: 0.1, ex: E.worry, seed: 1 })], aim: [10, [-0.5, 1, -0.5]] };
  if (f === 1) return { cam: cam([-3.2, 2.35, 5.4], [-0.6, 1.55, -1.6], 58, 0.2), aim: [10, [-1, 1, -1]] };
  return { cam: cam([0.5, F + 1.35, 0.55], [2.35, F + 0.95, -2.6], 62, 0.05), aim: [6, [1.8, 1, -1.4]] }; };
/** the bomb: 0 from the side, 1 from the front, 2 sinking between the clouds, 3 further down, the soft white light begins */
export const fallLooks = (f: number, k: Fall): Look => { const v: [number, [number, number, number], [number, number, number], number, [number, number, number], number][] = [[-0.6, [0.4, 0.95, 6.5], [0.0, -0.62, 0], 48, [0, -500, 0], 0], [-0.42, [4.9, 0.95, 2.6], [0.1, -0.5, 0], 46, [0, -500, 0], 0], [-1.2, [2.2, 2.7, 5.6], [0.15, -0.65, 0], 52, [0, -650, 0], 0], [-1.32, [1.7, 3.6, 5.6], [0.25, -1.0, 0], 54, [0, -1050, 0], 0.42]]; const [pitch, p, t, fov, o, wh] = v[f % 4]; k.bomb.rotation.set(0.35, 0, pitch, "ZXY"); const q = Math.floor(f / 4); k.go(o[0] + q * 2600, o[1], o[2] + (q % 3) * 1900); k.mist(0, f % 4 > 1 ? 1 : 0); if (wh) k.white(wh, 0.1, -0.8); return { cam: cam(p, t, fov, 0.05), aim: [2.4, [0, 0, 0]] }; };
/** the drawing office: 0 the bandaged hero and the boss, 1 clerk and draftsman at a drafting table, 2 the keeper at the wall of files */
export const officeLooks = (f: number): Look => {
  if (f === 0) return { cam: cam([0.0, LANE + 1.5, 3.42], [0.0, LANE + 0.96, -2], 54, 0.05), cast: [P(BOSS, -0.45, -0.25, { y: LANE, turn: 0.3, ex: E.sceptical, seed: 1 }), P(TSUTOMU_OFFICE, 0.43, -0.2, { y: LANE, turn: -0.28, ex: E.tell, seed: 2 })], aim: [7, [0, LANE, -1.2]] };
  if (f === 1) return { cam: cam([-2.35, LANE + 2.0, 3.7], [-2.71, LANE + 0.95, -0.6], 56, 0.05), cast: [P(CLERK, -3.3, -0.72, { y: LANE, turn: 0.3, ex: E.curious, seed: 3, R: [0.98, 0.5, 0.35], L: [0.52, 0.62, 0.4] }), P(DRAFTSMAN, -2.2, -0.5, { y: LANE, turn: 0.2, ex: E.listen, seed: 4 })], aim: [6, [-2.4, LANE, -0.8]] };
  return { cam: cam([-1.75, LANE + 1.55, 3.55], [-4.0, LANE + 1.0, 0.75], 54, 0.05), cast: [P(KEEPER, -3.72, 1.5, { y: LANE, turn: 0.7, ex: E.listen, seed: 5 })], aim: [6, [-3.4, LANE, 0]] }; };
/** all views of all places, for the check without drawing (tools/arms_qc.mjs): name, view, how many */
/** the seats of the places as boxes [x0, x1, y0, y1, z0, z1] (m): `arms_qc.mjs legs` measures that no leg of who sits goes into them. A new seat is written here too */
export const SEATS: Record<string, [number, number, number, number, number, number][]> = {
  P8: [[0.9875, 1.7325, 0.155, 0.185, -1.3, 0.7], [1.03, 1.69, 0.1835, 0.2285, -0.6, 0.5], [0.99, 1.73, 0.03, 0.15, -0.34, -0.26], [0.99, 1.73, 0.03, 0.15, 0.51, 0.59]],
  P7: [[-0.9, 4.6, F - 0.039, F - 0.004, 0.02, 0.9785]],
  P4b: [0, -1.9, -3.8].flatMap((b) => [-1, 1].flatMap((s): [number, number, number, number, number, number][] => { const x = (a: number, c: number): [number, number] => (s > 0 ? [a, c] : [-c, -a]); return [[...x(0.44, 1.44), SEAT - 0.03, SEAT, b + 0.027, b + 0.463], [...x(0.44, 1.44), SEAT, SEAT + 0.66, b - 0.035, b + 0.035], [...x(0.4475, 0.4925), SEAT - 0.085, SEAT - 0.025, b + 0.02, b + 0.46], [...x(1.3875, 1.4325), SEAT - 0.085, SEAT - 0.025, b + 0.02, b + 0.46], [...x(0.409, 0.471), 0, SEAT + 0.66, b - 0.043, b + 0.043]]; })) };
export const sideOf = (b: Body) => side(b, 0.12);
/** only for checking: every view with the camera moved, as a film shot moves it (2k = a step to the left and nearer, 2k+1 = to the right, higher and back). A gap in the ground or at the edge of a set shows here */
export const moved = (looks: (f: number) => Look) => (f: number): Look => { const L = looks(Math.floor(f / 2)), s = f % 2 ? 1 : -1, p = L.cam.pos, t = L.cam.target, dx = t[0] - p[0], dz = t[2] - p[2], n = Math.hypot(dx, dz) || 1, d = Math.min(4, Math.hypot(dx, t[1] - p[1], dz)), k = 0.13 * d * s, q = 0.07 * d * s; return { ...L, cam: { ...L.cam, pos: [p[0] - (dz / n) * k - (dx / n) * q, p[1] + 0.05 * d * s, p[2] + (dx / n) * k - (dz / n) * q] } }; };
export const VIEWS: [string, (f: number) => Look, number][] = [["P1", fieldLooks(false), 3], ["P2", fieldLooks(true), 3], ["P3", ruinLooks, 3], ["P4", stationLooks, 3], ["P4b", carriageLooks, 3], ["P5", nagaLooks, 3], ["P6", officeLooks, 3], ["P7", homeLooks, 3], ["P7b", brokenLooks, 3], ["P8", tunnelLooks, 3], ["P9", finalLooks, 3]];
