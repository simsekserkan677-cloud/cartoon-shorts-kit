// Violet short · scene 18: where every hen and chick stands in each of the four pictures, and what it does (brown, white, black, striped, russet, three chicks)
import type { HenAt } from "../lib/hen";
const H = (x: number, z: number, ry: number, act: HenAt["act"], o: Partial<HenAt> = {}): HenAt => ({ x, z, ry, act, ...o });
export const FLOCK: (HenAt | null)[][] = [
  [H(0.52, 0.5, -2.86, "peck"), H(-0.6, -0.05, -1.45, "look"), H(1.02, -0.8, 0, "walk", { to: [0.6, -0.74], f0: 1845, f1: 1890 }), null, null, H(-0.36, 0.76, -0.83, "peck"), H(-0.05, 0.92, -2.54, "look"), H(0.3, 0.9, 0, "walk", { to: [0.08, 0.8], f0: 1845, f1: 1890 })],
  [H(0.37, -0.58, -2.4, "scratch"), H(-0.64, -0.36, -0.5, "peck"), H(0.32, -1.5, 0, "walk", { to: [0.1, -1.62], f0: 1890, f1: 1926 }), null, null, H(-0.05, -0.27, -0.68, "peck"), H(0.08, -0.08, -2.16, "look"), H(-0.28, 0.08, 0, "walk", { to: [-0.1, 0.04], f0: 1890, f1: 1926 })],
  [null, H(-0.54, 0.62, -0.59, "peck"), null, H(0.4, 0.6, -2.2, "peck"), null, H(-0.02, 1.0, -0.63, "peck"), H(0.2, 1.12, -2.09, "look"), H(-0.36, 1.04, 0, "walk", { to: [-0.24, 1.0], f0: 1926, f1: 1956 })],
  [null, H(1.62, -0.42, -2.25, "peck"), H(1.74, -1.750, Math.PI, "look", { y: 1.8417, slope: 0.42 }), null, null, H(1.02, -0.06, -1.23, "peck"), H(1.24, 0.2, -2.4, "look"), H(0.55, -0.32, -0.65, "look")],
];
