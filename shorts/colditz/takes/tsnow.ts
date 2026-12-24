// Colditz short · TEST a: the snow outside the window flies UP. Two shots: the whole window with Bill beside it, then close. Bill leans on the sill, bored; a flake goes the wrong way; he looks, starts, follows it up with eyes and head, and points after it.
import { BILL_YOUNG } from "../cast";
import { cam, shot } from "../lib/act";
import { E, type Expr } from "../lib/chars";
import { bump, mix, ramp, tr, tv } from "../lib/move";
import { act, crowd, glide } from "../lib/play";
import type { Take } from "../lib/take";
import type { V3 } from "../../../kit/character/skeleton";
export const SNOW_N = 135, SNOW_CUT = 58;
const X: V3 = [0.46, 1.5, -1.8], A = shot(X, { az: -0.03, el: 0.02, ry: 0.088, fx: 0.615, fy: 0.40, fov: 48 }), Z = shot(X, { az: -0.01, el: 0.0, ry: 0.0975, fx: 0.592, fy: 0.405, fov: 48 });
const W0 = cam([0.05, 1.4, 1.3], [0.05, 1.37, -2.2], 46), W1 = cam([0.07, 1.4, 1.14], [0.07, 1.37, -2.2], 46);
export const tsnow: Take = { frames: SNOW_N, play: (f) => { const c = f < SNOW_CUT ? glide(ramp(f, -12, SNOW_CUT + 14), W0, W1) : glide(ramp(f, SNOW_CUT - 24, SNOW_N + 6), A, Z);
  // the eyes run up after a flake three times, the head follows a little later
  const gx = tr(f, [0, -0.1], [8, -0.1], [13, -0.95], [70, -0.85], [100, -0.8], [134, -0.7]), gy = tr(f, [0, 0.55], [8, 0.55], [13, 0.5], [20, 0.45], [34, -0.75], [44, -0.8], [50, 0.35], [55, 0.4], [70, -0.85], [82, -0.9], [134, -0.95]), up = tr(f, [0, 0.35], [12, 0.35], [38, -0.6], [48, -0.5], [57, 0.0], [76, -0.85], [134, -1]);
  const wow = ramp(f, 14, 21), ex: Expr = f < 14 ? { ...E.calm, droop: 0.3 * (1 - ramp(f, 8, 13)), gaze: [gx, gy] } : f < 58 ? { eye: "wide", mouth: "o", brow: { ang: 0.12, h: mix(0.03, 0.085, wow) }, quirk: 0.03 * wow, gaze: [gx, gy] } : { eye: "wide", mouth: "gape", brow: { ang: 0.18, h: 0.09 }, gaze: [gx, gy] };
  const start = bump(f, 13, 27), lean = ramp(f, 26, 46) * (1 - ramp(f, 56, 72)), one = f < SNOW_CUT, bx = one ? 0.26 : 0.46, R = one ? ([-0.17, 1.055, -2.12] as V3) : tv(f, [58, [-0.03, 1.0, -2.02]], [69, [-0.05, 1.2, -1.86]], [82, [0.0, 1.5, -1.86]], [94, [0.01, 1.55, -1.87]], [134, [0.01, 1.58, -1.87]]), wob = 0.012 * Math.sin(f / 5) * ramp(f, 76, 86);
  const w = act(c, f, { m: BILL_YOUNG, x: bx, z: -1.8, g: -0.42, seed: 1, ex, up: -0.03 + 0.05 * start - 0.02 * lean, sd: 0.05 + 0.05 * lean - 0.05 * ramp(f, 60, 78), fwd: 0.02 - 0.05 * start - 0.04 * ramp(f, 62, 80), look: mix(-0.06, -0.3, ramp(f, 12, 26)), tilt: -0.04 * up, R: { m: [R[0], R[1] + wob, R[2]] }, L: { b: [mix(0.6, 0.5, ramp(f, 14, 26)) + 0.08 * ramp(f, 58, 74), mix(0.1, 0.72, ramp(f, 14, 28)) + 0.03 * start + 0.16 * ramp(f, 58, 74) + 0.025 * Math.sin(f / 7) * ramp(f, 20, 40), mix(0.2, 0.48, ramp(f, 14, 26)) - 0.1 * ramp(f, 58, 74)] }, eR: [0.55, -0.85, 0.15], over: { wind: 0.5 } });
  return crowd(c, [w]); } };
