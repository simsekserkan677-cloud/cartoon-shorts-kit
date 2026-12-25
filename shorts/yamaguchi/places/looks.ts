// Yamaguchi short · STEP 2: how the places are shown (frame = view), each with somebody of the approved cast in the right size.
import { E } from "../lib/chars";
import { cam, type At } from "../lib/act";
import type { Look } from "../lib/view";
import { FARMER, GRANDMA, SCHOOLBOY, TSUTOMU, TSUTOMU_SOOT } from "../cast";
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
import type { Bomber } from "../lib/plane";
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
const ON = (m: At["m"], x: number, b: number, o: Partial<At> = {}): At => P(m, x, b + 0.27, { seat: 0.43, turn: 0, ...o });
export const carriageLooks = (f: number): Look => { const lap = { R: [0.34, 0.2, 0.62] as [number, number, number], L: [0.34, 0.2, 0.62] as [number, number, number] }, T = (b: number) => ON(TSUTOMU_SOOT, 0.92, b, { ex: E.tired, seed: 1, ...lap }), G = (b: number) => ON(GRANDMA, -0.92, b, { ex: E.calm, seed: 2 }), B = P(SCHOOLBOY, 0.0, -2.9, { turn: 0, ex: E.curious, seed: 5 });
  if (f === 0) return { cam: cam([0.0, 1.9, 3.62], [0.0, 0.92, 0], 66), cast: [T(0), G(0), B], aim: [6, [0, 0.8, 0]] };
  if (f === 1) return { cam: cam([-0.32, 1.42, 0.95], [1.0, 0.86, -1.9], 56), cast: [T(-1.9)], aim: [5, [0.5, 0.8, -1.4]] };
  return { cam: cam([0.95, 1.6, 0.95], [-0.98, 0.98, -2.6], 58), cast: [G(-1.9), ON(FARMER, -0.93, -3.8, { ex: E.neutral, seed: 4 })], aim: [5, [-0.4, 0.8, -1.8]] }; };
/** all views of all places, for the check without drawing (tools/arms_qc.mjs): name, view, how many */
export const VIEWS: [string, (f: number) => Look, number][] = [["P1", fieldLooks(false), 3], ["P2", fieldLooks(true), 3], ["P3", ruinLooks, 3], ["P4", stationLooks, 3], ["P4b", carriageLooks, 3]];
