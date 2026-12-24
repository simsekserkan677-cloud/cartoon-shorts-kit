// Colditz short · SCENE 7 (38.4-46.1 s): "To launch it, they'll drop a bathtub full of concrete off the roof. As it falls, a rope pulls the plane into the air!"
// 7a on the roof Bill shows with his hand how the plane will fly over the runway · 7b = test c (takes/tplan.ts), frames 0-166 · 7c Bill and Jack in front of the drawing, open mouths.
import { BILL_YOUNG, JACK } from "../cast";
import { cam } from "../lib/act";
import { E } from "../lib/chars";
import { mix, ramp, tr, tv } from "../lib/move";
import { act, glide } from "../lib/play";
import type { Film } from "../lib/scene";
import { DECK } from "../places/roof";
import { PLAN_CUT } from "../takes/tplan";
import { T } from "../timing";
const A0 = cam([3.95, 1.9, 3.35], [-0.2, 1.16, -0.1], 51), A1 = cam([3.55, 1.86, 3.12], [-0.2, 1.24, -0.06], 51);
export const s7a: Film = { view: (f) => { const t = f - T.s7a, c = glide(ramp(t, -6, 48), A0, A1), go = ramp(t, 8, 30), w = Math.sin(t / 5);
  // his right hand is the plane: it runs over the planks and climbs
  const b = act(c, f, { m: BILL_YOUNG, x: 0.05, z: 0.56, y: DECK, g: 0.75, seed: 1, ex: t < 22 ? { ...E.smile, gaze: [-0.5, mix(0.4, -0.5, go)] } : E.joy, up: -0.02 - 0.05 * (1 - go), fwd: mix(0.09, -0.05, go), sd: mix(-0.05, 0.05, go), look: mix(-0.1, 0.02, go), tilt: mix(0.06, -0.05, go), R: { b: tv(t, [0, [0.34, 0.36, 0.62]], [8, [0.32, 0.34, 0.64]], [20, [0.66, 0.74, 0.5]], [31, [0.9, 1.34, 0.2]], [42, [0.92, 1.38 + 0.02 * w, 0.18]]) }, L: { b: [0.46, 0.56 + 0.02 * w, 0.42] } });
  const j = act(c, f, { m: JACK, x: 0.0, z: -0.62, y: DECK, g: 0.7, seed: 2, ex: t < 24 ? { ...E.curious, gaze: [-0.75, mix(0.5, -0.1, go)] } : { ...E.awe, gaze: [-0.6, -0.3] }, up: -0.03 + 0.03 * ramp(t, 24, 30), look: 0.1, tilt: tr(t, [0, 0.06], [30, -0.02]), R: { b: [mix(0.5, 0.3, ramp(t, 22, 31)), mix(0.35, 0.8, ramp(t, 22, 31)), mix(0.35, 0.56, ramp(t, 22, 31))] }, L: { b: [mix(0.46, 0.3, ramp(t, 23, 32)), mix(0.6, 0.82, ramp(t, 23, 32)), mix(0.4, 0.57, ramp(t, 23, 32))] } });
  return { c, who: [b, j] }; } };
const P0 = cam([-0.02, 1.62, 5.15], [-0.02, 1.42, 0], 50), P1 = cam([-0.02, 1.64, 4.75], [-0.02, 1.44, 0], 50);
export const s7c: Film & { live: (f: number) => number } = { live: (f) => f - T.s7b - PLAN_CUT, view: (f) => { const t = f - T.s7c, c = glide(ramp(t, -4, 26), P0, P1), hop = Math.max(0, Math.sin(t / 4.2)) * 0.03;
  const b = act(c, f, { m: BILL_YOUNG, x: 0.38, z: 1.3, g: -0.25, seed: 1, ex: { ...E.awe, gaze: [-0.55, -0.6] }, up: hop, look: -0.05, tilt: -0.05, R: { b: [0.5, 1.2 + 0.5 * hop, 0.42] }, L: { b: [0.6, 1.22 + 0.5 * hop, 0.36] } });
  const j = act(c, f, { m: JACK, x: -0.56, z: 1.05, g: 0.3, seed: 2, ex: { ...E.awe, gaze: [0.6, -0.5] }, look: 0.05, tilt: 0.05, up: -0.02, R: { b: [0.32, 0.8, 0.56] }, L: { b: [0.3, 0.82, 0.57] } });
  return { c, who: [b, j] }; } };
