// Mitchell short · GRIP: hands that really hold a round thing. The palm (the kit's hand ball) lies under and behind it, three fingers come up
// in front of it and a thumb lies over its top. The fingers belong to the held object, the palm point comes from it too: they move as one.
import * as THREE from "three";
import { solvePose, type Pose3, type V3 } from "../../../kit/character/skeleton";
import { handKit } from "./chars";

/** fingers round the axis (y = `Y`, along x) of an object, in its own units; `side` = the side of the camera (+1 / -1 on its z axis), `rad(x)` = its radius there */
export const gripFingers = (g: THREE.Object3D, light: V3, o: { xs: number[]; thumb: number; Y: number; side: 1 | -1; rad: (x: number) => number; r: number }) => { const h = handKit(light), G = g, f = new THREE.Group(); g = f; G.add(f);
  const finger = (x0: number, x1: number, a0: number, a1: number, r: number) => { const pt = (u: number) => { const a = a0 + (a1 - a0) * u, x = x0 + (x1 - x0) * u, q = o.rad(x) + r * 0.82; return new THREE.Vector3(x, o.Y - Math.cos(a) * q, o.side * Math.sin(a) * q); }, cv = new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => pt(i / 8)));
    for (const [w, m] of [[r, h.white], [r + 0.0042, h.ink]] as const) { const t = new THREE.Mesh(new THREE.TubeGeometry(cv, 28, w, 14), m); g.add(t); for (const u of [0, 1]) { const s = new THREE.Mesh(new THREE.SphereGeometry(w, 16, 12), m); s.position.copy(pt(u)); g.add(s); } } };
  o.xs.forEach((x, i) => finger(x, x + 0.002 * (i - 1), -0.5, 1.72 - 0.16 * Math.abs(i - 1), o.r)); finger(o.thumb, o.thumb, -1.2, -2.75, o.r * 1.12); g.traverse((m) => { m.userData.noClear = true; m.userData.zTol = 0.0001; }); return f; };
/** three fingers over the leading edge (+x) of a wing held from above: the wing's middle line is y = `y`, its edge x = `x1`, half its thickness `t` */
export const wingFingers = (g: THREE.Object3D, light: V3, o: { zs: number[]; x0: number; x1: number; y: number; t: number; r: number }) => { const h = handKit(light), a = o.t + o.r * 0.8, f = new THREE.Group(); g.add(f);
  for (const z of o.zs) { const cv = new THREE.CatmullRomCurve3([[o.x0, o.y + a], [(o.x0 + o.x1) / 2, o.y + a], [o.x1 - 0.004, o.y + a], [o.x1 + o.r * 0.85, o.y], [o.x1 - 0.004, o.y - a], [o.x1 - 0.02, o.y - a]].map(([x, y]) => new THREE.Vector3(x, y, z)));
    for (const [w, m] of [[o.r, h.white], [o.r + 0.0042, h.ink]] as const) { f.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 36, w, 14), m)); const s = new THREE.Mesh(new THREE.SphereGeometry(w, 16, 12), m); s.position.copy(cv.getPoint(1)); f.add(s); } }
  f.traverse((m) => { m.userData.noClear = true; m.userData.zTol = 0.0001; }); return f; };
/** moves a held object so that its point `q` (own units) lies exactly at the hand's real place (after the arm's reach and the laugh have moved it) */
export const stick = (g: THREE.Object3D, q: V3, pose: Pose3, hand: "R" | "L", cam: V3) => { const h = pose.hips, t = new THREE.Vector3(cam[0] - h[0] * 0.5, cam[1] - h[1] * 0.5 - 0.75, cam[2] - h[2] * 0.5).normalize(), j = solvePose(pose, t)[hand === "R" ? "handR" : "handL"]; g.updateMatrixWorld(true); const w = g.localToWorld(new THREE.Vector3(...q)); g.position.add(new THREE.Vector3(j.x * 0.5, j.y * 0.5, j.z * 0.5).sub(w)); g.updateMatrixWorld(true); };
/** where a hand really is (world, metres), after the arm's reach and the laugh have moved it */
export const handOf = (pose: Pose3, hand: "R" | "L", cam: V3) => { const h = pose.hips, t = new THREE.Vector3(cam[0] - h[0] * 0.5, cam[1] - h[1] * 0.5 - 0.75, cam[2] - h[2] * 0.5).normalize(), j = solvePose(pose, t)[hand === "R" ? "handR" : "handL"]; return new THREE.Vector3(j.x * 0.5, j.y * 0.5, j.z * 0.5); };
/** the whole black outline of a plain round hand that holds something: a ring that faces the camera a little in front of the hand, so the held thing never cuts it (hand ball 0.0575 m, ink to 0.075 m) */
export const roundRim = (root: THREE.Object3D, light: V3) => { const geo = new THREE.RingGeometry(0.0571, 0.075, 96), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) * (Math.hypot(p.getX(i), p.getY(i)) < 0.06 ? 0.915 : 0.94));   // the hand ball is a little flat
  const m = new THREE.Mesh(geo, handKit(light).ink.clone()); (m.material as THREE.Material).side = THREE.DoubleSide; m.name = "hand rim"; m.userData.noClear = true; m.userData.noHull = true; m.castShadow = false; m.visible = false; root.add(m);
  return (pose: Pose3 | null, hand: "R" | "L", cam: V3, front: number) => { m.visible = !!pose; if (!pose) return; const c = handOf(pose, hand, cam), v = new THREE.Vector3(...cam).sub(c), d = v.length(); m.position.copy(c).addScaledVector(v, front / d); m.scale.setScalar((d - front) / d); m.lookAt(...cam); }; };
/** where the palm lies (world) */
export const palmAt = (g: THREE.Object3D, x: number, Y: number, side: 1 | -1, rad: number): V3 => { const q = g.localToWorld(new THREE.Vector3(x, Y - rad * 0.55 - 0.014, -side * (rad * 0.5 + 0.012))); return [q.x, q.y, q.z]; };
