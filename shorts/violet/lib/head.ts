// Violet short · THE HEAD: every character has its own head outline (round, oval, square, pear, pointed chin). The white ball and its black
// ring of the kit are replaced by this outline; hair, hats and beards are fitted to the same curve, so nothing slips or leaves a gap.
import * as THREE from "three";
import { headInkWidth } from "../../../kit/character/build";

/** w, h: size (1 = the kit's oval) · jaw: width of the lower half (+ wide, - narrow) · crown: width of the upper half · sq: squareness · chin: a pointed chin (D) */
export type Head = { w?: number; h?: number; jaw?: number; crown?: number; sq?: number; chin?: number };
export const RX0 = 0.5, RY0 = 0.465;
/** the outline at angle a (rad, 0 = right, π/2 = top), x right, y up, head centre = 0 */
export const outline = (H: Head, a: number): [number, number] => {
  const c = Math.cos(a), s = Math.sin(a), e = 1 - 0.42 * (H.sq ?? 0); let x = Math.sign(c) * Math.pow(Math.abs(c), e), y = Math.sign(s) * Math.pow(Math.abs(s), e);
  const lo = Math.max(0, -y), up = Math.max(0, y); x *= 1 + (H.jaw ?? 0) * lo * (1.7 - 0.7 * lo) + (H.crown ?? 0) * up * (1.7 - 0.7 * up);
  return [x * RX0 * (H.w ?? 1), y * RY0 * (H.h ?? 1) - (H.chin ?? 0) * Math.exp(-((x / 0.42) ** 2)) * lo * lo];
};
const normal = (H: Head, a: number): [number, number] => { const p = outline(H, a - 0.02), q = outline(H, a + 0.02), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1; return [dy / l, -dx / l]; };
/** the outline moved outwards by g */
export const rim = (H: Head, a: number, g = 0): [number, number] => { const p = outline(H, a), n = normal(H, a); return [p[0] + n[0] * g, p[1] + n[1] * g]; };
export const inkAt = (a: number, seed: number) => headInkWidth(a, seed) * 0.92;
export const seedNum = (s: string) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973; return h; };

const cache = new Map<string, THREE.BufferGeometry>();
export const skinGeo = (H: Head) => { const k = "s" + JSON.stringify(H); let g = cache.get(k); if (!g) { g = new THREE.SphereGeometry(1, 72, 48); const q = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), r = Math.hypot(x, y), [u, v] = outline(H, Math.atan2(y, x)); q.setXYZ(i, u * r, v * r, q.getZ(i) * 0.5); } g.computeVertexNormals(); cache.set(k, g); } return g; };
export const ringGeo = (H: Head, seed: number) => { const k = "r" + JSON.stringify([H, seed]); let g = cache.get(k); if (!g) { const N = 160, pos = [0, 0, 0], idx: number[] = []; for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 2; pos.push(...rim(H, a, inkAt(a, seed)), 0); if (i) idx.push(0, i, i + 1); } g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); cache.set(k, g); } return g; };
/** a taller head grows upwards: the chin stays on the collar (D) */
export const headLift = (H: Head) => RY0 * ((H.h ?? 1) - 1) + (H.chin ?? 0) * 0.8;
