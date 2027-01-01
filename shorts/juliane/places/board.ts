// Juliane short · SCENE 2, CHRISTMAS EVE: mother and daughter on the passenger stairs, they look back once more before the flight to her father. Low evening sun from the left.
import * as THREE from "three";
import { openAir, type Air } from "../../parker/lib/world";
import { contact, shot, who, type At } from "../lib/act";
import { E } from "../lib/chars";
import { electra, LINTEL, R0, CY, DOOR, skin, SILL } from "../lib/electra";
import { field, garland, parcel, railY, stairs, star, ST, step } from "../lib/airfield";
import { JULIANE, MOTHER } from "../cast";
import type { Cam, Place, PlaceBuilder } from "../lib/stage";
import type { V3 } from "../../../kit/character/skeleton";
const EVE: Air = { sky: "wasteland_clouds_puresky", sunU: 0.597, skyOff: -0.06, sun: [-0.74, 0.4, 0.62], sunCol: "#FFC987", sunK: 4.3, env: 0.85, hemi: ["#DDE6F0", "#A8845E", 0.55], haze: ["#E6CDB0", 0.0019], glow: 0.5, gain: 1.05, sea: null, size: 9, at: [1, 2, 4] };
const J = 2, M = 5;
export const board = (camera: (f: number, head: V3) => Cam): PlaceBuilder => async (scene, gl): Promise<Place> => { const w = await openAir(scene, gl, EVE); w.fx.mirror.on = false; const P = electra(), S = stairs(6); await field(scene); scene.add(P, S); w.aim(9, [1.5, 2, 4]);
  { const pts: THREE.Vector3[] = [], a0 = Math.acos((LINTEL - CY) / R0), e = 0.05, s = DOOR + 0.14; for (let i = 0; i <= 8; i++) pts.push(skin(-s, a0 + 0.62 - (0.66 * i) / 8, e)); for (let i = 1; i < 10; i++) { const t = i / 10; pts.push(skin(-s + 2 * s * t, a0 - 0.1 + 0.05 * Math.sin(t * Math.PI), e)); } for (let i = 0; i <= 8; i++) pts.push(skin(s, a0 - 0.04 + (0.66 * i) / 8, e)); scene.add(garland(pts, (p) => new THREE.Vector3(0, p.y - CY, p.z).normalize())); const q = star(0.17), c = skin(0, a0 - 0.05, 0.14); q.position.copy(c); q.rotation.x = -0.6; scene.add(q); }
  const gift = parcel(); scene.add(gift); const ct = contact(8); scene.add(ct.g);
  const [jy, jz] = step(J), [my, mz] = step(M);
  return { frame: (f) => { const head: V3 = [0.18, jy + 1.47, jz], cam = camera(f, head);
    const A: At[] = [
      { m: JULIANE, x: 0.18, z: jz - 0.02, y: jy, turn: 0.0, body: 0.45, seed: 1, weight: -1, ex: E.glad, L: { w: [ST.half + 0.03, railY(jz + 0.1) + 0.045, jz + 0.1] }, elbowL: [1.1, -0.5, -0.5], R: [0.92, -0.06, 0.26], elbowR: [-1.0, -0.2, -0.5], tilt: 0.05 },
      { m: MOTHER, x: -0.16, z: mz - 0.02, y: my, turn: 0.1, body: 0.4, seed: 2, weight: 1, ex: E.warm, R: [0.84, 0.12, 0.3], L: [0.16, 0.66, 0.47], elbowL: [1.2, -0.7, 0.1], tilt: -0.06, props: () => [{ t: "bag", hand: "R", yaw: -0.5 }] }];
    const cast = A.map((a) => who(a, f, cam.pos)); /* on a narrow step both soles lie flat, side by side */ cast.forEach((c, i) => { for (const k of ["footR", "footL"] as const) { const q = c.pose[k]; q.p = [q.p[0], A[i].y! * 2 + 0.036, Math.min(q.p[2], A[i].z * 2 + 0.06)]; q.toe = 0; } }); const h = cast[0].pose.handR; gift.position.set(h[0] / 2, h[1] / 2, h[2] / 2); gift.rotation.y = -0.45;
    ct.set([]); for (const c of cast) for (const k of ["footR", "footL"] as const) { const p = c.pose[k].p; ct.put(p[0] / 2, p[1] / 2 - 0.012, p[2] / 2 + 0.02, 0.24, 0.26); }
    return { cam, cast, solid: true, light: EVE.sun, chars: w.chars, site: { color: "#FFF0D8", ambient: "#F6F4F4" }, shadow: "#3A2E34", shadowStrength: 0.42, hero: { i: 0, minH: 0.33 } }; } }; };
void SILL;
export const still = board((f, h) => shot(h, { az: -0.6 + 0.0006 * f, el: -0.1, ry: 0.0625, fx: 0.585, fy: 0.395, fov: 66 }));
/** looks at the whole model (not in the film) */
export const check = board((f) => ([{ pos: [-9, 3.2, 17], target: [4, 3, 0], fov: 50 }, { pos: [-2.2, 3.4, 9], target: [0, 3.6, 1.6], fov: 45 }, { pos: [-4.5, 2, 9], target: [3.5, 2.7, 4.5], fov: 50 }] as Cam[])[f % 3]);
