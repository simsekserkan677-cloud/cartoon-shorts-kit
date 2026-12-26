// Morgan short · a person who moves: keys of poses, one card that is drawn again for every frame, and what the checks need.
import * as THREE from "three"; import { E, person, type Expr, type Pose, type Report, type Who } from "./puppet"; import { cardMesh, U } from "./card3d"; import { ball, pipe, shade, std, type V3 } from "./kit"; import type { Ctx } from "./pen"; import type { Ward } from "./places"; import { ecg } from "./devices"; import { BILL_GOWN, PATCH } from "../cast";
export const clamp = (x: number) => Math.min(1, Math.max(0, x)), ease = (x: number) => { const q = clamp(x); return q * q * (3 - 2 * q); }, ramp = (f: number, a: number, b: number) => ease((f - a) / (b - a)), lerp = (a: number, b: number, q: number) => a + (b - a) * q;
const mix = (a: unknown, b: unknown, q: number): unknown => typeof a === "number" && typeof b === "number" ? lerp(a, b, q) : Array.isArray(a) && Array.isArray(b) ? a.map((v, i) => mix(v, b[i], q)) : a && b && typeof a === "object" && typeof b === "object" ? Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((k) => [k, mix((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], q)])) : q < 0.5 ? a : b;
/** [frame, pose, "fly" = no slowing at this key]; eyes and mouth change in the middle, everything else glides */
export type Key = [number, Pose, "fly"?];
export const pose = (K: Key[], f: number): Pose => { if (f <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (f <= K[i][0]) { const [a, A, ka] = K[i - 1], [b, B, kb] = K[i], q = (f - a) / (b - a); return mix(A, B, ka && kb ? q : ka ? 1 - (1 - q) ** 2 : kb ? q * q : ease(q)) as Pose; } return K[K.length - 1][1]; };
/** more pixels per card, only for the final drawing */
const SHARP = () => (window as unknown as { SHARP?: number }).SHARP ?? 1;
export class Actor {
  mesh: THREE.Mesh; rep!: Report; private c: Ctx; private cv: HTMLCanvasElement; private sh: THREE.Mesh[] = []; pose!: Pose;
  constructor(s: THREE.Object3D, public who: Who, public at: V3, private o: { px?: number; shade?: number; tint?: string; under?: (c: Ctx) => void; over?: (c: Ctx, f: number) => void } = {}) {
    const px = (o.px ?? 3.5) * SHARP(); this.mesh = cardMesh(() => undefined, undefined, px); const t = (this.mesh.material as THREE.MeshBasicMaterial).map!; this.cv = t.image as HTMLCanvasElement; this.c = this.cv.getContext("2d")!; this.mesh.position.set(...at); if (o.tint) (this.mesh.material as THREE.MeshBasicMaterial).color.set(o.tint); s.add(this.mesh); if (o.shade !== 0) for (let i = 0; i < 2; i++) this.sh.push(shade(s, at[0], at[2] + 0.01, 0.34, 0.16, 0.7, at[1] + 0.007));
    this.mesh.userData.cut = (x: number, y: number) => this.c.getImageData(Math.round((x + 190) * px), Math.round((y + 430) * px), 1, 1).data[3] > 100;
  }
  draw(p: Pose, cam: THREE.Vector3, f = 0, w = this.who) {
    const { c, cv, mesh } = this; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.restore(); this.o.under?.(c); this.rep = person(c, w, p); this.pose = p; this.o.over?.(c, f); ((mesh.material as THREE.MeshBasicMaterial).map!).needsUpdate = true;
    mesh.rotation.y = Math.atan2(cam.x - mesh.position.x, cam.z - mesh.position.z) * 0.9; Object.assign(mesh.userData, { head: [...this.rep.head, w.name], rep: this.rep, pose: p, hands: p.R.z === -1 ? [] : this.rep.hands });
    this.sh.forEach((m, i) => { const q = (i ? p.fL : p.fR) ?? [i ? 20 : -20, 0]; m.position.x = mesh.position.x + (q[0] + (q[2] ?? 0) * 6) * U; (m.material as THREE.MeshBasicMaterial).opacity = 0.7 * Math.max(0.12, 1 - q[1] / 70); });
  }
  /** a point of the drawing (units from the feet, up negative) in the world, and back */
  world(x: number, y: number) { this.mesh.updateMatrixWorld(true); return this.mesh.localToWorld(new THREE.Vector3(x * U, -y * U, 0.004)); }
  /** where on this card the point w of the world is seen from the lens */
  seen(w: THREE.Vector3, cam: THREE.Vector3): [number, number] { this.mesh.updateMatrixWorld(true); const a = this.mesh.worldToLocal(cam.clone()), b = this.mesh.worldToLocal(w.clone()), q = a.z / (a.z - b.z); return [(a.x + (b.x - a.x) * q) / U, -(a.y + (b.y - a.y) * q) / U]; }
  /** the hand position (body units) that puts the hand on the point w of the world, as the lens sees it */
  reach(w: THREE.Vector3, cam: THREE.Vector3, hip: [number, number], lean = 0): [number, number] { const [x, y] = this.seen(w, cam), a = x - hip[0], b = y + hip[1]; return [a * Math.cos(lean) + b * Math.sin(lean), -a * Math.sin(lean) + b * Math.cos(lean)]; }
}
/** Bill in the hospital bed as approved: half reclined, loose arms on the blanket, wires in the monitor. jolt 0..1: the shock lifts him */
export const inBed = (s: THREE.Scene, w: Ward, tint?: string) => {
  let pts: number[][] = []; const px = 5 * SHARP(), me: Who = { ...BILL_GOWN, over: (g) => { BILL_GOWN.over!(g); const t = g.c.getTransform(); pts = PATCH.map(([u, v]) => { const [x, y] = g.P(u, v), q = t.transformPoint({ x, y }); return [q.x, q.y]; }); } }, z = w.bedAt[2] + 0.885, a = new Actor(s, me, [0, 0.575, z], { px: 5, shade: 0, tint }), m = a.mesh, b = me.body;
  const ink = new THREE.MeshStandardMaterial({ color: "#1B1214", roughness: 0.55 }), dark = std("#1B1214", 0.6), cols = PATCH.map(([, , c]) => std(c, 0.5)), ground: THREE.Object3D[] = [], ray = new THREE.Raycaster(), seen = new Map<string, number>(); s.traverse((q) => { if ((q as THREE.Mesh).isMesh && q !== m) ground.push(q); }); s.updateMatrixWorld(true); const top = (x: number, Z: number) => { const k = x.toFixed(3) + "," + Z.toFixed(3); if (!seen.has(k)) { ray.set(new THREE.Vector3(x, 1.5, Z), new THREE.Vector3(0, -1, 0)); seen.set(k, ray.intersectObjects(ground, false)[0]?.point.y ?? 0); } return seen.get(k)!; };
  const g = new THREE.Group(); s.add(g); m.rotation.set(-0.36, 0, 0); m.updateMatrixWorld(true); const Z0 = m.localToWorld(new THREE.Vector3(0, (40 + b.H * 0.74) * U, 0.02)).z;
  return { a, draw: (e: Expr, cam: THREE.Vector3, o: { tilt?: number; nod?: number; jolt?: number } = {}) => {
    const j = o.jolt ?? 0; a.draw({ e, legs: false, hip: [0, 40], R: { h: [26, -10], z: -1 }, L: { h: [-26, -10], z: -1 }, tilt: o.tilt ?? 0, nod: o.nod ?? 0 }, cam, 0, me); m.position.set(0, 0.575 + j * 0.075, z + j * 0.03); m.rotation.set(-0.36 + j * 0.13, 0, 0); m.updateMatrixWorld(true);
    g.traverse((q) => { (q as THREE.Mesh).geometry?.dispose(); }); g.clear();
    for (const k of [-1, 1]) { const S = m.localToWorld(new THREE.Vector3(k * (b.W - 6) * U, (40 + b.H * 0.74) * U, 0.02)), H = [k * 0.27, 0, Z0 + 0.35], E2 = [k * 0.325, 0, Z0 + 0.19]; H[1] = top(H[0], H[2]) + 0.036 + j * 0.05; E2[1] = Math.max(top(E2[0], E2[2]) + 0.022, S.y - 0.13) + j * 0.02; pipe(g, [[S.x, S.y, S.z], [(S.x + E2[0]) / 2 + k * 0.03, (S.y + E2[1]) / 2 + 0.03, (S.z + E2[2]) / 2], E2 as V3, [(H[0] + E2[0]) / 2 + k * 0.008, Math.max((H[1] + E2[1]) / 2, top((H[0] + E2[0]) / 2, (H[2] + E2[2]) / 2) + 0.022), (H[2] + E2[2]) / 2], H as V3], 0.0178, ink, 40); ball(g, 0.0178, ink, S.toArray() as V3); ball(g, 0.04, ink, H as V3); }
    PATCH.forEach((_, i) => { const [X, Y] = pts[i], p = m.localToWorld(new THREE.Vector3((X / px - 190) * U, -(Y / px - 430) * U, 0.012)), q = w.mon.plugs[i], L: V3[] = [[p.x, p.y, p.z], [p.x + 0.05, p.y + 0.03 - i * 0.02, p.z + 0.07], [0.36 + i * 0.03, 1.0 - i * 0.02, p.z + 0.12], [0.58, 1.06 - i * 0.03, (p.z + q[2]) / 2 + 0.1], [q[0] - 0.01, q[1] - 0.05, q[2] + 0.09], q]; pipe(g, L, 0.0062, dark, 60); pipe(g, L.map(([x, y, Z]) => [x, y + 0.0022, Z + 0.0034] as V3), 0.0042, cols[i], 60); });
  } };
};
/** draws the screen of the monitor again */
export const screen = (w: Ward, o: Parameters<typeof ecg>[3]) => { const t = w.mon.screen, c = (t.image as HTMLCanvasElement).getContext("2d")!; ecg(c, 1024, 600, o); t.needsUpdate = true; };
void E;
