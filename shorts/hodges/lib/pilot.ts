// Hodges short · THE PILOT in the glass bowl of the helicopter: he sits on the bench, both feet on the cabin floor, a round hand on each stick. All his points are metres of the helicopter itself
// (front to +z), so he moves, tilts and lands with it. SIZE makes him fit: tools/pilot_qc.mjs measures that no part of him reaches the glass.
import * as THREE from "three";
import type { V3 } from "../../../kit/character/skeleton";
import { PILOT } from "../cast";
import { sit, toD } from "./act";
import { E } from "./chars";
import type { Actor } from "./stage";
/** cabin: floor, top of the bench, middle of his seat, grips of the two sticks */
export const FLOOR = 0.81, BENCH = 1.06, AT: V3 = [0, FLOOR, -0.1], GRIP: V3 = [0.3, 1.31, 0.275], SIZE = 0.96;
/** the glass bowl: middle and half axes */
export const BOWL = { c: [0, 1.5, 0.42] as V3, r: [0.823, 0.843, 0.98] as V3 };
/** heli = the group of the helicopter after it was put in its place for this frame */
export const pilot = (heli: THREE.Object3D, f: number, cam: V3): Actor => { heli.updateMatrixWorld(true); const c = new THREE.Vector3(...cam).applyMatrix4(heli.matrixWorld.clone().invert()), inn = (p: V3): V3 => p.map((v, i) => (v - AT[i]) / SIZE) as V3, look = inn([c.x, c.y, c.z]), g = (s: number) => ({ w: inn([s * GRIP[0], GRIP[1], GRIP[2]]) }), d = Math.min(...[747, 766].map((q) => Math.abs(f - q)));
  const a = sit({ m: PILOT, x: 0, z: 0, seat: (BENCH - FLOOR) / SIZE, turn: 0, body: 0, seed: 5, R: g(-1), L: g(1), elbowR: [0.8, -0.8, -0.2], elbowL: [0.8, -0.8, -0.2] }, f, look), h = a.pose.hips;
  a.pose = { ...a.pose, head: { turn: 0.92 * Math.atan2(toD(look[0]) - h[0], toD(look[2]) - h[2]) + 0.05 * Math.sin(f / 11), tilt: 0.02 * Math.sin(f / 7) } };
  const tf = new THREE.Matrix4().makeScale(2, 2, 2).multiply(heli.matrixWorld).multiply(new THREE.Matrix4().makeTranslation(...AT)).multiply(new THREE.Matrix4().makeScale(0.5 * SIZE, 0.5 * SIZE, 0.5 * SIZE));
  return { ...a, faceCam: false, noBlot: true, tf, over: { ...a.over, ex: d <= 1 ? { ...E.calm, eye: "shut" } : E.calm } }; };
