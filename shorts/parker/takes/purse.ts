// TEST 2 · OFFICE: the buyer holds out his purse, draws it back, holds it out again; Parker snatches it. The purse is always in a hand:
// from GRAB to LET both hands are on it (the buyer at its neck, Parker at its side). They stand at the free end of the desk.
import { BUYER, E, PARKER } from "../lib/chars";
import { cam } from "../lib/act";
import { body, mixV, ramp, stance, tr, tv, type HandAt, type V3 } from "../lib/move";
import type { Take } from "../lib/take";
const N = 90, GRAB = 45, LET = 51, B: V3 = [-1.42, 0, 0.6], P: V3 = [-1.06, 0, -0.5], d2 = (p: V3): V3 => [p[0] * 2, p[1] * 2, p[2] * 2], gB = 1.6, gP = -0.22;
const fB = stance(BUYER, d2(B), gB, { open: 0.04 }), fP = stance(PARKER, d2(P), gP, { open: 0.05 });
/** the neck of the purse (m) while the buyer has it */
const neck = (f: number): V3 => tv(f, [0, [-1.02, 1.0, 0.46]], [8, [-1.02, 1.01, 0.45]], [22, [-1.06, 1.05, 0.17]], [31, [-1.03, 0.96, 0.36]], [40, [-1.06, 1.07, 0.12]], [46, [-1.06, 1.07, 0.11]], [LET, [-1.05, 1.07, 0.07]]), drop = (n: V3): V3 => [n[0], n[1] - 0.15, n[2]];
/** the middle of the bag (m) */
export const bag = (f: number): V3 => (f <= LET ? drop(neck(f)) : tv(f, [LET - 4, drop(neck(LET - 4))], [LET, drop(neck(LET))], [57, [-1.13, 1.07, -0.14]], [63, [-1.13, 1.1, -0.215]], [70, [-1.13, 1.125, -0.205]], [78, [-1.13, 1.095, -0.215]], [90, [-1.13, 1.105, -0.21]]));
const GR: V3 = [-0.065, -0.045, -0.04];
export const purse: Take = { frames: N, play: (f) => { const t = ramp(f, 0, N - 1), c = cam([0.2 - 0.2 * t, 1.5, 3.15 - 0.2 * t], [-1.38 - 0.03 * t, 1.1, 0.05], 48), azB = Math.atan2(c.pos[0] - B[0], c.pos[2] - B[2]), azP = Math.atan2(c.pos[0] - P[0], c.pos[2] - P[2]), C = bag(f);
    const grip: V3 = [C[0] + GR[0], C[1] + GR[1], C[2] + GR[2]], clasp: V3 = [C[0] + 0.1, C[1] - 0.03, C[2] + 0.015], base = { m: PARKER, at: d2(P), g: gP + 0.12 * ramp(f, 52, 64), feet: fP, up: -0.02, fwd: tr(f, [0, 0.0], [14, 0.04], [28, 0.12], [38, 0.12], [45, 0.3], [51, 0.28], [63, -0.07], [76, 0.0], [90, 0.02]), eR: [0.95, -0.35, -0.3] as V3, eL: [0.95, -0.3, -0.3] as V3, head: { turn: azP - 0.3 * (1 - ramp(f, 58, 72)), tilt: tr(f, [0, 0.04], [40, 0.06], [50, -0.06], [62, 0.07], [90, -0.03]) } };
    const w = tr(f, [0, 0], [10, 0], [24, 1]), rest = body({ ...base, R: { b: [0.5 - 0.16 * w, 0.2 + 0.42 * w, 0.2 + 0.42 * w] }, L: { b: [0.52, 0.22, 0.22] } }), m = (a: V3): V3 => [a[0] / 2, a[1] / 2, a[2] / 2], pp = body({ ...base, R: { m: mixV(m(rest.handR), grip, ramp(f, 39, GRAB)) }, L: { m: mixV(m(rest.handL), clasp, ramp(f, 60, 72)) } });
    const after: HandAt = { m: tv(f, [LET, neck(LET)], [55, [-1.05, 1.065, 0.065]], [68, [-1.04, 1.0, 0.2]], [86, [-1.04, 0.86, 0.36]]) }, pb = body({ m: BUYER, at: d2(B), g: gB + tr(f, [0, 0], [22, 0.22], [31, 0.1], [42, 0.26], [54, 0.32], [70, 0.1], [90, 0]), feet: fB, up: -0.02, fwd: tr(f, [0, 0.02], [10, 0.0], [22, 0.12], [31, 0.02], [40, 0.14], [46, 0.15], [53, 0.24], [64, 0.08], [76, -0.04], [90, 0.02]), L: f <= LET ? { m: neck(f) } : after, R: { on: [0.66, 0.56, 0.06] }, eR: [0.95, -0.3, -0.3], eL: [0.7, -0.6, -0.4], head: { turn: azB + 0.25, tilt: tr(f, [0, -0.05], [24, 0.03], [32, -0.07], [44, 0.02], [54, 0.1], [70, -0.05], [90, -0.02]) } });
    const at = d2(C), exB = f < 14 ? E.worry : f < 26 ? E.hope : f < 34 ? E.worry : f < LET ? E.hope : f < 72 ? E.shock : E.worry, exP = f < 26 ? E.warm : f < 34 ? E.doubt : f < GRAB ? E.sly : f < 74 ? E.money : E.proud;
    return { cam: c, cast: [{ m: PARKER, faceCam: false, pose: pp, over: { seed: 0, ex: exP, props: f > LET ? [{ t: "purse", hand: "R", at }] : [] } }, { m: BUYER, faceCam: false, pose: pb, over: { seed: 2, ex: exB, props: f <= LET ? [{ t: "purse", hand: "L", at }] : [] } }], feet: [{ m: PARKER, x: P[0], z: P[2] }, { m: BUYER, x: B[0], z: B[2] }] }; } };
