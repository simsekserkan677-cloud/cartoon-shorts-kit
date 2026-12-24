// Colditz short · SCENE 10 (55-61.2 s): "Fifty-five years later, a team builds a copy from Bill's drawings. Bill, now eighty-three, watches."
// 10a the old yellow drawing in the clean workshop · 10b the team pulls new cloth over the wing · 10c old Bill on the airfield.
import type * as THREE from "three";
import { BILL_OLD, BUILDER, PILOT, VISITOR } from "../cast";
import { cam } from "../lib/act";
import { E } from "../lib/chars";
import { cloth, type Cloth } from "../lib/drape";
import { WY, wingAt } from "../lib/glider";
import { bump, mix, mixV, ramp } from "../lib/move";
import { crowdAt, TR } from "../lib/onlookers";
import { act, glide } from "../lib/play";
import type { Film } from "../lib/scene";
import type { ShopKit } from "../places/shop2000";
import { T } from "../timing";
import type { V3 } from "../../../kit/character/skeleton";
const PI = Math.PI, A0 = cam([0.12, 1.62, 3.9], [0.06, 1.18, -1.4], 48), A1 = cam([0.06, 1.62, 3.5], [0.05, 1.22, -1.4], 48), B0 = cam([-0.75, 1.95, 1.15], [0.05, 1.1, -3.7], 50), B1 = cam([0.35, 1.9, 0.95], [0.1, 1.14, -3.7], 50);
let sheet: Cloth, kit: ShopKit;
export const s10ab: Film<ShopKit> = { set: (scene, k) => { kit = k; sheet = cloth(k.chk, [1.5, 1.2], 0.56, 90, 60); (scene as THREE.Scene).add(sheet.m); k.easel.position.set(0.04, 0, -0.35); },
  view: (f) => { const a = f < T.s10b; kit.easel.visible = a; sheet.m.visible = !a;
    if (a) { const t = f - T.s10a, c = glide(ramp(t, -6, 48), A0, A1), pt = ramp(t, 8, 18), n = Math.sin(t / 6);
      const p = act(c, f, { m: PILOT, x: -0.68, z: 0.05, g: 0.4, seed: 1, ex: t < 18 ? { ...E.curious, gaze: [0.7, -0.1] } : { ...E.joy, gaze: [0.5, -0.1] }, look: 0.06, tilt: -0.04, L: { m: [mix(-0.36, -0.2, pt), mix(1.0, 1.24, pt) + 0.015 * n, mix(0.2, -0.16, pt)] }, R: { b: [0.48, 0.5, 0.4] } });
      const b = act(c, f, { m: BUILDER, x: 0.72, z: 0.05, g: -0.4, seed: 2, ex: t < 22 ? { ...E.awe, gaze: [-0.6, 0] } : { ...E.happy }, up: 0.015 * n, look: -0.06, tilt: 0.05, R: { b: [0.26, 0.92, 0.58] }, L: { b: [0.5, 0.46 + 0.03 * n, 0.42] } });
      return { c, who: [p, b] }; }
    const t = f - T.s10b, c = glide(ramp(t, -10, 86), B0, B1), tug = bump(t, 10, 22) + bump(t, 34, 46) + 0.6 * bump(t, 56, 66), pull = ramp(t, 4, 60), hm = bump(t % 14, 2, 9);
    // the cloth lies over the left part of the wing (+x) and comes down in front into the two hands of the builder
    const s0 = 0.35, s1 = 1.35, hand = (k: number): V3 => { const e = kit.at([mix(s0 + 0.18, s1 - 0.2, k), WY - 0.34 - 0.1 * tug, 0.86 + 0.06 * tug]); return e; };
    const b = act(c, f, { m: BUILDER, x: kit.at([0.86, 0, 1.42])[0], z: kit.at([0.86, 0, 1.42])[2], g: -0.12, seed: 2, ex: tug > 0.25 ? E.effort : E.smile, up: -0.03 - 0.05 * tug, fwd: -0.03 - 0.05 * tug, look: 0, R: { m: hand(0) }, L: { m: hand(1) } });
    const p = act(c, f, { m: PILOT, x: -0.62, z: -2.25, g: 0.3, seed: 1, ex: t < 40 ? { ...E.focus, gaze: [0.3, 0.2] } : E.happy, up: -0.03, look: 0.04, tilt: 0.04 * Math.sin(t / 8), R: { b: [0.56, 0.72 + 0.3 * hm, 0.42] }, L: { b: [0.34, 0.6, 0.55] }, props: [{ t: "hammer", hand: "R", dir: [0.05, 1, 0.1] }] });
    const v = act(c, f, { m: VISITOR, x: -1.15, z: -3.05, g: 0.4, seed: 3, ex: { ...E.awe, gaze: [0.5, -0.2] }, look: 0.03, tilt: -0.04, R: { b: [0.3, 0.86, 0.55] }, L: { b: [0.32, 0.84, 0.56] } });
    sheet.set((u, w) => { const x = mix(s0, s1, w), n = Math.sin(w * 19 + u * 6) * 0.5 + Math.sin(w * 37) * 0.3; if (u < 0.62) { const q = mix(0.72 - 0.2 * pull, 0.002, u / 0.62), g = wingAt(x, q, 0); return kit.at([x, g[1] + 0.012 + 0.012 * (1 - pull) * Math.abs(n), g[2]]); } const e = (u - 0.62) / 0.38, le = wingAt(x, 0.002, 0), H = mixV(b.R, b.L, w), A = kit.at([x, le[1] + 0.012, le[2] + 0.012]), P = mixV(A, H, e); return [P[0] + 0.015 * n * Math.sin(PI * e), P[1] - 0.07 * Math.sin(PI * e) * (1 - tug), P[2] + 0.03 * n * Math.sin(PI * e) * (1 - tug * 0.7) + 0.03]; });
    return { c, who: [v, p, b] }; } };
const F0 = cam([0.0, 2.5, 4.35], [0.0, 0.2, -3.2], 50), F1 = cam([-0.22, 2.1, 3.35], [-0.24, 0.72, -3.2], 50);
export const s10c: Film<{ tip: V3 }> = { set: (_s, k) => { tip = k.tip; }, view: (f) => { const t = f - T.s10c, c = glide(ramp(t, 0, 74), F0, F1), n = Math.sin(t / 9);
  const o = act(c, f, { m: BILL_OLD, x: -0.42, z: 0.72, g: 0.25, seed: 1, ex: t < 30 ? { ...E.moved } : { ...E.moved, gaze: [0.4, -0.3] }, alive: 0.8, R: { b: [0.62, 0.08, 0.34] }, L: { b: [0.24, 0.62 + 0.012 * n, 0.72] }, props: [{ t: "crook", hand: "R", tip: [-1.52, 0.02, 1.98], dir: -1 }] });
  const p = act(c, f, { m: PILOT, x: 0.41, z: 0.42, g: -0.25, seed: 2, ex: t < 34 ? E.warm : { ...E.smile, gaze: [-0.6, 0] }, look: -0.08 * ramp(t, 30, 40), tilt: 0.05 * ramp(t, 30, 40), L: { b: [0.72 + 0.06 * Math.sin(t / 3.6) * (1 - ramp(t, 36, 46)), mix(1.06, 0.5, ramp(t, 36, 50)), 0.5] } });
  const b = act(c, f, { m: BUILDER, x: tip[0] - 0.42, z: tip[2] + 0.16, g: 0.25, seed: 3, ex: E.smile, L: { m: [tip[0] - 0.06, tip[1] - 0.05, tip[2] + 0.08] } });
  return { c, who: [...crowdAt(c, f, TR), b, p, o] }; } };
let tip: V3 = [0, 0, 0];
