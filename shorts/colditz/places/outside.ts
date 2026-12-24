// Colditz short · OUTSIDE BILL'S WINDOW, high over the river (scene 4b): the white wall with the window on the left, the valley deep below, snow that flies up, a paper plane.
// The wall is the plane x = -1 (it looks to +x); the window: z -1.65 … -0.45, y 0 … 1.5. The lens looks to -z.
import * as THREE from "three";
import type { Cam, Place, PlaceBuilder } from "../lib/stage";
import { act, type Who } from "../lib/play";
import { cam } from "../lib/act";
import { glide } from "../lib/play";
import { E } from "../lib/chars";
import { BILL_YOUNG } from "../cast";
import { openAir } from "../../parker/lib/world";
import { Bag } from "../../mitchell/lib/bag";
import { paperPlane } from "../lib/bits";
import { castleKit, windowOf } from "../lib/castle";
import { fbm, ground, noise, scan, skyAt } from "../lib/land";
import { mix, ramp } from "../lib/move";
import { updraft } from "../lib/updraft";
import { valley } from "../lib/valley";
import { worldUV } from "../../parker/lib/surface";
import type { V3 } from "../../../kit/character/skeleton";
const PI = Math.PI, WX = -1, TH = 0.5, Z0 = -1.65, Z1 = -0.45, H = 1.5, /** the corner of the building (−z) */ ZE = 2.35;
/** way of the paper plane, u = 0..1 (m) */
const P = [[-0.5, 1.02, -0.66], [-0.2, 1.1, -0.45], [0.02, 0.96, -0.35], [0.18, 0.98, -0.6], [0.2, 1.16, -1.0], [0.08, 1.45, -1.5], [-0.12, 1.75, -1.9]].map((p) => new THREE.Vector3(...(p as V3)));
const curve = new THREE.CatmullRomCurve3(P, false, "centripetal");
const C0 = cam([1.3, 1.16, 2.62], [-0.72, 0.46, -2.0], 52), C1 = cam([1.2, 1.18, 2.42], [-0.7, 0.54, -2.0], 52), way = (k: number) => 0.06 + 0.9 * k ** 0.92;
/** lens and Bill at frame t of n (f = film frame) */
export const outsideCast = (t: number, n: number, f: number): { c: Cam; who: Who[] } => {
  // Bill leans out over the sill; elbows on it, eyes on the plane
  const p = curve.getPointAt(Math.min(1, way(t / n))), c = glide(ramp(t, -8, n + 10), C0, C1), gx = Math.max(-0.2, Math.min(0.8, p.x * 0.9)), b1 = act(c, f, { m: BILL_YOUNG, x: WX - 0.2, z: -0.98, y: -0.86, g: 1.15, seed: 1, ex: t < 30 ? { ...E.joy, gaze: [0.7, mix(-0.1, -0.35, gx)] } : { ...E.awe, gaze: [0.6, -0.5] }, fwd: 0.42 + 0.03 * Math.sin(t / 7), up: 0.03 * Math.sin(t / 5), look: 0.22, tilt: 0.07 * Math.sin(t / 7), R: { m: [WX + 0.12, 0.13, -0.62] }, L: { m: [WX + 0.17 + 0.05 * Math.sin(t / 3.6), 0.65 + 0.045 * Math.sin(t / 3.6 + 1), -1.25] }, eR: [0.9, 0.2, -0.4], eL: [0.6, -0.8, -0.2], over: { wind: 0.7 } });
  return { c, who: [b1] }; };
export const outsidePlace = (from: number, to: number): PlaceBuilder => async (scene, gl): Promise<Place> => { const L: V3 = [0.72, 0.5, 0.5];
  const w = await openAir(scene, gl, { sky: "industrial_sunset_puresky", sunU: 0.6, skyOff: skyAt(0.74, 0.6, L), sun: L, sunCol: "#FFE0B8", sunK: 3.3, env: 0.8, hemi: ["#C4D4F2", "#A6A2AA", 0.9], haze: ["#C9D0DE", 0.0024], glow: 0.35, gain: 1.12, tint: "#F4F4FA", sea: null, size: 5, at: [-0.5, 0.6, -1], map: 4096 });
  const k = await castleKit("winter", { close: true }); (k.roof as THREE.MeshStandardMaterial).color.multiplyScalar(1.9); k.clay = k.roof;   // slate only: red tiles between patches of snow looked like blood
  const val = await valley("winter", k, { houses: 60, near: 10 }); val.g.position.set(0, 4, 0); scene.add(val.g); const snow = await scan("snow_02", { tint: "#FFFFFF", nor: 1.0, coat: { even: ["#EEF3FB", 0.6], k: 0.1, size: 1.2, col: "#8FA0BE" } });
  // ---- the wall with its opening ----
  const s = new THREE.Shape(), b = new Bag(), zc = -(Z0 + Z1) / 2, hw = (Z1 - Z0) / 2; s.moveTo(-3, -9); s.lineTo(ZE, -9); s.lineTo(ZE, 6); s.lineTo(-3, 6); s.closePath(); const h = new THREE.Path(); h.moveTo(zc - hw, 0); h.lineTo(zc + hw, 0); h.lineTo(zc + hw, H); h.lineTo(zc - hw, H); h.closePath(); s.holes.push(h);
  const put = (g: THREE.BufferGeometry, m: THREE.Material, uv = 1.8) => b.add(worldUV(g, uv), m); put(new THREE.ExtrudeGeometry(s, { depth: TH, bevelEnabled: false }).rotateY(PI / 2).translate(WX - TH, 0, 0), k.wall, 5);
  const B = (sx: number, sy: number, sz: number, x: number, y: number, z: number, m: THREE.Material = k.stone) => put(new THREE.BoxGeometry(sx, sy, sz).translate(x, y, z), m); for (const z of [Z0 - 0.1, Z1 + 0.1]) for (let i = 0; i < 4; i++) B(0.17, 0.4, i % 2 ? 0.24 : 0.32, WX + 0.015, 0.2 + i * 0.41, z + (z < -1 ? 1 : -1) * (i % 2 ? 0.02 : -0.02)); B(0.2, 0.26, Z1 - Z0 + 0.62, WX + 0.03, H + 0.122, (Z0 + Z1) / 2); B(0.34, 0.16, Z1 - Z0 + 0.6, WX + 0.08, -0.088, (Z0 + Z1) / 2); for (const y of [-2.6, 3.4]) B(0.22, 0.24, ZE + 3.1, WX + 0.02, y, (3 - ZE) / 2 - 0.05); for (let i = 0; i < 30; i++) B(i % 2 ? 0.5 : 0.36, 0.42, i % 2 ? 0.36 : 0.52, WX - (i % 2 ? 0.21 : 0.14), -8 + i * 0.44, -ZE + (i % 2 ? 0.15 : 0.23));
  windowOf(b, k, [WX + 0.02, -4.2, -1.05], 1.1, 1.5, PI / 2, true, { barred: true });
  // the casement stands open to the inside; a warm dark room behind it
  { const wh = k.bar; for (const z of [Z0 + 0.03, Z1 - 0.03]) { const x = WX - TH + 0.02, d = -0.5; for (const q of [0.05, H - 0.05]) B(-d, 0.06, 0.045, x + d / 2, q, z, wh); for (const q of [0, d]) B(0.055, H - 0.04, 0.045, x + q, H / 2, z, wh); B(-d, 0.035, 0.035, x + d / 2, H / 2, z, wh); } const dark = new THREE.MeshBasicMaterial({ color: "#3A2A20" }); b.add(new THREE.PlaneGeometry(4, 4).rotateY(PI / 2), dark, [WX - 2.4, 0.8, -1]); b.add(new THREE.PlaneGeometry(4, 4), dark, [WX - 2.4, 0.8, -3]); }
  scene.add(b.build("facade")); { const g = ground((x, z) => 0.012 + 0.05 * fbm(x * 9, z * 5) * Math.min(1, (WX + 0.24 - x) / 0.05), WX - 0.0, WX + 0.25, Z0 - 0.28, Z1 + 0.28, 24, 90, snow, 0.7); g.name = "sill snow"; scene.add(g); } void noise;
  { const l = new THREE.PointLight("#FFB765", 2.2, 5, 1.6); l.position.set(WX - 1.0, 1.35, -1.3); scene.add(l); }
  const U = [updraft(90, [0.2, 0.9, 0.6], [2.4, 3.4, 1.2], { v: 1.5, r: 0.016, tail: 0.95, seed: 2 }), updraft(300, [0.6, 1.0, -3], [6, 7, 4], { v: 1.8, r: 0.026, tail: 0.95, seed: 5 }), updraft(520, [2, 1, -11], [16, 15, 9], { v: 2.2, r: 0.04, tail: 0.9, seed: 9, op: 0.85 })]; for (const u of U) scene.add(u.g);
  const pl = paperPlane(0.44); scene.add(pl); const X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), M = new THREE.Matrix4();
  return { frame: (f) => { const t = f - from, n = to - from, u = way(t / n), { c, who } = outsideCast(t, n, f), p = curve.getPointAt(Math.min(1, u)), a = curve.getPointAt(Math.min(1, u + 0.02)), q = curve.getPointAt(Math.max(0, u - 0.02)), a2 = curve.getTangentAt(Math.min(1, u + 0.05)), a1 = curve.getTangentAt(Math.max(0, u - 0.05)), turn = Math.atan2(a1.x * a2.z - a1.z * a2.x, a1.x * a2.x + a1.z * a2.z);
    Z.copy(a).sub(q).normalize(); Y.set(0, 1, 0); X.crossVectors(Y, Z).normalize(); Y.crossVectors(Z, X); pl.quaternion.setFromRotationMatrix(M.makeBasis(X, Y, Z)); pl.rotateZ(0.9 * turn + 0.05 * Math.sin(t / 4)); pl.position.copy(p); pl.position.y += 0.012 * Math.sin(t / 5);
    for (const q2 of U) q2.update(f, c.pos); return { cam: c, cast: who.map((q3) => q3.a), light: [0.7, 0.5, 0.6], chars: w.chars, solid: true, shadow: "#4A5878", shadowStrength: 0.45, site: { color: "#FFF0DE", ambient: "#E2EAF8" }, minFace: 0 }; } }; };
