// Juliane short · SCENE 2, CHRISTMAS EVE: the lens stands in the aisle of the plane and looks at the open door. The girl and her mother come IN over the threshold and walk to the seats, towards the lens.
import * as THREE from "three";
import { openAir, type Air } from "../../parker/lib/world";
import { contact } from "../lib/act";
import { building, field, palm, parcel, stairs, truck } from "../lib/airfield";
import { cabin } from "../lib/cabin";
import { E } from "../lib/chars";
import { SILL } from "../lib/electra";
import { ramp, tr } from "../lib/move";
import { walk } from "../lib/play";
import { JULIANE, MOTHER } from "../cast";
import type { Cam, Place, PlaceBuilder } from "../lib/stage";
import type { V3 } from "../../../kit/character/skeleton";
const DAY: Air = { sky: "wasteland_clouds_puresky", sunU: 0.597, skyOff: 1.5, sun: [-0.42, 0.5, 0.8], sunCol: "#FFC987", sunK: 4.6, env: 0.62, hemi: ["#FFF0D8", "#B08A62", 0.55], haze: ["#E6CDB0", 0.0019], glow: 0.35, gain: 1.05, tint: "#B9D3EE", sea: null, size: 6, at: [0, SILL + 1, 0] };
const way = (a: [number, number], b: [number, number], n: number) => { const dx = b[0] - a[0], dz = b[1] - a[1]; return { from: a, g: Math.atan2(dx, dz), v: Math.hypot(dx, dz) / (n / 30) }; };
export const board = (camera: (f: number) => Cam): PlaceBuilder => async (scene, gl): Promise<Place> => { const w = await openAir(scene, gl, DAY); w.fx.mirror.on = false; await field(scene, 0.4); scene.add(stairs(1), await cabin()); w.aim(6, [0, SILL + 1, 0]);
  /* what one sees through the door */ { const T = building(); T.position.set(-14, 0, 150); T.rotation.y = Math.PI; scene.add(T); for (let i = 0; i < 9; i++) { const p = palm(7 + 3 * Math.abs(Math.sin(i * 7.7)), i + 3); p.position.set(-26 + i * 6.3 + 2 * Math.sin(i * 5), -0.05, 104 + 16 * Math.abs(Math.sin(i * 3.1))); p.rotation.y = i; scene.add(p); } const F = truck(); F.position.set(4.5, 0, 46); F.rotation.y = 0.5; scene.add(F); }
  for (const [z, k] of [[0.9, 1.5], [-1.2, 1.9], [-3.2, 1.6]]) { const l = new THREE.PointLight("#FFD9A0", k, 6, 1.6); l.position.set(0, SILL + 1.95, z); scene.add(l); }
  const gift = parcel(0.27, 0.19, 0.16); gift.traverse((o) => { const q = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined; if (q?.isMeshStandardMaterial) { q.emissive.copy(q.map ? new THREE.Color("#FFFFFF") : q.color); q.emissiveMap = q.map; q.emissiveIntensity = 0.42; } }); /* its front looks away from the sun */ scene.add(gift); const ct = contact(4); scene.add(ct.g); const J = way([0.35, 1.5], [0.25, -0.72], 90), M = way([-0.13, 2.42], [-0.3, 0.28], 90);
  return { frame: (f) => { const cam = camera(f), gz: [number, number] = [tr(f, [0, -0.55], [22, -0.5], [34, 0.55], [56, 0.5], [70, -0.35], [89, -0.45]), tr(f, [0, -0.4], [34, -0.5], [70, -0.35], [89, -0.45])], bob = 0.006 * Math.sin(f * 0.45);
    const jul = walk(cam, f, { ...J, m: JULIANE, y: SILL, seed: 1, ex: { ...E.glad, gaze: gz }, R: { b: [0.33, 0.36 + bob, 0.68] }, L: { b: [0.33, 0.36 + bob, 0.68] }, eR: [1.2, -0.6, -0.3], eL: [1.2, -0.6, -0.3], first: 1, over: { line: 0.045, skirtY: SILL * 2 } });
    const mum = walk(cam, f, { ...M, m: MOTHER, y: SILL, seed: 2, ex: E.warm, R: { b: [0.02, 0.6, 0.5] }, eR: [1.1, -0.7, 0.1], L: { b: [0.57, 0.16, 0.2] }, over: { line: 0.045, skirtY: SILL * 2 }, props: [{ t: "bag", hand: "L", yaw: 1.05 }] });
    const a = jul.R, c = jul.L; gift.position.set((a[0] + c[0]) / 2, (a[1] + c[1]) / 2 + 0.235, (a[2] + c[2]) / 2 + 0.045); gift.rotation.y = J.g + Math.PI;
    ct.set([]); for (const q of [jul, mum]) for (const k of ["footR", "footL"] as const) { const p = q.p[k].p, up = Math.max(0, p[1] / 2 - SILL - 0.02), s = 1 - Math.min(1, up / 0.14); if (s > 0.05) ct.put(p[0] / 2, SILL, p[2] / 2 - 0.05, 0.24 * s + 0.02, 0.3 * s + 0.02); }
    return { cam, cast: [jul.a, mum.a], solid: true, light: [-0.35, 0.85, -0.7] as V3, chars: w.chars, site: { color: "#FFF3DE", ambient: "#FBF4EA" }, shadow: "#3A2E34", shadowStrength: 0.4, hero: { i: 0, minH: 0.25 } }; } }; };
/** a slow step back in front of them */
export const still = board((f) => { const t = ramp(f, -30, 120); return { pos: [0.02 + 0.04 * t, SILL + 1.1 + 0.2 * t, -3.3 - 0.32 * t], target: [0.0, SILL + 1.14 - 0.13 * t, 1.6], fov: 54, near: 0.12 }; });
