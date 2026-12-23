// TEST 1 · HARBOUR: the buyer holds his belly and laughs. Chuckle → folds forwards → throws himself back → folds again, a foot stamps.
import { BUYER, E, PARKER, type Prop } from "../lib/chars";
import { headAt, shot, toD, who, type At } from "../lib/act";
import { body, headM, mix, ramp, stance, tr, bump, type V3 } from "../lib/move";
import type { Take } from "../lib/take";
import { QY } from "../places/const";
const X = 0.62, Z = 0.1, at: V3 = [toD(X), toD(QY), toD(Z)], G = -0.3, N = 96;
const P: At = { m: PARKER, x: -0.34, z: -0.95, y: QY, turn: 0.75, body: 0.35, ex: E.sly, seed: 0, R: [0.62, 0.42, 0.3], L: [0.12, 0.62, 0.42], elbowL: [1, -0.1, 0] };
const feet0 = stance(BUYER, at, G, { open: 0.06 });
const pose = (f: number, az: number) => { const env = ramp(f, 12, 22) * (1 - 0.35 * ramp(f, 80, 96)), sh = env * Math.sin((2 * Math.PI * f) / 7), st = bump(f, 58, 70), feet = { R: feet0.R, L: { ...feet0.L, t: [feet0.L.t[0], feet0.L.t[1] + 0.42 * st, feet0.L.t[2]] as V3, p: 0.25 * st } };
  const fwd = tr(f, [0, 0], [8, 0.05], [15, -0.16], [26, 0.52], [36, 0.42], [48, -0.3], [57, -0.24], [70, 0.5], [80, 0.36], [95, 0.1]) + 0.032 * sh, on = ramp(f, 8, 18);
  const rest = (s: number): V3 => [0.62, 0.02 + 0.0 * s, 0.14];
  // the hands go from beside the body to the belly, then they are part of it
  const p0 = body({ m: BUYER, at, g: G, fwd, up: 0, R: { b: rest(1) }, L: { b: rest(-1) }, feet, head: { turn: az } }), arg = { m: BUYER, at, g: G, fwd, sd: 0.05 * Math.sin(f / 11) * env, up: -0.03 - 0.1 * Math.max(0, fwd) - 0.02 + 0.035 * sh - 0.03 * st, curl: 0.1 * Math.max(0, fwd) * 2, feet, air: { L: st > 0.02 }, eR: [0.95, -0.2, -0.35] as V3, eL: [0.95, -0.2, -0.35] as V3, head: { turn: az + 0.1 * Math.sin(f / 15), tilt: tr(f, [0, 0], [15, 0.07], [28, -0.2], [48, 0.2], [70, -0.18], [90, 0.06]) + 0.035 * sh, dy: 0 } };
  const q = body({ ...arg, R: { on: [0.3, 0.4, 0.07] }, L: { on: [0.44, 0.44, 0.07] } }), arc = Math.sin(Math.PI * on) * 0.16, h = (a: V3, b: V3): V3 => [mix(a[0], b[0], on) + Math.sin(G) * arc, mix(a[1], b[1], on), mix(a[2], b[2], on) + Math.cos(G) * arc]; return body({ ...arg, R: { w: h(p0.handR, q.handR) }, L: { w: h(p0.handL, q.handL) } }); };
export const laugh: Take = { frames: N, play: (f) => { const h0 = headAt({ m: BUYER, x: 0.14, z: Z, y: QY }), c = shot(h0, { az: 0.02 + 0.05 * ramp(f, 0, 95), el: 0.02, d: mix(3.3, 3.0, ramp(f, 0, 95)), fx: 0.41, fy: 0.44, fov: 52 }), az = Math.atan2(c.pos[0] - X, c.pos[2] - Z), p = pose(f, az), k = ramp(f, 30, 60);
    const ex = f < 7 ? E.doubt : f < 15 ? E.happy : { ...E.laugh, big: [1.25 + 0.05 * Math.sin(0.9 * f), 1.4 + 0.16 * Math.sin((2 * Math.PI * f) / 7)] as [number, number] }, cane = (o: { handR: V3 }): Prop[] => [{ t: "cane", hand: "R", tip: [o.handR[0], toD(QY) + 0.01, o.handR[2]] }];
    return { cam: c, cast: [{ m: BUYER, faceCam: false, pose: p, over: { seed: 2, ex, tears: k } }, who({ ...P, ex: f < 40 ? E.calm : E.sly, props: (o) => cane(o as never) }, f, c.pos)], feet: [{ m: BUYER, x: X, z: Z, y: QY }, P], aim: [12, [0, QY, -4]], minFace: 0.03 }; } };
void headM;
