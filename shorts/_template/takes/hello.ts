// Template short · A TAKE: one hard movement on its own, for the 2-3 s test and for motion_qc.mjs (slipping feet, thrown joints, trembling).
import { crowd, E, shot, walk, type Take } from "../../../kit/cards";
import { DUMMY } from "../cast";
export const hello: Take = { frames: 60, play: (f) => { const c = shot([0, 1.55, 0], { az: 0.2, d: 3.4, fx: 0.5, fy: 0.36, fov: 50 }); return crowd(c, [walk(c, f, { m: DUMMY, from: [-0.9, 0], g: 1.3, v: 0.8, stop: 45, seed: 0, ex: E.warm })]); } };
