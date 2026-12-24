// Colditz short · SCENES 3 and 4 (18.6-29.5 s): "Then a pilot named Bill looks out the window and sees the snow. The snow isn't falling. It's flying up! The rising wind could carry a glider, a plane with no engine, to freedom."
// 3a Bill is bored at the table · 3b = test a (takes/tsnow.ts), all 135 frames · 4a he holds up a folded paper plane in front of the flying snow · 4b outside: it sails over the river · 4c Bill and Jack smile at each other.
import { BILL_YOUNG, JACK } from "../cast";
import { cam } from "../lib/act";
import { paperPlane } from "../lib/bits";
import { E } from "../lib/chars";
import { mix, mixV, ramp, tr, tv } from "../lib/move";
import { act, glide } from "../lib/play";
import type { Film } from "../lib/scene";
import { T } from "../timing";
import type * as THREE from "three";
import type { V3 } from "../../../kit/character/skeleton";
const A0 = cam([-0.1, 1.62, 3.75], [-0.22, 0.6, -2], 46), A1 = cam([-0.14, 1.6, 3.45], [-0.24, 0.62, -2], 46);
export const s3a: Film = { view: (f) => { const t = f - T.s3a, c = glide(ramp(t, -6, 56), A0, A1), turn = ramp(t, 24, 38), sigh = Math.sin(t / 10);
  // he sits behind the table on a stool, one arm on the wood, the other plays with a piece of chess; then he looks round to the window
  const b = act(c, f, { m: BILL_YOUNG, x: -0.34, z: 0.2, g: 0.12, seed: 1, up: -0.52 + 0.01 * sigh, fwd: 0.1 - 0.06 * turn, sd: 0.05 - 0.09 * turn, ex: t < 26 ? { ...E.sleepy, gaze: [0.1, 0.5] } : { ...E.curious, gaze: [0.75, -0.1] }, look: mix(-0.04, 0.3, turn), tilt: mix(0.13, -0.03, turn), R: { m: [-0.72, 0.83, 0.74] }, L: { m: [0.02 + 0.03 * Math.sin(t / 6), 0.86 + 0.02 * Math.abs(Math.sin(t / 6)), 0.72] }, eR: [1, -0.4, -0.2], eL: [1, -0.4, -0.2] });
  return { c, who: [b] }; } };
// ---- scene 4, in the room; outside the snow flies up ----
let pp: THREE.Group;
const F0 = cam([0.02, 1.4, 1.3], [0.02, 1.24, -2.2], 48), F1 = cam([0.02, 1.42, 1.05], [0.02, 1.27, -2.2], 48), G0 = cam([0.0, 1.42, 1.5], [0.02, 1.26, -2.2], 46), G1 = cam([0.0, 1.42, 1.25], [0.02, 1.28, -2.2], 46);
export const s4room: Film<unknown> = { set: (scene) => { pp = paperPlane(0.34); scene.add(pp); },
  view: (f) => { if (f < T.s4b) { const t = f - T.s4a, c = glide(ramp(t, -6, 56), F0, F1), up = ramp(t, 10, 34), R: V3 = tv(t, [0, [-0.18, 1.2, -1.5]], [10, [-0.2, 1.18, -1.5]], [24, [-0.22, 1.32, -1.5]], [36, [-0.24, 1.46, -1.5]], [50, [-0.23, 1.49, -1.5]]);
      const b = act(c, f, { m: BILL_YOUNG, x: 0.24, z: -1.72, g: -0.36, seed: 1, ex: t < 12 ? { ...E.curious, gaze: [-0.6, 0.4] } : { ...E.joy, gaze: [-0.65, mix(0.3, -0.5, up)] }, look: -0.16, tilt: -0.04 * up, R: { m: R }, L: { b: [0.42, mix(0.86, 0.6, up), 0.5] } });
      pp.visible = true; pp.position.set(b.R[0] - 0.005, b.R[1] + 0.055, b.R[2] + 0.06); pp.rotation.set(-0.35 - 0.35 * up + 0.05 * Math.sin(t / 4), -0.95, 0.32 + 0.06 * Math.sin(t / 5)); pp.scale.setScalar(1.15); return { c, who: [b] }; }
    const t = f - T.s4c, c = glide(ramp(t, -6, 42), G0, G1), nod = Math.sin(t / 3.4);
    const b = act(c, f, { m: BILL_YOUNG, x: 0.27, z: -1.5, g: -0.5, seed: 1, ex: { ...E.joy, gaze: [-0.75, -0.25] }, look: -0.12, tilt: 0.05, up: 0.025 * Math.sin(t / 3.6), R: { b: [0.48 + 0.06 * Math.sin(t / 5), 0.93 + 0.09 * Math.sin(t / 5 + 1), 0.7] }, L: { b: [0.44, 0.8 + 0.05 * Math.sin(t / 4), 0.46] } });
    const j = act(c, f, { m: JACK, x: -0.4, z: -1.66, g: 0.5, seed: 2, ex: t < 9 ? { ...E.awe, gaze: [0.75, 0.3] } : { ...E.happy }, up: -0.1 + 0.035 * nod, look: 0.12, tilt: -0.05 + 0.05 * nod, R: { b: [0.46, 0.62 + 0.06 * nod, 0.42] }, L: { b: [0.24, 0.98 + 0.02 * nod, 0.56] } });
    pp.visible = true; const m = mixV(b.R, j.L, 0.5); pp.scale.setScalar(1.0); pp.position.set(mix(b.R[0], j.L[0], 0.0), b.R[1] + 0.06, b.R[2] + 0.07); void m; pp.rotation.set(-0.42, -1.1 + 0.05 * Math.sin(t / 6), 0.35 + 0.14 * Math.sin(t / 5)); return { c, who: [j, b] }; } };
void tr;
