// Colditz short · SCENES 8 and 9 (46.1-55 s): "By spring 1945, it's ready. But American soldiers free the castle first. The plane disappears, and the prison is now a museum."
// 8a the finished plane, the men step back · 8b the gate opens, an American walks in and waves · 8c caps fly · 9a the empty attic, a scrap of cloth · 9b the castle today · 9c the glass case.
import * as THREE from "three";
import { AMERICAN, BILL_YOUNG, BOY, FATHER, JACK, JERKIN, MUSCLE, TUBBY } from "../cast";
import { rand } from "../../goddard/lib/set";
import { cam } from "../lib/act";
import { looseCap } from "../lib/bits";
import { E, type Member } from "../lib/chars";
import { cloth, type Cloth } from "../lib/drape";
import { horseStand, stand } from "../lib/glider";
import { bump, mix, ramp, tr, tv } from "../lib/move";
import { act, glide, type Who } from "../lib/play";
import type { Film } from "../lib/scene";
import { walk } from "../lib/walk";
import type { AtticFilm } from "../places/attic";
import { bankY } from "../places/castle";
import { GATE, type YardFilm } from "../places/yard";
import { T } from "../timing";
import type { V3 } from "../../../kit/character/skeleton";
const PI = Math.PI;
// ---- 8a, 9a: the attic ----
let scrap: Cloth, left: THREE.Group;
const A0 = cam([0.05, 2.08, 1.45], [0.0, 0.89, -4.4], 54), A1 = cam([0.0, 2.24, 1.95], [0.03, 0.96, -4.4], 54), D0 = cam([0.35, 1.86, 1.15], [0.02, 1.0, -3.6], 50), D1 = cam([0.2, 1.8, 0.75], [0.02, 1.04, -3.6], 50);
export const s89attic: AtticFilm = { set: (k) => { scrap = cloth(k.chk, [0.42, 0.34], 0.42, 26, 22); k.scene.add(scrap.m); // what is left: the trestles of the plane, one fallen over
    left = new THREE.Group(); for (const [x, z, r, s] of [[-1.25, -4.35, 0.2, 1], [1.5, -4.7, -0.2, 2]] as const) { const q = stand(1.5, 0.5, s); q.position.set(x, 0, z); q.rotation.y = r; left.add(q); } const h = horseStand(0.34, 0.7, 1); h.position.set(0.25, 0, -4.1); h.rotation.y = 0.35; left.add(h); k.scene.add(left); },
  view: (f, k) => { const gone = f >= T.s9a; left.visible = scrap.m.visible = gone;
    if (!gone) { const t = f - T.s8a, c = glide(ramp(t, 2, 62), A0, A1), ok = ramp(t, 40, 52), u = (s: number, p: number) => Math.sin(t / p + s), tap = bump(t % 9, 1, 6) * (1 - ramp(t, 20, 26));
      const bill = act(c, f, { m: BILL_YOUNG, x: 0.16, z: -2.5, g: 0.02, seed: 1, ex: t < 24 ? { ...E.focus, gaze: [-0.4, -0.3] } : t < 44 ? { ...E.relief } : E.joy, up: -0.02 + 0.03 * ok, tilt: 0.05 * u(0, 9), R: { b: tv(t, [0, [0.24, 1.0, 0.62]], [24, [0.24, 1.0, 0.62]], [36, [0.44, 0.6, 0.5]], [50, [0.72, 1.18, 0.3]]) }, L: { b: tv(t, [0, [0.4, 0.62, 0.5]], [40, [0.42, 0.6, 0.45]], [52, [0.74, 1.2, 0.3]]) } });
      const j = act(c, f, { m: JACK, x: 0.74, z: -3.2, g: -0.25, seed: 2, ex: t < 40 ? { ...E.proud } : E.happy, up: 0.02 * ok * Math.max(0, u(1, 3)), look: -0.04, tilt: 0.04 * u(2, 8), R: { b: [mix(0.36, 0.44, ok), mix(0.86, 1.02, ok), 0.5] }, L: { b: [0.52, 0.55 + 0.03 * u(3, 7), 0.4] } });
      const m = act(c, f, { m: MUSCLE, x: -0.92, z: -3.3, g: 0.25, seed: 5, ex: t < 40 ? E.firm : E.proud, look: 0.04, tilt: -0.03 * u(1, 10), R: { b: [mix(0.5, 0.6, ok), mix(0.42 + 0.12 * tap, 1.12, ok), 0.4] }, L: { b: [0.24, 0.92, 0.62] }, props: [{ t: "hammer", hand: "R", dir: [0.1, 1, 0.05] }] });
      const tb = act(c, f, { m: TUBBY, x: -0.42, z: -2.15, g: 0.2, seed: 3, ex: t < 44 ? { ...E.yum } : E.joy, up: 0.025 * ok * Math.max(0, u(2.2, 2.7)), tilt: 0.05 * u(2, 7), L: { b: [0.28, 0.7, 0.74] }, R: { b: [mix(0.46, 0.62, ok), mix(0.8, 0.98, ok) + 0.07 * u(0.5, 4) * (1 - ok), 0.55] }, props: [{ t: "bowl", hand: "L", full: 0.4 }, { t: "spoon", hand: "R", load: t < 40, dir: [0.05, 1, 0.1] }] });
      return { c, who: [m, j, bill, tb], side: "in", plane: "done", cloth: true, lamps: 1.2, hemi: 0.72 }; }
    const t = f - T.s9a, c = glide(ramp(t, -6, 44), D0, D1), see = ramp(t, 12, 24), shrug = ramp(t, 22, 31), sw = 0.05 * Math.sin(t / 5), hx = 0.1, a = act(c, f, { m: AMERICAN, x: 0.02, z: -2.55, g: 0.08, seed: 1, ex: t < 14 ? { ...E.curious, gaze: [-0.5, 0.6] } : { ...E.puzzled, gaze: [0.6, -0.2] }, look: mix(-0.1, 0.16, see), tilt: mix(0.06, -0.09, see), up: 0.03 * shrug, R: { b: [0.36, 0.78, 0.6] }, L: { b: [mix(0.36, 0.74, shrug), mix(0.78, 0.94, shrug), mix(0.6, 0.42, shrug)] } }); void hx;
    // the scrap hangs from his right hand, its other corner from the left one until he lets go
    const R = a.R, L0: V3 = [R[0] + 0.36, R[1], R[2]], Lp: V3 = [mix(a.L[0], L0[0] - 0.2, shrug), mix(a.L[1], R[1] - 0.24, shrug), mix(a.L[2] + 0.02, R[2] + 0.02, shrug)]; scrap.set((p, q) => { const x = mix(R[0], Lp[0], p), y = mix(R[1], Lp[1], p) - 0.05 * Math.sin(PI * p) * (1 - shrug), dn = 0.32 * q * (1 - 0.25 * p * shrug); return [x + sw * q + 0.012 * Math.sin(p * 22) * q + 0.018 * Math.sin(q * 26 + p * 9) * (p > 0.9 || q > 0.94 ? 1 : 0), y - dn, R[2] + 0.07 + 0.025 * Math.sin(p * 15 + 1) * (0.3 + q) + 0.02 * q]; });
    k.put(-1.25, 0, -4.35, 0.7, 0.7); k.put(1.5, 0, -4.7, 0.7, 0.7); k.put(0.25, 0, -4.1, 1.0, 0.6);
    return { c, who: [a], side: "in", plane: "none", empty: true, lamps: 0.75, hemi: 0.7 }; } };
// ---- 8b, 8c: the courtyard in spring ----
const Y0 = cam([0.35, 1.62, -0.75], [0.0, 1.32, GATE.z], 46), Y1 = cam([0.2, 1.6, -1.35], [0.0, 1.3, GATE.z], 46), C0 = cam([0.0, 1.75, 4.5], [0.03, 1.08, -1.5], 50), C1 = cam([0.0, 1.7, 4.2], [0.03, 1.12, -1.5], 50);
let caps: THREE.Object3D[] = [];
const THROW: { m: Member; x: number; z: number; g: number; at: number; cap: number; col: string; seed: number; h: number }[] = [{ m: TUBBY, x: -0.42, z: -0.1, g: 0.2, at: 8, cap: 0, col: "#7A6448", seed: 3, h: 1.16 }, { m: BILL_YOUNG, x: 0.54, z: -0.05, g: -0.15, at: 5, cap: 2, col: "#8C9C5C", seed: 1, h: 1.24 }, { m: JACK, x: -0.46, z: -1.65, g: 0.05, at: 11, cap: 1, col: "#B5472F", seed: 2, h: 1.62 }];
export const yardSpring: YardFilm = { set: (scene) => { caps = THROW.map((q) => { const o = looseCap(q.cap, q.col); o.scale.setScalar(0.85); scene.add(o); return o; }); },
  view: (f) => { const c8 = f >= T.s8c; caps.forEach((o) => { o.visible = c8; });
    if (!c8) { const t = f - T.s8b, c = glide(ramp(t, -4, 48), Y0, Y1), th = tr(t, [0, 0.66], [6, 0.86], [20, 1.42], [38, 1.5]), wv = Math.sin(t / 3.1);
      const a = walk(c, t, { m: AMERICAN, g: 0.06, from: [-0.1, -7.5], v: 1.15, seed: 1, ex: t < 12 ? E.smile : E.happy, look: 0.02, tilt: 0.04 * wv, L: { b: [mix(0.5, 0.86, ramp(t, 8, 18)) + 0.13 * wv * ramp(t, 14, 20), mix(0.3, 1.04, ramp(t, 6, 18)), 0.32] }, R: { b: [0.26, 0.86, 0.52] } });
      return { c, who: [a], gate: th }; }
    const t = f - T.s8c, c = glide(ramp(t, -6, 54), C0, C1), who: Who[] = THROW.map((q, i) => { const dip = bump(t, q.at - 7, q.at + 1), fl = t >= q.at && t < q.at + 26, up = ramp(t, q.at - 3, q.at + 2), hop = 0.075 * Math.max(0, Math.sin((t - q.at) / 4.1 + i)) * up, wv = 0.08 * Math.sin(t / 3.4 + i * 2);
      const h: V3 = [0.62 * q.m.body.w + 0.16 + wv * 0.4, mix(q.h - (i === 2 ? 0.25 : 0.42), q.h, up) - 0.2 * dip, 0.3], o: V3 = [0.6 * q.m.body.w + 0.16, mix(0.5, 0.72, up) + wv, 0.42], left0 = i === 1, w = act(c, f, { m: q.m, x: q.x, z: q.z, g: q.g, seed: q.seed, ex: fl ? E.joy : i === 2 ? E.laugh : E.happy, up: -0.03 - 0.06 * dip + hop, tilt: 0.05 * Math.sin(t / 6 + i * 2), look: 0, R: { b: left0 ? o : h }, L: { b: left0 ? h : o } }), H = left0 ? w.L : w.R, cp = caps[i], u = t - q.at, G = 0.0109, V = (G * 26) / 2; void rand;
      const y = u > 0 && u < 26 ? V * u - (G * u * u) / 2 : 0; cp.position.set(H[0], H[1] + 0.045 + y, H[2] - 0.075); /* behind the hand: the round hand is seen whole */ cp.rotation.set(y ? 0.35 * Math.sin((u / 26) * PI) : 0, [0.3, 0.2, 0][i] + (y ? 0.5 * Math.sin((u / 26) * 2 * PI) : 0), (left0 ? -1 : 1) * (y ? 0.2 + 0.7 * Math.sin((u / 26) * PI) : 0.2)); return w; });
    const am = act(c, f, { m: AMERICAN, x: 0.08, z: -2.6, g: 0.0, seed: 6, ex: E.happy, tilt: 0.05 * Math.sin(t / 7), R: { b: [0.52, 0.66, 0.42] }, L: { b: [0.5, 0.6 + 0.03 * Math.sin(t / 5), 0.42] } }); void JERKIN;
    return { c, who: [am, who[2], who[0], who[1]], gate: 1.5 }; } };
// ---- 9b: the castle today ----
const E0 = cam([0.0, 1.42, 4.75], [0.0, 1.56, -1], 51), E1 = cam([0.0, 1.4, 4.45], [0.0, 1.57, -1], 51);
export const s9b: Film = { view: (f) => { const t = f - T.s9b, c = glide(ramp(t, -4, 32), E0, E1), w = Math.sin(t / 3.6);
  const a = act(c, f, { m: FATHER, x: -0.8, z: -0.4, y: bankY(-0.8, -0.4), g: 0.35, seed: 1, ex: { ...E.awe, gaze: [0.4, -0.5] }, sd: 0.03 * w, tilt: 0.04 * w, L: { b: [0.24, 0.92, 0.55] }, R: { b: [0.5, 0.56 + 0.07 * w, 0.42] } });
  const b = act(c, f, { m: BOY, x: -0.14, z: -0.58, y: bankY(0.2, -0.6) + 0.5, g: -0.05, seed: 2, ex: E.happy, up: -0.02 + 0.05 * Math.max(0, w), tilt: 0.06 * w, R: { b: [0.62 + 0.05 * w, 1.12 + 0.1 * w, 0.25] }, L: { b: [0.4, 0.46, 0.42] } });
  return { c, who: [a, b] }; } };
// ---- 9c: the glass case ----
const M0 = cam([0.1, 1.66, 4.1], [0.05, 0.86, -1.2], 50), M1 = cam([0.05, 1.62, 3.75], [0.04, 0.9, -1.2], 50);
export const s9c: Film = { view: (f) => { const t = f - T.s9c, c = glide(ramp(t, -4, 44), M0, M1), lean = ramp(t, 4, 18), w = Math.sin(t / 4);
  const b = act(c, f, { m: BOY, x: -0.58, z: 0.2, g: 0.5, seed: 1, ex: t < 14 ? { ...E.awe, gaze: [0.6, -0.4] } : { ...E.joy, gaze: [0.5, -0.4] }, up: 0.06 * lean, fwd: 0.02, tilt: -0.05 * lean, look: 0.1, L: { b: tv(t, [0, [0.24, 0.92, 0.62]], [5, [0.26, 0.92, 0.62]], [15, [0.6, 1.08, 0.6]], [22, [0.62, 1.16, 0.58]], [38, [0.58, 1.06, 0.6]]) }, R: { b: [0.44, 0.66 + 0.06 * w, 0.42] } });
  const d = act(c, f, { m: FATHER, x: 0.62, z: -0.02, g: -0.4, seed: 2, ex: t < 20 ? { ...E.curious, gaze: [-0.7, 0.2] } : { ...E.smile, gaze: [-0.6, 0.2] }, look: -0.08, up: 0.02 * w, tilt: 0.05 + 0.04 * w, R: { b: [0.22, 1.0 + 0.02 * w, 0.62] }, L: { b: [0.5, 0.4 + 0.06 * w, 0.4] } });
  return { c, who: [d, b] }; } };
