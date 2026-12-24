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
const PI = Math.PI, A0 = cam([0.1, 1.7, 4.45], [0.05, 1.08, -1.4], 48), A1 = cam([0.05, 1.68, 4.05], [0.04, 1.12, -1.4], 48), B0 = cam([0.55, 1.95, 1.9], [1.58, 0.94, -3.2], 50), B1 = cam([1.0, 1.9, 1.6], [1.58, 0.97, -3.2], 50), D0 = cam([1.35, 1.8, 2.2], [-0.42, 0.98, -2.6], 50), D1 = cam([1.05, 1.78, 2.0], [-0.42, 1.02, -2.6], 50);
let sheet: Cloth, kit: ShopKit;
export const s10ab: Film<ShopKit> = { set: (scene, k) => { kit = k; sheet = cloth(k.chk, [1.5, 1.2], 0.56, 90, 60); (scene as THREE.Scene).add(sheet.m); },
  view: (f) => { const a = f < T.s10b, dd = f >= T.s10b2; kit.easel.visible = a || dd; sheet.m.visible = !a; kit.easel.position.set(dd ? -0.75 : 0.04, 0, dd ? -1.35 : -0.75); kit.easel.rotation.y = dd ? 0.5 : 0; { const p = a ? [0.08, 2.15, 0] : dd ? [0.62, 0.42, 0.34] : [1.12, -0.12, -0.16]; kit.front.position.set(p[0], 0, p[1]); kit.front.rotation.y = p[2]; }
    if (a) { const t = f - T.s10a, c = glide(ramp(t, -6, 48), A0, A1), pt = ramp(t, 8, 18), n = Math.sin(t / 6);
      const p = act(c, f, { m: PILOT, x: -0.68, z: -0.35, g: 0.4, seed: 1, ex: t < 18 ? { ...E.curious, gaze: [0.7, -0.1] } : { ...E.joy, gaze: [0.5, -0.1] }, look: 0.06, tilt: -0.04, L: { m: [mix(-0.36, -0.2, pt), mix(1.0, 1.24, pt) + 0.015 * n, mix(-0.2, -0.56, pt)] }, R: { b: [0.48, 0.5, 0.4] } });
      const b = act(c, f, { m: BUILDER, x: 0.68, z: -0.35, g: -0.4, seed: 2, ex: t < 22 ? { ...E.awe, gaze: [-0.6, 0] } : { ...E.happy }, up: 0.015 * n, look: -0.06, tilt: 0.05, R: { b: [0.26, 0.92, 0.58] }, L: { b: [0.5, 0.46 + 0.03 * n, 0.42] } });
      return { c, who: [p, b], put: [[0.08, 0, 2.15, 1.9, 0.9]] }; }
    // the cloth lies over the left part of the wing (+x) and comes down in front into the hands of two people
    const t = dd ? 60 : f - T.s10b, tug = dd ? 0 : bump(t, 8, 18) + 0.8 * bump(t, 24, 34), pull = ramp(t, 2, 36), s0 = 0.9, s1 = 2.15, hand = (k: number): V3 => kit.at([mix(s0 + 0.42, s1 - 0.4, k), WY - 0.38 - 0.1 * tug, 0.86 + 0.06 * tug]), H0 = hand(0), H1 = hand(1);
    const flow = (R: V3, L: V3) => sheet.set((u, w) => { const x = mix(s0, s1, w), n = Math.sin(w * 19 + u * 6) * 0.5 + Math.sin(w * 37) * 0.3; if (u < 0.62) { const q = mix(0.72 - 0.2 * pull, 0.002, u / 0.62), g = wingAt(x, q, 0); return kit.at([x, g[1] + 0.012 + 0.012 * (1 - pull) * Math.abs(n), g[2]]); } const e = (u - 0.62) / 0.38, le = wingAt(x, 0.002, 0), H = mixV(R, L, w), A = kit.at([x, le[1] + 0.012, le[2] + 0.012]), P = mixV(A, H, e); return [P[0] + 0.012 * n * Math.sin(PI * e), P[1] - 0.06 * Math.sin(PI * e) * (1 - tug) - 0.03 * Math.sin(PI * w) * e, P[2] + 0.025 * n * Math.sin(PI * e) * (1 - tug * 0.7) + 0.03 - 0.085 * e * e]; });
    if (!dd) { const c = glide(ramp(t, -6, 46), B0, B1), q = kit.at([0.86, 0, 1.32]), r = kit.at([2.2, 0, 1.3]);
      const v = act(c, f, { m: VISITOR, x: q[0], z: q[2], g: 0.3, seed: 3, ex: tug > 0.3 ? E.effort : { ...E.focus, gaze: [0.5, 0.2] }, fwd: -0.03 - 0.05 * tug, up: -0.03 - 0.04 * tug, look: 0.03, tilt: -0.04, L: { m: H0 }, R: { b: [0.46, 0.42, 0.42] } });
      const b = act(c, f, { m: BUILDER, x: r[0], z: r[2], g: -0.35, seed: 2, ex: tug > 0.3 ? { ...E.effort } : E.happy, fwd: -0.03 - 0.05 * tug, up: -0.03 - 0.04 * tug, look: -0.03, tilt: 0.05, R: { m: H1 }, L: { b: [0.5, 0.5, 0.4] } });
      flow(v.L, b.R); return { c, who: [v, b], put: [[1.12, 0, -0.12, 1.9, 0.9]] }; }
    // 10b2: the pilot compares the plane with the old drawing
    const u = f - T.s10b2, c = glide(ramp(u, -6, 42), D0, D1), ok = ramp(u, 14, 24), p = act(c, f, { m: PILOT, x: 0.12, z: -1.0, g: 0.45, seed: 1, ex: u < 16 ? { ...E.curious, gaze: [-0.75, 0] } : { ...E.happy }, look: -0.04, tilt: mix(-0.06, 0.05, ok), up: 0.02 * ok, R: { b: [mix(0.62, 0.7, ok), mix(0.98, 0.86, ok) + 0.02 * Math.sin(u / 4), 0.4] }, L: { b: [0.44, 0.72, 0.46] } });
    const H2 = kit.at([s0 + 0.1, WY - 0.45, 0.52]), H3 = kit.at([s1 - 0.1, WY - 0.45, 0.52]); flow(H2, H3); return { c, who: [p], put: [[0.62, 0, 0.42, 1.9, 0.9, 0.34]] }; } };
const F0 = cam([0.0, 2.5, 4.35], [0.0, 0.16, -3.2], 50), F1 = cam([-0.05, 2.24, 3.85], [-0.07, 0.24, -3.2], 50);
export const s10c: Film<{ tip: V3 }> = { set: (_s, k) => { tip = k.tip; }, view: (f) => { const t = f - T.s10c, c = glide(ramp(t, 0, 74), F0, F1), n = Math.sin(t / 9);
  const o = act(c, f, { m: BILL_OLD, x: -0.42, z: 0.72, g: 0.25, seed: 1, ex: t < 30 ? { ...E.moved } : { ...E.moved, gaze: [0.4, -0.3] }, alive: 0.8, R: { b: [0.62, 0.08, 0.34] }, L: { b: [0.54, 0.02 + 0.012 * n, 0.3] }, props: [{ t: "crook", hand: "R", tip: [-1.52, 0.02, 1.98], dir: -1 }] });
  const p = act(c, f, { m: PILOT, x: 0.36, z: 0.42, g: -0.25, seed: 2, ex: t < 34 ? E.warm : { ...E.smile, gaze: [-0.6, 0] }, look: -0.08 * ramp(t, 30, 40), tilt: 0.05 * ramp(t, 30, 40), L: { b: [0.72 + 0.06 * Math.sin(t / 3.6) * (1 - ramp(t, 36, 46)), mix(1.06, 0.8, ramp(t, 36, 50)), 0.5] }, R: { b: [0.3, 0.84, 0.56] } });
  const b = act(c, f, { m: BUILDER, x: tip[0] - 0.42, z: tip[2] + 0.16, g: 0.25, seed: 3, ex: E.smile, L: { m: [tip[0] - 0.06, tip[1] - 0.05, tip[2] + 0.08] } });
  return { c, who: [...crowdAt(c, f, TR), b, p, o] }; } };
let tip: V3 = [0, 0, 0];
