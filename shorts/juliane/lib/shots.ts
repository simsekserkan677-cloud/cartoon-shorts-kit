// Juliane short · camera paths
import { shot } from "./act";
import { mix, mixV, sm } from "./move";
import type { Cam } from "./stage";
import type { V3 } from "../../../kit/character/skeleton";
export type O = Parameters<typeof shot>[1];
/** half steady, half eased: never stands still, no jerk at the cut */
export const go = (f: number, a: number, b: number) => { const t = Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a))); return 0.6 * t + 0.4 * sm(t); };
export const lens = (f: number, a: number, b: number, A: Cam, B: Cam): Cam => { const u = go(f, a, b); return { pos: mixV(A.pos, B.pos, u), target: mixV(A.target, B.target, u), fov: mix(A.fov, B.fov, u), near: 0.12 }; };
/** both ends given as head shots (azimuth, elevation, size, place in the picture) */
export const near = (X: V3, f: number, a: number, b: number, p: O, q: Partial<O>): Cam => lens(f, a, b, shot(X, p), shot(X, { ...p, ...q }));
