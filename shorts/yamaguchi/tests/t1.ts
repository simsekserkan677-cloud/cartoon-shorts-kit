// TEST 1 · the aeroplane flies above the clouds, four propellers turn. Nose to +x; clouds below and thin wisps behind it pass towards −x.
import * as THREE from "three"; import { cam } from "../lib/act"; import { buildAir } from "../places/air"; import { sm, tr } from "../lib/move"; import { banks } from "../lib/nature"; import type { Look } from "../lib/view"; import type { Bomber } from "../lib/plane"; import type { PlaceBuilder } from "../lib/stage";
export const N1 = 132;
export const view1 = (f: number, k: { plane: Bomber; chutes: THREE.Group[] }): Look => { k.chutes.forEach((c) => { c.visible = false; }); const t = f / (N1 - 1), e = 0.55 * t + 0.45 * sm(t);
  // slow and heavy: a very slow rise and sink, a trace of roll, no trembling
  k.plane.g.position.set(0, 0.35 * Math.sin(f / 46), 0); k.plane.g.rotation.set(0.012 * Math.sin(f / 52 + 1), 0, 0.006 * Math.sin(f / 46 + 0.6)); k.plane.spin(f * 0.52);
  const az = 0.34 + 0.52 * e, d = tr(e, [0, 88], [1, 70]), q = tr(e, [0, -1.3], [1, -3.2]), el = 0.16 - 0.03 * e, p: [number, number, number] = [Math.cos(az) * Math.cos(el) * d, Math.sin(el) * d, Math.sin(az) * Math.cos(el) * d]; return { cam: cam(p, [Math.sin(az) * q, -5.6 + 1.4 * e, -Math.cos(az) * q], 53, 0.3), aim: [26, [0, 0, 0]] }; };
export { W as WISPS };
/** wisps: x at frame 0, height, depth behind the plane, size */
const W: [number, number, number, number][] = [[-10, -9, -46, 34], [70, -15, -62, 46], [130, -6, -52, 38], [195, -17, -40, 40], [250, -10, -66, 52]];
export const buildT1: PlaceBuilder = async (scene, gl) => { const g = banks(W, { col: "#F4F7FB", op: 0.42, seed: 5, speed: 0 }); g.g.traverse((m) => { const t = (m as THREE.Mesh).material as THREE.Material & { fog?: boolean }; if (t) t.fog = false; }); scene.add(g.g); return buildAir((f, k) => { g.tick(f); g.g.position.x = -1.75 * f; return view1(f, k); })(scene, gl); };
