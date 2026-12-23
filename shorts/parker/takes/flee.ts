// TEST 6 · PRISON YARD: Parker, in the sheriff's coat and hat, runs away through the snow; one hand holds the hat, he looks back.
import * as THREE from "three";
import { E, PARKER_COAT } from "../lib/chars";
import { cam } from "../lib/act";
import { body, joints, mix, ramp, steps, tr, type Gait, type V3 } from "../lib/move";
import { prints, puffs, type Kick } from "../lib/puff";
import { snowfall } from "../lib/things";
import type { Take } from "../lib/take";
import { yardY } from "../places/const";
const N = 96, M = PARKER_COAT, g = -1.2, V = 0.2, SINK = 0.02, yD = (x: number, z: number) => 2 * (yardY(x / 2, z / 2) - SINK), O: V3 = [-5.2, 0, -19.6], F: V3 = [Math.sin(g), 0, Math.cos(g)];
const G: Gait = { o: O, g, step: 1.78, down: 0.6, lift: 0.3, kick: 0.55, wide: 0.13, y: yD, first: 0 };
let snow: ReturnType<typeof puffs> | null = null, tr2: ReturnType<typeof prints> | null = null, fall: ReturnType<typeof snowfall> | null = null; const kicks: Kick[] = [];
const list = () => { if (!kicks.length) for (let f = 1; f < N; f++) { const u = (V * f) / G.step, u0 = (V * (f - 1)) / G.step; for (const [off, n0] of [[0, 1], [0.6, 0]] as const) if (Math.floor(u - off) !== Math.floor(u0 - off)) { const st = steps(G, V * f), q = st.R.p > st.L.p === (off === 0.6) ? st.R : st.L; kicks.push({ f0: f, p: [q.t[0] / 2, yardY(q.t[0] / 2, q.t[2] / 2), q.t[2] / 2], dir: n0 ? [0.004, 0.006, 0.004] : [0.03, 0.022, -0.008], r: n0 ? 0.1 : 0.13, n: 4, life: 17, seed: f * 5 + n0 }); } } return kicks; };
export const flee: Take & { floor: (x: number, z: number) => number } = { frames: N, floor: yD, set: (scene: THREE.Scene) => { snow = puffs({ col: "#FFFFFF", op: 0.75, max: 120, bits: "#F7FAFF" }); tr2 = prints(26, yardY); fall = snowfall(900, [9, 5, 12], [-12, 2.4, -9.45], { wind: [0.55, -0.85, 0.12], r: 0.035, seed: 9 }); scene.add(snow.g, tr2.g, fall.g); },
  play: (f) => { const s = V * f, st = steps(G, s), u = st.u, x = O[0] + F[0] * s, z = O[2] + F[2] * s, ph = Math.sin(Math.PI * (u - 0.3)), gy = mix(yD(x, z), yD(x + F[0], z + F[2]), 0.5);
    const c = cam([x / 2 - 1.25 - 0.35 * ramp(f, 0, 95), 1.35 + 0.1 * ramp(f, 0, 95), z / 2 + 3.35 - 0.45 * ramp(f, 0, 95)], [x / 2 - 0.12, 1.12, z / 2], 46), az = Math.atan2(c.pos[0] - x / 2, c.pos[2] - z / 2), back = tr(f, [0, 0], [30, 0], [40, 0.55], [60, 0.55], [72, 0]);
    const arg = { m: M, at: [x, gy, z] as V3, g: g + 0.1 * ph, up: -0.1 - 0.06 * Math.cos(2 * Math.PI * (u - 0.3)), fwd: 0.2 - 0.1 * (back / 0.55), sd: 0.04 * ph, curl: 0.05, feet: { R: st.R, L: st.L }, air: { R: st.R.p > 0.9 || st.R.t[1] > yD(st.R.t[0], st.R.t[2]) + 0.01, L: st.L.p > 0.9 || st.L.t[1] > yD(st.L.t[0], st.L.t[2]) + 0.01 }, head: { turn: az + back, tilt: 0.04 * ph + 0.05 }, eR: [0.9, 0.1, -0.5] as V3, eL: [0.75, -0.55, -0.6] as V3 };
    const L: V3 = [0.66, 0.5 + 0.1 * ph, 0.12 + 0.42 * ph], p0 = body({ ...arg, R: { b: [0.6, 0.5, 0.2] }, L: { b: L } }), h = joints(M, p0).head, rx = Math.cos(az), rz = -Math.sin(az), hat: V3 = [h.x - rx * 0.66, h.y + 0.34, h.z - rz * 0.66], p = body({ ...arg, R: { w: hat }, L: { b: L } });
    snow?.set(f, list()); tr2?.set(st.prints.filter((q) => q.k <= u && q.k > -9).slice(0, 26).map((q) => ({ x: q.x / 2, z: q.z / 2, h: q.h }))); fall?.update(f + 60, c.pos);
    return { cam: c, cast: [{ m: M, faceCam: false, pose: p, over: { seed: 0, ex: f < 34 ? E.happy : f < 66 ? E.scared : E.laugh, breath: 0.5, gather: 0.46 + 0.05 * Math.sin(2 * Math.PI * (u - 0.1)) } }], feet: [{ m: M, x: x / 2, z: z / 2, y: yardY(x / 2, z / 2) }], minFace: 0.03 }; } };
