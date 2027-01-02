// Juliane short · THE FILM of scenes 2 and 4-9: the approved places and people, several angles each. f = frame of the whole film (scene 2: of its place).
import { shot } from "../lib/act";
import { mix, mixV, ramp, tr } from "../lib/move";
import { go } from "../lib/shots";
import type { Cam, PlaceBuilder } from "../lib/stage";
import type { Expr } from "../lib/chars";
import type { V3 } from "../../../kit/character/skeleton";
import { FATHER } from "../cast";
import { SILL } from "../lib/electra";
import { T } from "../timing";
import { awake } from "./awake";
import { board } from "./boarding";
import { foundOf, memoryOf, onlyOf, treatOf, wadeOf, type Dir, type Live } from "./river";
type O = Parameters<typeof shot>[1];
const between = (u: number, A: Cam, B: Cam): Cam => ({ pos: mixV(A.pos, B.pos, u), target: mixV(A.target, B.target, u), fov: mix(A.fov, B.fov, u), roll: mix(A.roll ?? 0, B.roll ?? 0, u), near: 0.12 });
/** from head shot p to head shot q between two frames; always moving, soft */
const pan = (X: V3, f: number, a: number, b: number, p: O, q: Partial<O>): Cam => between(go(f, a, b), shot(X, p), shot(X, { ...p, ...q }));
/** a blink at each of these frames */
const blink = (f: number, e: Expr, ...at: number[]): Expr => (at.some((q) => f >= q && f < q + 3) ? { ...e, eye: "shut" } : e);

// ---- 2: one walk in from the door, first the approved view, then closer in front of the two (the place counts its own frames) ----
/** slower in the second view, so the mother stops short of the first seats (her bag went into an armrest) */
const pace = (f: number) => (f < T.b2 - T.b1 ? f * 0.65 : 40 + (f - T.b2 + T.b1) * 0.5);
export const boarding: PlaceBuilder = async (scene, gl) => { let real = 0; const p = await board((u) => { if (real < T.b2 - T.b1) { const t = ramp(u, -30, 120); return { pos: [0.02 + 0.04 * t, SILL + 1.1 + 0.2 * t, -3.3 - 0.32 * t], target: [0.0, SILL + 1.14 - 0.13 * t, 1.6], fov: 54, near: 0.12 }; }
  const z = 1.5 - (2.22 * u) / 90, k = go(real, T.b2 - T.b1, T.c1 - T.b1); return { pos: [mix(-0.06, -0.12, k), SILL + mix(1.12, 1.2, k), z - mix(2.75, 2.55, k)], target: [mix(0.02, 0.0, k), SILL + mix(0.85, 0.86, k), z + 0.4], fov: 50, near: 0.12 }; })(scene, gl); return { ...p, frame: (f) => { real = f; return p.frame(pace(f)); } }; };

// ---- 4: alone ----
const H4: V3 = [0.5, 1.11, 0.03], SAD: Expr = { droop: 0.14, mouth: "worry", brow: { ang: 0.34, h: 0.04 } };
const front4 = shot(H4, { az: -0.2, el: 0.07, ry: 0.088, fx: 0.63, fy: 0.37, fov: 50, roll: 1.5 });
export const alone = (X: number): PlaceBuilder => { const H: V3 = [X, 1.11, 0.03]; return awake((f) => f < T.d2 ? pan(H, f, T.d1, T.d2, { az: 0.16, el: 0.02, ry: 0.15, fx: 0.47, fy: 0.37, fov: 42, roll: -1 }, { ry: 0.175, az: 0.1, roll: 0.6 })
  : f < T.d3 ? pan(H, f, T.d2, T.d3, { az: 0.62, el: 0.2, ry: 0.05, fx: 0.47, fy: 0.42, fov: 52 }, { el: 0.34, ry: 0.041, az: 0.68 })
  : f < T.d4 ? pan(H, f, T.d3, T.d4, { az: 0.34, el: 0.06, ry: 0.108, fx: 0.4, fy: 0.262, fov: 44 }, { ry: 0.117, az: 0.26, fx: 0.385 })
  : f < T.d5 ? pan(H, f, T.d4, T.d5, { az: 0.0, el: 0.16, ry: 0.101, fx: 0.33, fy: 0.25, fov: 44 }, { ry: 0.114, fx: 0.325, az: 0.1 })
  : f < T.d6 ? pan([0, 0.47, 0.06], f, T.d5, T.d6, { az: -0.12, el: 0.26, ry: 0.29, fx: 0.54, fy: 0.4, fov: 40 }, { ry: 0.32, az: -0.06, fx: 0.55 })
  : pan(H, f, T.d6, T.e1, { az: -0.2, el: 0.07, ry: 0.088, fx: 0.63, fy: 0.31, fov: 50, roll: 1.5 }, { ry: 0.096, fx: 0.645, roll: 0.5 }),
  (f) => { const o = tr(f, [660, 1], [668, 0.55], [671, 0.7], [680, 0.1]); if (f < T.d2) return f < 661 ? { ...SAD, eye: "shut", brow: { ang: 0.2, h: 0.0 } } : blink(f, { ...SAD, droop: Math.max(0.1, o), brow: { ang: 0.34, h: mix(0.06, 0.0, o) }, gaze: [tr(f, [676, 0], [684, -0.35], [690, 0.3]), 0] }, 686);
    if (f < T.d3) return { ...SAD, gaze: [tr(f, [T.d2, -0.5], [712, -0.4], [722, 0.4]), -0.1] }; if (f < T.d4) return blink(f, { ...SAD, droop: 0.24, gaze: [0.05, 0.2] }, 752); if (f < T.d5) return blink(f, { ...SAD, droop: 0.2, gaze: [tr(f, [778, 0], [788, 0.5]), tr(f, [778, 0.1], [788, 0.6])] }, 782, 824);
    return blink(f, { ...SAD, well: 0.3, gaze: [tr(f, [T.d6 + 4, -0.62], [T.d6 + 14, -0.3]), tr(f, [T.d6 + 4, 0.5], [T.d6 + 14, -0.1])] }, T.d6 + 9); },
  { bag: (f) => f >= T.d4, people: (f) => f < T.d5 || f >= T.d6, front: front4, fore: (f) => f >= T.d6, a: (f) => (f < T.d2 ? { tilt: mix(0.15, 0.07, ramp(f, 658, 684)) } : f < T.d5 && f >= T.d4 ? { tilt: 0.05, lean: [0.01, 0.05] } : {}) }); };

// ---- 5: the memory (and, in 7, what she once saw her father do) ----
const e5: Dir = (f) => { const n = { t: f - T.e1 };
  if (f >= T.g3) { const k = (f - T.g3); return { n: { ...n, t: k - 400, pour: tr(f, [T.g3 + 8, 0], [T.g3 + 15, 1]), tip: mix(-0.6, -0.95, ramp(f, T.g3, T.g3 + 9)) }, a: { F: { m: { ...FATHER, wrap: "L" }, x: 0.02, ex: blink(f, { low: 0.06, mouth: "line", brow: { ang: 0.14, h: 0.02 }, gaze: [0.28, 0.66] }, T.g3 + 34), R: [0.02, 0.86, 0.72], L: [0.2, 0.34, 0.7], elbowR: [1.2, -0.2, -0.3], elbowL: [1.3, 0.0, -0.2] }, K: { x: 0.66, z: -0.1, ex: blink(f, { eye: "open", mouth: "slight", brow: { ang: 0.14, h: 0.06 }, gaze: [-0.66, -0.3] }, T.g3 + 20) } }, cam: (X) => pan(X.F, f, T.g3, T.h1, { az: 0.1, el: 0.05, ry: 0.078, fx: 0.3, fy: 0.25, fov: 42 }, { ry: 0.084, az: 0.03, fx: 0.29 }) }; }
  const F: Live["a"] = { F: { ex: blink(f, { low: 0.14, mouth: "smile", brow: { ang: 0.08, h: 0.03 + 0.02 * ramp(f, 938, 946) }, gaze: f < T.e2 ? [tr(f, [918, 0.42], [928, -0.4]), 0.34] : [tr(f, [984, 0.45], [994, -0.5]), 0.25] }, 932, 981, 1060) }, K: { ex: blink(f, { mouth: "smile", brow: { ang: 0.1, h: 0.055 }, gaze: f < T.e2 ? [-0.62, tr(f, [925, -0.4], [936, 0.12])] : [tr(f, [1052, -0.6], [1062, 0.0]), tr(f, [1052, 0.3], [1062, 0])] }, 950, 1058) } };
  return { a: F, n, fore: false, only: f < T.e2 ? undefined : f < T.e3 ? ["F"] : f < T.e4 ? undefined : ["K"], cam: (X) => f < T.e2 ? pan(X.F, f, T.e1, T.e2, { az: -0.08, el: 0.13, ry: 0.066, fx: 0.49, fy: 0.27, fov: 46 }, { ry: 0.074, fy: 0.255, az: -0.03, fx: 0.435 })
    : f < T.e3 ? pan(X.F, f, T.e2, T.e3, { az: 0.28, el: 0.0, ry: 0.094, fx: 0.52, fy: 0.27, fov: 40 }, { ry: 0.1, az: 0.2, fx: 0.535 })
    : f < T.e4 ? pan([-0.5 + 0.002 * (f - T.e1), 0.05, 0.62 + 0.004 * (f - T.e1)], f, T.e3, T.e4, { az: 0.62, el: 0.34, ry: 0.24, fx: 0.5, fy: 0.47, fov: 44 }, { az: 0.5, ry: 0.285, el: 0.27, fy: 0.46 })
    : pan(X.K, f, T.e4, T.f1, { az: -0.5, el: 0.06, ry: 0.125, fx: 0.47, fy: 0.33, fov: 42 }, { ry: 0.14, az: -0.4 }) }; };
export const memoryFilm = memoryOf(e5);

// ---- 6: the stream (and, in 8, the last of her strength) ----
const dist = 0.62 / 30;
export const waterFilm = wadeOf((f) => {
  if (f >= T.h1) { const s = f - T.h1, up = ramp(f, 1478, 1484); return { n: { noCaiman: 1 }, a: { J: { x: 0.2, z: -1.6, L: [0.86, 0.72, 0.46], lean: [0.05 + 0.035 * Math.sin(s / 11), 0.07 + 0.02 * Math.sin(s / 8)], tilt: 0.1 + 0.05 * Math.sin(s / 11 + 0.6), ex: blink(f, { droop: mix(tr(f, [T.h1, 0.26], [1446, 0.36], [1470, 0.46]), 0.0, up), mouth: "worry", brow: { ang: 0.4, h: mix(0.0, 0.08, up) }, gaze: [0, mix(0.35, -0.1, up)] }, 1441, 1460) } }, cam: (X) => pan(X.J, f, T.h1, T.h2, { az: -0.34, el: 0.02, ry: 0.102, fx: 0.47, fy: 0.31, fov: 44, roll: -1.5 }, { ry: 0.116, az: -0.22, roll: 1, fy: 0.3 }) }; }
  if (f < T.f2) return { n: { noCaiman: 1, noStick: 1 }, a: { J: { x: 0.1, z: -2.1, R: [0.66, 0.5, 0.3], L: [0.62, 0.46, 0.34], ex: blink(f, { eye: "open", mouth: f > 1112 ? "slight" : "line", brow: { ang: 0.24, h: 0.03 + 0.04 * ramp(f, 1104, 1114) }, gaze: [tr(f, [1096, 0.5], [1104, 0.1], [1118, -0.3]), tr(f, [1100, 0], [1112, 0.55])] }, 1101, 1138) } }, cam: (X) => pan(X.J, f, T.f1, T.f2, { az: -0.3, el: 0.28, ry: 0.092, fx: 0.47, fy: 0.3, fov: 46 }, { ry: 0.108, az: -0.12, el: 0.2 }) };
  if (f < T.f3) { const s = f - T.f2 + 6, z = -2.6 + dist * s; return { n: { noCaiman: 1, noStick: 1, walk: s, x0: 0.05, z0: -2.6, g: 0.02, v: 0.62, y: -0.15 }, a: { J: { x: 0.05, z, y: -0.15, tilt: 0.03, ex: blink(f, { eye: "open", mouth: "tight", brow: { ang: 0.28, h: 0.03 }, gaze: [0.2, 0.2] }, 1168) } }, cam: () => { const t = go(f, T.f2, T.f3); return shot([0.05, 0.98, z], { az: mix(0.34, 0.22, t), el: 0.1, ry: mix(0.086, 0.093, t), fx: 0.46, fy: 0.28, fov: 46 }); } }; }
  if (f < T.f4) { const s = f - T.f3, z = -5.4 + 0.011 * s, st = Math.sin(s / 5.2); return { n: { noCaiman: 1, noStick: 1, swim: 1 }, a: { J: { x: -0.12, z, y: -0.86 + 0.012 * Math.sin(s / 5.2 + 1), tilt: 0.04 * st, lean: [0, 0.1], R: [0.95 + 0.07 * st, 0.84, 0.6 - 0.14 * st], L: [0.95 + 0.07 * st, 0.84, 0.6 - 0.14 * st], elbowR: [1.2, 0.1, -0.2], elbowL: [1.2, 0.1, -0.2], ex: { eye: "open", mouth: "tight", brow: { ang: 0.3, h: 0.04 }, gaze: [0.2, -0.05] } } }, cam: (X) => pan(X.J, f, T.f3, T.f4, { az: 0.3, el: 0.16, ry: 0.096, fx: 0.475, fy: 0.37, fov: 44 }, { ry: 0.104, az: 0.18 }) }; }
  return { n: { t: f - T.f4 }, a: { J: { ex: blink(f, { eye: "open", mouth: "tight", brow: { ang: 0.3, h: 0.045 }, gaze: [tr(f, [1226, 0], [1234, -0.66]), 0.2] }, 1229) } }, cam: (X) => pan(X.J, f, T.f4, T.g1, { az: 0.2, el: 0.14, ry: 0.07, fx: 0.64, fy: 0.3, fov: 50 }, { ry: 0.0765, fx: 0.645, fy: 0.29, az: 0.16 }) }; });

// ---- 7: the bandage ----
export const fuelFilm = treatOf((f) => {
  if (f < T.g2) return { fore: false, a: { J: { R: [0.42, 0.34, 0.5], elbowR: [1.2, -0.2, -0.5], ex: blink(f, { droop: 0.16, mouth: "worry", brow: { ang: 0.42, h: 0.02 }, gaze: [tr(f, [1271, 0], [1280, 0.4]), tr(f, [1271, 0], [1280, 0.66])] }, 1275, 1304) } }, cam: (X) => pan(X.J, f, T.g1, T.g2, { az: 0.66, el: 0.1, ry: 0.108, fx: 0.55, fy: 0.27, fov: 42 }, { ry: 0.118, az: 0.57, fx: 0.55 }) };
  const lift = ramp(f, T.g2 - 4, 1328); return { n: { pour: tr(f, [1327, 0], [1335, 1]), tip: mix(-0.1, -0.95, ramp(f, 1318, 1330)) }, a: { J: { R: [mix(0.22, -0.02, lift), mix(0.72, 0.84, lift), 0.66], ex: blink(f, { droop: 0.12 + 0.06 * ramp(f, 1333, 1340), mouth: "worry", brow: { ang: 0.4 + 0.1 * ramp(f, 1333, 1340), h: 0.03 }, gaze: [0.34, 0.66] }, 1322) } }, cam: (X) => pan(X.J, f, T.g2, T.g3, { az: 0.1, el: 0.1, ry: 0.089, fx: 0.445, fy: 0.35, fov: 44 }, { ry: 0.1, az: 0.04, fy: 0.34 }) }; });

// ---- 8: the boat, the hut, the men ----
const P = (pos: V3, target: V3, fov: number): Cam => ({ pos, target, fov, near: 0.12 });
export const foundFilm = foundOf((f) => {
  if (f < T.h3) return { fore: false, only: [], cam: () => between(go(f, T.h2, T.h3), P([1.3, 1.75, 3.5], [1.12, 0.78, -3.0], 50), P([1.2, 1.62, 2.8], [1.12, 0.82, -3.0], 50)) };
  if (f < T.h4) return { fore: false, only: [], cam: () => between(go(f, T.h3, T.h4), P([0.45, 1.25, 2.6], [-0.66, 1.72, -4.9], 50), P([0.3, 1.3, 1.6], [-0.66, 1.7, -4.9], 50)) };
  const men = { B: { ex: blink(f, { low: 0.1, mouth: "slight", brow: { ang: 0.24, h: 0.045 }, gaze: [0.5, 0.4] } as Expr, 1574, 1622) }, Y: { ex: blink(f, { eye: "wide", mouth: "slight", brow: { ang: 0.18, h: 0.07 }, gaze: [-0.1, 0.5] } as Expr, 1586) }, T: { ex: blink(f, { mouth: "slight", brow: { ang: 0.28, h: 0.035 }, gaze: [-0.5, 0.35] } as Expr, 1567, 1610) } };
  const sweet = ramp(f, 1634, 1644), J = { ex: blink(f, { droop: 0.18 - 0.1 * sweet, mouth: f >= 1634 ? "smile" : "slight", well: 0.5, low: 0.12 * sweet, brow: { ang: 0.32 - 0.12 * sweet, h: 0.036 }, gaze: [tr(f, [1560, -0.1], [1570, -0.3], [1600, -0.3], [1633, 0]), tr(f, [1560, 0.3], [1570, -0.3], [1633, 0])] } as Expr, 1564, 1605, 1633) };
  if (f < T.h6) return { a: { ...men, J }, cam: () => between(go(f, T.h4, T.h6), shot([0, 1.3, -0.1], { az: 0.03, el: 0.15, ry: 0.0575, fx: 0.455, fy: 0.345, fov: 46 }), shot([0, 1.3, -0.1], { az: -0.03, el: 0.13, ry: 0.0625, fx: 0.45, fy: 0.345, fov: 46 })) };
  return { fore: false, only: ["J", "B"], a: { J, B: { ...men.B, x: -0.62, z: -0.2 } }, cam: (X) => pan(X.J, f, T.h6, T.i1, { az: 0.2, el: 0.06, ry: 0.092, fx: 0.575, fy: 0.325, fov: 42 }, { ry: 0.097, az: 0.13, fx: 0.59 }) }; });

// ---- 9: ninety-two lights, one stays ----
export const lastFilm = onlyOf((f) => ({ fore: true, a: { J: { ex: blink(f, { mouth: f > 1752 ? "smile" : "slight", well: 0.45, low: 0.06, brow: { ang: 0.24, h: 0.04 }, gaze: [tr(f, [1690, -0.35], [1712, 0.3], [1730, 0]), 0.06] }, 1700, 1733) } }, cam: (X) => f < T.i2 ? pan(X.J, f, T.i1, T.i2, { az: 0.3, el: 0.3, ry: 0.06, fx: 0.48, fy: 0.42, fov: 50 }, { az: 0.16, el: 0.24, ry: 0.066 }) : pan(X.J, f, T.i2, T.end, { az: 0.0, el: 0.13, ry: 0.08, fx: 0.5, fy: 0.385, fov: 48 }, { ry: 0.096, fy: 0.37 }) }));
