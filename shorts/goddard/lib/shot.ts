// Goddard short · SHOTS: cameras solved from where a face really is, so faces land whole, big and clear of the captions.
// faceShot puts a head of world radius r (0.25 m × size) at screen (fx, fy) with a screen half-height ry, seen from azimuth az
// (0 = from +z) and elevation el; the camera then looks slightly off the head so the head sits exactly there.
import * as THREE from "three";
import { D_SCALE, type Cam } from "./stage";
import { solvePose, type Pose3, type V3 } from "../../../kit/character/skeleton";

/** world head centre (m) of a pose, as the stage solves it */
export const headOf = (pose: Pose3, camPos: V3 = [0, 1.4, 5]): V3 => {
  const h = pose.hips, toCam = new THREE.Vector3(camPos[0] - h[0] * D_SCALE, camPos[1] - 1.3, camPos[2] - h[2] * D_SCALE).normalize();
  const j = solvePose(pose, toCam).head; return [j.x * D_SCALE, j.y * D_SCALE, j.z * D_SCALE];
};

export type ShotOpts = { az: number; el?: number; ry?: number; dist?: number; fx?: number; fy?: number; fov?: number; k?: number; roll?: number };
/** a camera that shows point X (usually a head) at (fx, fy) on screen; ry sets the head size (screen half-height), or dist the distance */
export const faceShot = (X: V3, o: ShotOpts): Cam => {
  const fov = o.fov ?? 45, t = Math.tan(((fov / 2) * Math.PI) / 180), r = 0.25 * (o.k ?? 1);
  const d = o.dist ?? r / (2 * (o.ry ?? 0.16) * t), el = o.el ?? 0.08, fx = o.fx ?? 0.5, fy = o.fy ?? 0.3;
  const P = new THREE.Vector3(X[0] + Math.sin(o.az) * Math.cos(el) * d, X[1] + Math.sin(el) * d, X[2] + Math.cos(o.az) * Math.cos(el) * d);
  const f0 = new THREE.Vector3(...X).sub(P).normalize(), ax = (fx - 0.5) * 2 * t * (9 / 16), ay = (0.5 - fy) * 2 * t;
  let F = f0.clone();
  for (let i = 0; i < 6; i++) { const R = new THREE.Vector3().crossVectors(F, new THREE.Vector3(0, 1, 0)).normalize(), U = new THREE.Vector3().crossVectors(R, F);
    F = f0.clone().multiplyScalar(Math.hypot(1, ax, ay)).sub(R.clone().multiplyScalar(ax)).sub(U.clone().multiplyScalar(ay)).normalize(); }
  // F was solved for a unit-length look; the head direction in camera space is (ax, ay, 1): rescale so it holds exactly
  const T = P.clone().add(F.multiplyScalar(d));
  return { pos: [P.x, P.y, P.z], target: [T.x, T.y, T.z], fov, roll: o.roll };
};
/** blend two cameras (the stage's move() eases between whole cams; this is for mixing solved shots) */
export const mixCam = (a: Cam, b: Cam, u: number): Cam => ({ pos: [0, 1, 2].map((i) => a.pos[i] + (b.pos[i] - a.pos[i]) * u) as V3, target: [0, 1, 2].map((i) => a.target[i] + (b.target[i] - a.target[i]) * u) as V3, fov: a.fov + (b.fov - a.fov) * u });
/** world position (m) of a solved joint of a pose (e.g. "handR") */
export const jointOf = (pose: Pose3, name: "handR" | "handL" | "head" | "shoulderR" | "shoulderL", camPos: V3 = [0, 1.4, 5]): V3 => {
  const h = pose.hips, toCam = new THREE.Vector3(camPos[0] - h[0] * D_SCALE, camPos[1] - 1.3, camPos[2] - h[2] * D_SCALE).normalize();
  const j = solvePose(pose, toCam)[name]; return [j.x * D_SCALE, j.y * D_SCALE, j.z * D_SCALE];
};
