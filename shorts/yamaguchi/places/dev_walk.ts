// DEV · everybody walks (arms and hands while moving): four people side by side, frame = 100 × group + time; the bodies turn to both sides.
import { ALL, TSUTOMU_SOOT } from "../cast";
import { cam } from "../lib/act";
import { E } from "../lib/chars";
import type { Place, PlaceBuilder } from "../lib/stage";
import { walk } from "../lib/walk";
import { landY, buildField } from "./field";
import { studio, out } from "./cast";
import type { Look } from "../lib/view";
export const buildWalkers: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl); return { frame: (f) => { const g = Math.floor(f / 100), t = f % 100, L = ALL.slice(g * 4, g * 4 + 4), c = cam([0, 1.15, 9], [0, 0.98, 0], 18.2); return out(chars, c, L.map((m, i) => { const h = g % 2 ? -0.5 : 0.5, x = (i - 1.5) * 1.12; return walk(c, t, { m, from: [x - Math.sin(h) * 0.5, -0.9], g: h, v: 0.62, start: 6, stop: 74, seed: i }).a; })); } }; };
/** the sooty Tsutomu walks along the road after the blast and stops */
export const sootWalk = (f: number): Look => { const c = cam([-0.5, 1.7, 4.4], [0.55, 1.05, -3], 52); return { cam: c, cast: [], walkers: [walk(c, f, { m: TSUTOMU_SOOT, from: [-0.55, -1.5], y: landY(0, 0), g: 0.38, v: 0.75, start: 4, stop: 66, seed: 1, ex: E.tired }).a], aim: [9, [1, 0, -4]] }; };
export const buildSootWalk = buildField(true, sootWalk);
