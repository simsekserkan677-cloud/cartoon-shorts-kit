// THE FILM · small helpers for all scenes: an approved test played at film frames, one soft white light over a place, somebody who walks towards a lens that backs away, sheets of paper in the air.
import * as THREE from "three"; import type { Cam, PlaceBuilder } from "../lib/stage"; import { shot, headAt, type At } from "../lib/act"; import { whiteLight } from "../lib/whitelight"; import { P } from "../tests/who"; import { rand } from "../lib/yard"; import { sm, tr, type V3 } from "../lib/move"; import type { Look } from "../lib/view";
/** a test, frame by frame as it was approved: at(film frame) = frame of the test */
export const played = (build: PlaceBuilder, at: (f: number) => number): PlaceBuilder => async (scene, gl) => { const p = await build(scene, gl); return { ...p, frame: (f) => p.frame(at(f)) }; };
/** the white light lies over the whole picture: k(film frame) 0..1 */
export const whitened = (build: PlaceBuilder, k: (f: number) => number): PlaceBuilder => async (scene, gl) => { const w = whiteLight(); scene.add(w.g); const p = await build(scene, gl); return { ...p, frame: (f) => { w.set(k(f), 0.05, 0.15); return p.frame(f); } }; };
/** the same lens turned a little, so the picture moves up by dy and to the right by dx (shares of its height and width): keeps hands and faces out of the line of the caption */
export const lift = (c: Cam, dy: number, dx = 0): Cam => { const F = new THREE.Vector3(...c.target).sub(new THREE.Vector3(...c.pos)), d = F.length(), t = Math.tan((c.fov * Math.PI) / 360); F.normalize(); const R = new THREE.Vector3().crossVectors(F, new THREE.Vector3(0, 1, 0)).normalize(), U = new THREE.Vector3().crossVectors(R, F); F.addScaledVector(U, -2 * dy * t).addScaledVector(R, -2 * dx * t * (9 / 16)).normalize().multiplyScalar(d); return { ...c, target: [c.pos[0] + F.x, c.pos[1] + F.y, c.pos[2] + F.z] }; };
/** an approved view with the lens turned like this */
export const aimed = (L: Look, dy: number, dx = 0): Look => ({ ...L, cam: lift(L.cam, dy, dx) });
/** t = 0..1 of a shot with a soft start and end that never stands still */
export const ease = (f: number, a: number, b: number) => { const t = Math.min(1, Math.max(0, (f - a) / (b - 1 - a))); return 0.55 * t + 0.45 * sm(t); };
/** height of the middle of the head over the ground (m) */
export const headH = (m: At["m"]) => headAt(P(m, 0, 0))[1];
/** where somebody is after `f` frames: straight on, v metres a second */
export const ahead = (from: [number, number], g: number, v: number, f: number): [number, number] => [from[0] + (Math.sin(g) * v * f) / 30, from[1] + (Math.cos(g) * v * f) / 30];
export { shot, tr }; export type { Look };
/** papers that were blown up and come down swaying: list of [x, z of the landing, height at t = 0, turn]; they lie on the floor in the end */
export const papers = (n: number, floor: number, box: [number, number, number, number], keep: (x: number, z: number) => boolean, seed = 1) => { const g = new THREE.Group(), tone = ["#F4EEDC", "#EFE6CC", "#F7F3E6", "#E9EDF0"], list: { m: THREE.Mesh; x: number; z: number; h: number; v: number; s: number }[] = [];
  for (let i = 0; list.length < n && i < n * 6; i++) { const x = box[0] + (box[1] - box[0]) * rand(seed + i * 3.7), z = box[2] + (box[3] - box[2]) * rand(seed + i * 5.3); if (!keep(x, z)) continue; const q = new THREE.PlaneGeometry(0.21, 0.29, 6, 8), p = q.attributes.position; for (let j = 0; j < p.count; j++) p.setZ(j, 0.018 * Math.sin(p.getY(j) * 14 + i) + 0.012 * Math.sin(p.getX(j) * 20 + i * 2)); q.computeVertexNormals(); const m = new THREE.Mesh(q, new THREE.MeshStandardMaterial({ color: tone[i % 4], roughness: 0.9, side: THREE.DoubleSide })); m.castShadow = true; m.userData.noClear = true; g.add(m); list.push({ m, x, z, h: 0.7 + 2.1 * rand(seed + i * 7.1), v: 0.42 + 0.25 * rand(seed + i * 2.9), s: rand(seed + i * 9.7) * 6.28 }); }
  return { g, set: (sec: number) => { g.visible = sec > -0.5; const t = Math.max(0, sec); list.forEach(({ m, x, z, h, v, s }, i) => { const y = Math.max(0, h + 0.25 * Math.min(1, t * 2) - v * t), k = Math.min(1, y / 0.35), a = s + t * 2.1; m.position.set(x + 0.2 * k * Math.sin(a), floor + 0.012 + 0.0015 * (i % 7) + y, z + 0.14 * k * Math.cos(a * 0.8)); m.rotation.set(-Math.PI / 2 + k * (0.75 * Math.cos(a) + 0.3), k * 0.55 * Math.sin(a * 1.2), s + 0.4 * k * Math.sin(a * 0.5)); }); } }; };
export type { V3 };
