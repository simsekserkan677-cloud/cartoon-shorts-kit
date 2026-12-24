// Template short · FILM: the shots of one place. t = frame of the shot, c = camera. Everything is a pure function of the frame: film_qc.mjs measures it without drawing.
import { act, crowd, E, film, headAt, mix, ramp, shot, tr, tv, walk, type Cut } from "../../../kit/cards";
import { DUMMY } from "../cast";
const cuts: Cut[] = [
  // walks on planted feet and stops softly; the camera goes with them, so nobody is cut by an edge
  { from: 0, to: 48, play: (t) => { const c = shot([mix(-0.3, 0.02, ramp(t, 0, 40)), 1.55, 0.05], { az: 0.25, el: 0.03, d: mix(3.4, 3.0, ramp(t, 0, 48)), fx: 0.48, fy: 0.24, fov: 50 }); return crowd(c, [walk(c, t, { m: DUMMY, from: [-0.5, -0.4], g: 0.75, v: 0.8, stop: 30, seed: 0, ex: E.warm })]); } },
  // waves: the hand is given beside the trunk [outwards, height over the hips, forwards] in D (0.5 m)
  { from: 48, to: 96, play: (t) => { const h = headAt({ m: DUMMY, x: 0.1, z: 0 }), c = shot(h, { az: -0.15, el: 0.02, d: mix(2.7, 2.4, ramp(t, 0, 48)), fx: 0.47, fy: 0.27, fov: 50 }); return crowd(c, [act(c, t, { m: DUMMY, x: 0.1, z: 0, g: 0.2, seed: 0, ex: t < 8 ? E.warm : E.happy, tilt: tr(t, [0, 0], [16, 0.07], [40, -0.04]), R: { b: tv(t, [0, [0.76, 0.12, 0.16]], [12, [0.95, 1.05, 0.3]], [22, [1.1, 1.08, 0.3]], [32, [0.93, 1.05, 0.3]], [44, [1.05, 1.06, 0.3]]) } })]); } },
];
export const yardFilm = film(cuts);
