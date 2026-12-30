// Backrooms short · a flat card in the room, and joints that are worked out in metres and then laid on the card as the lens sees them (a planted foot stays planted).
import * as THREE from "three"; import { person, type Joints, type Pose, type Report } from "./puppet"; import { U } from "../../backrooms/lib/card3d"; import { GENIUS } from "../../backrooms/cast"; import type { Ctx, P } from "../../backrooms/lib/pen";
export type V = [number, number, number];
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ramp = (f: number, a: number, b: number) => { const q = clamp((f - a) / (b - a)); return q * q * (3 - 2 * q); }, lerp = (a: number, b: number, q: number) => a + (b - a) * q;
/** soft curve through keys [frame, value …] */
export const keys = (f: number, ...k: [number, ...number[]][]): number[] => { let i = 0; while (i < k.length - 2 && f > k[i + 1][0]) i++; const [a, ...A] = k[i], [b, ...B] = k[Math.min(i + 1, k.length - 1)], q = b > a ? ramp(f, a, b) : 0; return A.map((v, n) => lerp(v, B[n], q)); };
import { drawBeast, type Beast } from "../creature";
const SHARP = () => (window as unknown as { SHARP?: number }).SHARP ?? 1;
export class Card {
  mesh: THREE.Mesh; c: Ctx; cv = document.createElement("canvas"); tex: THREE.CanvasTexture; yaw = 0;
  constructor(scene: THREE.Scene, public box: { w: number; up: number; down: number }, public px: number, order: number, depth: boolean) {
    this.px = px * SHARP(); this.cv.width = Math.round(box.w * 2 * this.px); this.cv.height = Math.round((box.up + box.down) * this.px); this.c = this.cv.getContext("2d")!;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8; this.tex.premultiplyAlpha = true;
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(box.w * 2 * U, (box.up + box.down) * U), new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, premultipliedAlpha: true, alphaTest: 0.02, toneMapped: false, depthTest: depth, depthWrite: depth, fog: false }));
    this.mesh.geometry.translate(0, (box.up - box.down) / 2 * U, 0); this.mesh.renderOrder = order; scene.add(this.mesh);
  }
  place(x: number, y: number, z: number, cam: THREE.Camera, roll = 0, yaw?: number, /** leans back towards a lens that looks from above */ pitch = 0) { this.yaw = yaw ?? Math.atan2(cam.position.x - x, cam.position.z - z); this.mesh.position.set(x, y, z); this.mesh.rotation.set(-pitch, this.yaw, roll, "YXZ"); this.mesh.updateMatrixWorld(true); }
  /** a point of the room → the place on the card where the lens sees it */
  on(p: V, cam: THREE.Camera): P { const o = this.mesh.position, n = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw)).applyAxisAngle(new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw)), this.mesh.rotation.x), e = cam.position, d = new THREE.Vector3(...p).sub(e), k = n.dot(o.clone().sub(e)) / n.dot(d), q = e.clone().addScaledVector(d, k).sub(o); return [(q.x * Math.cos(this.yaw) - q.z * Math.sin(this.yaw)) / U, -(q.y * Math.cos(this.mesh.rotation.x) + (q.x * Math.sin(this.yaw) + q.z * Math.cos(this.yaw)) * Math.sin(this.mesh.rotation.x)) / U]; }
  /** a place on the card → the room */
  at(x: number, y: number) { return this.mesh.localToWorld(new THREE.Vector3(x * U, -y * U, 0)); }
  draw(fn: (c: Ctx) => void) { const c = this.c; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.cv.width, this.cv.height); c.setTransform(this.px, 0, 0, this.px, this.box.w * this.px, this.box.up * this.px); fn(c); this.tex.needsUpdate = true; }
}
export class Man extends Card { rep!: Report; reach = 0; constructor(s: THREE.Scene, depth = false, px = 5) { super(s, { w: 170, up: 310, down: 75 }, px, 5, depth); } pose(p: Pose) { this.draw((c) => { this.rep = person(c, GENIUS, p); }); } }
export class Thing extends Card { p!: Beast; constructor(s: THREE.Scene, depth = false, px = 4) { super(s, { w: 200, up: 500, down: 60 }, px, 4, depth); } pose(p: Beast) { this.p = p; this.draw((c) => drawBeast(c, p)); } }
/** two bones in space; pole = where the joint points */
export const ik = (s: V, t: V, l: number, pole: V): { k: V; over: number } => {
  const S = new THREE.Vector3(...s), D = new THREE.Vector3(...t).sub(S), d0 = D.length(), d = Math.min(d0, l * 1.998), u = D.clone().divideScalar(d0 || 1), q = new THREE.Vector3(...pole); q.addScaledVector(u, -q.dot(u)).normalize();
  const k = S.clone().addScaledVector(u, d / 2).addScaledVector(q, Math.sqrt(Math.max(0, l * l - d * d / 4))); return { k: [k.x, k.y, k.z], over: Math.max(0, d0 - l * 2) };
};
const LEG = 36 * U, ARM = 37 * U;
/** the man's joints: root = the hips over the floor point (X, Z), everything else in metres from there; he looks along +z */
export const joints = (m: Man, cam: THREE.Camera, X: number, Z: number, hip: number, o: { ank: [V, V]; toe: [number, number]; /** without: the arms follow Pose.R / L */ hand?: [V, V]; knee?: [V, V]; elbow?: [V, V]; legsOver?: boolean; /** height of the floor he is over */ y?: number; behind?: [boolean, boolean] }): Joints => {
  const w = (v: V): V => [X + v[0], (o.y ?? 0) + v[1], Z + v[2]]; m.reach = 0;
  const legs = o.ank.map((a, i) => { const k = i ? 1 : -1, r = ik([k * 0.075, hip + 0.04, 0], a, LEG, o.knee?.[i] ?? [k * 0.12, 0.05, 1]); m.reach = Math.max(m.reach, r.over); return { k: m.on(w(r.k), cam), a: m.on(w(a), cam), toe: o.toe[i], z: a[2] + r.k[2] }; });
  const arms = o.hand?.map((h, i) => { const k = i ? 1 : -1, r = ik([k * 0.135, hip + 67 * U, 0], h, ARM, o.elbow?.[i] ?? [k, -0.4, -0.7]); m.reach = Math.max(m.reach, r.over); return { e: m.on(w(r.k), cam), h: m.on(w(h), cam), behind: o.behind?.[i] }; });
  return { legs, arms, legsOver: o.legsOver };
};
/** THE RUN: N frames for two steps, V metres a frame. The foot on the floor goes back exactly as fast as the body goes forward. */
export const RUN = { N: 18, V: 1.5 / 18, S: 0.2 };
export const runAt = (f: number) => {
  const duty = 2 * RUN.S / (RUN.N * RUN.V), foot = (ph: number): [number, number] => { const q = ((ph % 1) + 1) % 1; if (q < duty) return [RUN.S - q / duty * 2 * RUN.S, 0]; const s = (q - duty) / (1 - duty), T = -RUN.N * RUN.V * (1 - duty), h1 = s * s * (3 - 2 * s), z = -RUN.S + 2 * RUN.S * h1 + T * (s ** 3 - 2 * s * s + s) + T * (s ** 3 - s * s); return [z, 0.25 * Math.sin(Math.PI * s) ** 1.25 * (1 - 0.35 * s)]; };
  const p = f / RUN.N, R = foot(p), L = foot(p + 0.5), hip = 0.446 + 0.032 * Math.cos((p - duty / 2) * 4 * Math.PI + Math.PI);
  const arm = (k: number, a: number): V => { const el: V = [k * 0.235, hip + 67 * U - ARM * Math.cos(a), ARM * Math.sin(a)], b = a + 1.62; return [el[0] - k * 0.05, el[1] - ARM * Math.cos(b), el[2] + ARM * 0.98 * Math.sin(b)]; }, sw = 0.72 * Math.cos((p - duty / 2) * 2 * Math.PI);
  return { hip, ank: [[-0.085, R[1] + 8 * U, R[0]], [0.085, L[1] + 8 * U, L[0]]] as [V, V], toe: [-0.28, 0.28] as [number, number], hand: [arm(-1, -0.28 - sw), arm(1, -0.28 + sw)] as [V, V], roll: 0.035 * Math.cos((p - duty / 2) * 2 * Math.PI), low: [R[1], L[1]] };
};
