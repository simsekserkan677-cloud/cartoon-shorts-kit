// Mitchell short · GRIP: hands that really hold a round thing. The palm (the kit's hand ball) lies under and behind it, three fingers come up
// in front of it and a thumb lies over its top. The fingers belong to the held object, the palm point comes from it too: they move as one.
import * as THREE from "three";
import type { V3 } from "../../../kit/character/skeleton";
import { handKit } from "./chars";

/** fingers round the axis (y = `Y`, along x) of an object, in its own units; `side` = the side of the camera (+1 / -1 on its z axis), `rad(x)` = its radius there */
export const gripFingers = (g: THREE.Object3D, light: V3, o: { xs: number[]; thumb: number; Y: number; side: 1 | -1; rad: (x: number) => number; r: number }) => { const h = handKit(light);
  const finger = (x0: number, x1: number, a0: number, a1: number, r: number) => { const pt = (u: number) => { const a = a0 + (a1 - a0) * u, x = x0 + (x1 - x0) * u, q = o.rad(x) + r * 0.82; return new THREE.Vector3(x, o.Y - Math.cos(a) * q, o.side * Math.sin(a) * q); }, cv = new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => pt(i / 8)));
    for (const [w, m] of [[r, h.white], [r + 0.0042, h.ink]] as const) { const t = new THREE.Mesh(new THREE.TubeGeometry(cv, 28, w, 14), m); g.add(t); for (const u of [0, 1]) { const s = new THREE.Mesh(new THREE.SphereGeometry(w, 16, 12), m); s.position.copy(pt(u)); g.add(s); } } };
  o.xs.forEach((x, i) => finger(x, x + 0.002 * (i - 1), -0.5, 1.72 - 0.16 * Math.abs(i - 1), o.r)); finger(o.thumb, o.thumb, -1.2, -2.75, o.r * 1.12); g.traverse((m) => { m.userData.noClear = true; m.userData.zTol = 0.0001; }); };
/** where the palm lies (world) */
export const palmAt = (g: THREE.Object3D, x: number, Y: number, side: 1 | -1, rad: number): V3 => { const q = g.localToWorld(new THREE.Vector3(x, Y - rad * 0.55 - 0.014, -side * (rad * 0.5 + 0.012))); return [q.x, q.y, q.z]; };
