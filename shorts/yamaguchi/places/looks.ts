// Yamaguchi short · STEP 2: how the places are shown (frame = view), each with somebody of the approved cast in the right size.
import { E } from "../lib/chars";
import { cam } from "../lib/act";
import type { Look } from "../lib/view";
import { TSUTOMU, TSUTOMU_SOOT } from "../cast";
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
/** all views of all places, for the check without drawing (tools/arms_qc.mjs): name, view, how many */
export const VIEWS: [string, (f: number) => Look, number][] = [["P1", fieldLooks(false), 3], ["P2", fieldLooks(true), 3], ["P3", ruinLooks, 3]];
