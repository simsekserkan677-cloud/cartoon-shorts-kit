// Violet short (from the Mitchell short) · SHOTS: cameras solved so that a set of spheres (heads with their caps, ships, props) lands exactly in a box of the screen.
import * as THREE from "three";
import { D_SCALE, type Cam } from "./stage";
import { hatTop, type Member } from "./chars";
import { solvePose, type Pose3, type V3 } from "../../../kit/character/skeleton";
export { faceShot } from "../../goddard/lib/shot";

/** world head centre (m) of a pose, seen from camPos */
export const headOf = (pose: Pose3, camPos: V3 = [0, 1.4, 5]): V3 => { const h = pose.hips, t = new THREE.Vector3(camPos[0] - h[0] * D_SCALE, camPos[1] - h[1] * D_SCALE - 0.7, camPos[2] - h[2] * D_SCALE).normalize(), j = solvePose(pose, t).head; return [j.x * D_SCALE, j.y * D_SCALE, j.z * D_SCALE]; };
export type Ball = { p: V3; r: number };
/** a head with its cap (or hair) and room for the tears */
export const headBalls = (p: V3, m: Member, tears = false): Ball[] => { const k = 0.5 * (m.size ?? 1), top = hatTop(m) * k, r = 0.5 * (m.headK ?? 1) * k; return [{ p, r: (tears ? 1.25 : 1.06) * r }, { p: [p[0], p[1] + top - 0.55 * r, p[2]], r: 0.55 * r }]; };
export type FitOpts = { az: number; el?: number; fov?: number; roll?: number; /** screen box [x0, y0, x1, y1] (0..1) the balls must fill */ box: [number, number, number, number]; /** pitch of the lens: > 0 looks down more than the camera's elevation */ tilt?: number };
/** camera looking along (az, el), moved until the balls touch the box (its tighter side) and sit in its middle */
export const fit = (balls: Ball[], o: FitOpts): Cam => {
  const fov = o.fov ?? 45, t = Math.tan((fov * Math.PI) / 360), el = (o.el ?? 0.08) + (o.tilt ?? 0), az = o.az;
  const F = new THREE.Vector3(-Math.sin(az) * Math.cos(el), -Math.sin(el), -Math.cos(az) * Math.cos(el)), R = new THREE.Vector3().crossVectors(F, new THREE.Vector3(0, 1, 0)).normalize(), U = new THREE.Vector3().crossVectors(R, F);
  const c = balls.reduce((s, b) => s.add(new THREE.Vector3(...b.p)), new THREE.Vector3()).divideScalar(balls.length), P = c.clone().addScaledVector(F, -4), [bx0, by0, bx1, by1] = o.box;
  for (let k = 0; k < 60; k++) { let x0 = 9, x1 = -9, y0 = 9, y1 = -9, zs = 0;
    for (const b of balls) { const d = new THREE.Vector3(...b.p).sub(P), z = Math.max(0.15, d.dot(F)), sx = d.dot(R) / (z * t * (9 / 16)) / 2 + 0.5, sy = 0.5 - d.dot(U) / (z * t) / 2, ry = b.r / z / t / 2, rx = ry * (16 / 9); x0 = Math.min(x0, sx - rx); x1 = Math.max(x1, sx + rx); y0 = Math.min(y0, sy - ry); y1 = Math.max(y1, sy + ry); zs += z / balls.length; }
    const s = Math.max((x1 - x0) / (bx1 - bx0), (y1 - y0) / (by1 - by0)), ox = (x0 + x1) / 2 - (bx0 + bx1) / 2, oy = (y0 + y1) / 2 - (by0 + by1) / 2;
    P.addScaledVector(R, ox * 2 * t * (9 / 16) * zs).addScaledVector(U, -oy * 2 * t * zs).addScaledVector(F, -zs * (s - 1) * 0.7); }
  const T = P.clone().addScaledVector(F, 3); return { pos: [P.x, P.y, P.z], target: [T.x, T.y, T.z], fov, roll: o.roll };
};
/** easing that never stops: a linear part keeps the camera alive at both ends */
export const live = (k: number) => (x: number) => { const u = Math.min(1.2, Math.max(-0.2, x)), e = u <= 0 ? 0 : u >= 1 ? 1 : 1 - (1 - u) ** 3; return (1 - k) * u + k * e; };
/** a list of shots: [first frame, camera at its start, camera at its end, easing weight 0..0.7] */
export type Shot = { f: number; a: Cam; b: Cam; k?: number; /** last frame + 1, when the place leaves the screen before the next shot */ e?: number };
export const shotIndex = (shots: Shot[], f: number) => { let i = 0; while (i + 1 < shots.length && f >= shots[i + 1].f) i++; return i; };
export const shotCam = (shots: Shot[], end: number) => (f: number): Cam => { const i = shotIndex(shots, f), s = shots[i], e = s.e ?? (i + 1 < shots.length ? shots[i + 1].f : end), u = live(s.k ?? 0.5)((f - s.f) / Math.max(1, e - s.f)), L = (p: number, q: number) => p + (q - p) * u;
  return { pos: s.a.pos.map((v, j) => L(v, s.b.pos[j])) as V3, target: s.a.target.map((v, j) => L(v, s.b.target[j])) as V3, fov: L(s.a.fov, s.b.fov), roll: L(s.a.roll ?? 0, s.b.roll ?? 0), near: s.a.near }; };
