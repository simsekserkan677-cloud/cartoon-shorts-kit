// Colditz short · THE CROWD AT WORK: how the nine onlookers of the year 2000 stand and move. Pure numbers (no drawing), so tools/faces_qc.mjs can measure every frame:
// no hand and no arm ever comes over the face of somebody else (user, 24 December 2026).
import { BROAD, GIRL, GRAN, LADY, LANKY, STUDENT, TEEN, TWEED, UNCLE } from "../crowd";
import { E } from "./chars";
import { act, type Act, type Who } from "./play";
import type { Cam } from "./stage";
import { fbm, sstep } from "./land";
const PI = Math.PI;
export const TRAILER = 0.82, TR = { x: 0.75, z: -17.4 };
export const fieldY = (x: number, z: number) => 0.05 * (fbm(x * 0.16, z * 0.16, 3) - 0.5) * sstep(2, 9, Math.abs(z + 5) + Math.abs(x) * 0.3) + 7 * sstep(-70, -220, z) * fbm(x * 0.012 + 3, z * 0.012);
/** the crowd: everybody in a way of their own, never two alike at the same moment. k = excitement 0..1; `side`: seen slantwise from the runway, the three in the grass stand further apart and keep their arms closer */
export const crowdAt = (c: Cam, f: number, TR: { x: number; z: number }, k = 1, side = false): Who[] => { const u = (s: number, T: number) => Math.sin((2 * PI * (f + s * 17)) / T), hop = (s: number, T: number) => Math.max(0, u(s, T)) * k; const row = (q: Omit<Act, "g" | "x" | "z">, x: number, z: number, g = 0, y?: number): Who => act(c, f, { ...q, x, z, y: y ?? fieldY(x, z), g });
  if (side) return [
    row({ m: GRAN, ex: E.joy, seed: 11, R: { b: [0.16, 0.72 + 0.05 * u(1, 16), 0.72] }, L: { b: [0.18, 0.72 + 0.05 * u(1, 16), 0.72] } }, -3.1, -14.5, 0.7),
    row({ m: BROAD, ex: E.laugh, seed: 12, sd: 0.04 * u(2, 26), L: { b: [0.62, 1.95 + 0.12 * u(2, 13), 0.3] }, R: { on: [0.42, 0.5, 0.07] } }, -1.35, -14.3, 0.6),
    row({ m: LADY, ex: E.awe, seed: 13, tilt: 0.05, R: { on: [0.72, 0.1, 0.08] }, L: { b: [0.6, 1.75 + 0.1 * u(3, 17), 0.35] } }, 0.4, -14.2, 0.5),
    ...crowdAt(c, f, TR, k).slice(3)];
  return [
    row({ m: GRAN, ex: E.joy, seed: 11, R: { b: [0.16, 0.72 + 0.05 * u(1, 16), 0.72] }, L: { b: [0.18, 0.72 + 0.05 * u(1, 16), 0.72] } }, -4.25, -17.4, 0.2),
    row({ m: BROAD, ex: E.laugh, seed: 12, sd: 0.05 * u(2, 26), L: { b: [0.95, 1.95 + 0.12 * u(2, 13), 0.3] }, R: { on: [0.42, 0.5, 0.07] } }, -3.0, -15.2, 0.1),
    row({ m: LADY, ex: E.awe, seed: 13, tilt: 0.05, R: { on: [0.72, 0.1, 0.08] }, L: { b: [0.95, 1.75 + 0.1 * u(3, 17), 0.35] } }, -1.75, -14.2, 0),
    row({ m: LANKY, ex: E.joy, seed: 14, R: { b: [0.75, 2.45 + 0.1 * u(4, 11), 0.25] }, L: { b: [0.75, 2.35 + 0.1 * u(5, 12), 0.25] } }, TR.x - 2.2, TR.z + 0.3, 0.1, TRAILER),
    row({ m: GIRL, ex: E.happy, seed: 15, up: -0.05 + 0.05 * hop(6, 14), R: { b: [0.62, 1.62 + 0.12 * u(6, 14), 0.2] }, L: { b: [0.62, 1.62 + 0.12 * u(6.4, 14), 0.2] } }, TR.x - 1.2, TR.z + 0.42, 0, TRAILER),
    row({ m: UNCLE, ex: E.warm, seed: 16, R: { b: [0.16, 0.72 + 0.03 * u(7, 9), 0.72 + 0.07 * u(7, 9)] }, L: { b: [0.2, 0.74, 0.74] } }, TR.x - 0.28, TR.z + 0.3, -0.1, TRAILER),
    row({ m: TEEN, ex: E.awe, seed: 17, R: { b: [0.13, 0.78, 0.6] }, L: { b: [0.17, 0.8, 0.6] } }, TR.x + 0.62, TR.z + 0.34, -0.1, TRAILER),
    row({ m: TWEED, ex: E.smile, seed: 18, R: { on: [0.42, 0.35, 0.07] }, L: { b: [0.78, 1.85 + 0.08 * u(8, 15), 0.35] } }, TR.x + 1.48, TR.z + 0.3, -0.2, TRAILER),
    row({ m: STUDENT, ex: E.happy, seed: 19, R: { b: [0.62, 0.5, 0.4] }, L: { b: [0.66, 2.05 + 0.12 * u(9, 12), 0.3] } }, TR.x + 2.35, TR.z + 0.3, -0.2, TRAILER) ]; };
/** the crowd seen from the still of the place, as it moves (for tools/faces_qc.mjs) */
export const crowdStill = (f: number) => { const cam: Cam = { pos: [0, 2.5, 4.35], target: [0, 0.16, -3.2], fov: 50, near: 0.12 }; return { cam, cast: crowdAt(cam, f, TR).map((w) => w.a) }; };
