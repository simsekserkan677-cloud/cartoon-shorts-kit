// Juliane short · SCENE 2, CHRISTMAS EVE: mother and daughter on the passenger stairs, they go UP to the door (seen from behind and from the side), the girl looks back over her shoulder once. Low evening sun from the left.
import * as THREE from "three";
import { openAir, type Air } from "../../parker/lib/world";
import { contact, shot } from "../lib/act";
import { climb } from "../lib/climb";
import { ramp, tr } from "../lib/move";
import { E } from "../lib/chars";
import { electra, LINTEL, R0, CY, DOOR, skin} from "../lib/electra";
import { field, garland, parcel, railY, stairs, star, ST, step } from "../lib/airfield";
import { JULIANE, MOTHER } from "../cast";
import type { Cam, Place, PlaceBuilder } from "../lib/stage";
import type { V3 } from "../../../kit/character/skeleton";
const EVE: Air = { sky: "wasteland_clouds_puresky", sunU: 0.597, skyOff: -0.06, sun: [-0.74, 0.4, 0.62], sunCol: "#FFC987", sunK: 4.3, env: 0.85, hemi: ["#DDE6F0", "#A8845E", 0.55], haze: ["#E6CDB0", 0.0019], glow: 0.5, gain: 1.05, sea: null, size: 9, at: [1, 2, 4] };
export const board = (camera: (f: number) => Cam): PlaceBuilder => async (scene, gl): Promise<Place> => { const w = await openAir(scene, gl, EVE); w.fx.mirror.on = false; const P = electra(), S = stairs(6); await field(scene); scene.add(P, S); w.aim(9, [1.5, 2, 4]);
  { const pts: THREE.Vector3[] = [], a0 = Math.acos((LINTEL - CY) / R0), e = 0.05, s = DOOR + 0.14; for (let i = 0; i <= 8; i++) pts.push(skin(-s, a0 + 0.62 - (0.66 * i) / 8, e)); for (let i = 1; i < 10; i++) { const t = i / 10; pts.push(skin(-s + 2 * s * t, a0 - 0.1 + 0.05 * Math.sin(t * Math.PI), e)); } for (let i = 0; i <= 8; i++) pts.push(skin(s, a0 - 0.04 + (0.66 * i) / 8, e)); scene.add(garland(pts, (p) => new THREE.Vector3(0, p.y - CY, p.z).normalize())); const q = star(0.17), c = skin(0, a0 - 0.05, 0.14); q.position.copy(c); q.rotation.x = -0.6; scene.add(q); }
  const gift = parcel(); scene.add(gift); const ct = contact(8); scene.add(ct.g);
  return { frame: (f) => { const cam = camera(f), G = Math.PI, back = ramp(f, 30, 44) * (1 - ramp(f, 66, 82)), uJ = tr(f, [0, 0.62], [30, 2.05], [64, 2.2], [89, 3.5]), uM = 0.7 + f / 27, zJ = step(2 + uJ - 0.62)[1], zM = step(7 + uM - 0.62)[1], rail = (x: number, z: number): V3 => [x, railY(z) + 0.07, z];
    const jul = climb(cam, f, { m: JULIANE, x: 0.12, k0: 2, u: uJ, g: G, twist: 0.1 + 0.36 * back, step, seed: 1, ex: f < 36 ? E.warm : E.glad, look: -0.8 + 0.78 * back, tilt: 0.02 + 0.05 * back, R: { m: rail(ST.half + 0.015, zJ - 0.1) }, eR: [1.1, -0.5, -0.4], L: { b: [1.03, 0.06, 0.12] }, eL: [1.0, -0.2, -0.5] });
    const mum = climb(cam, f, { m: MOTHER, x: -0.2, k0: 7, u: uM, first: 1, g: G, twist: 0.1, step, seed: 2, ex: E.warm, look: -0.7, over: { handFront: 0.3 }, L: { m: rail(-ST.half - 0.06, zM - 0.02) }, eL: [1.1, -0.5, -0.4], R: { b: [1.03, 0.1, 0.1] }, eR: [1.0, -0.2, -0.5], props: [{ t: "bag", hand: "R", yaw: Math.PI / 2 - 0.85 }] });
    const cast = [jul.a, mum.a], h = jul.L; gift.position.set(h[0], h[1], h[2]); gift.rotation.y = -0.75 + 0.3 * back;
    ct.set([]); for (const w of [jul, mum]) for (const k of ["footR", "footL"] as const) { const q = w.p[k], kk = Math.round((q.p[1] / 2 - 0.02) / ST.rise - 0.1), y = kk * ST.rise, up = Math.max(0, q.p[1] / 2 - 0.017 - y), s = 1 - Math.min(1, up / 0.12); if (s > 0.05) ct.put(q.p[0] / 2, y - 0.006, q.p[2] / 2 - 0.05, 0.2 * s + 0.02, 0.24 * s + 0.02); }
    return { cam, cast, solid: true, maxTurn: 0.9, light: EVE.sun, chars: w.chars, site: { color: "#FFF0D8", ambient: "#F6F4F4" }, shadow: "#3A2E34", shadowStrength: 0.42, hero: { i: 0, minH: 0.25 } }; } }; };
/** the lens goes up with the two and comes a little closer */
export const still = board((f) => { const t = ramp(f, -30, 120), s = 2 + tr(f, [0, 0], [89, 2.7]), [y, z] = step(s); return shot([0.12, y + 1.45, z], { az: -0.53 + 0.03 * t, el: 0.05 - 0.07 * t, ry: 0.056 + 0.004 * t, fx: 0.62, fy: 0.475, fov: 62 }); });
/** looks at the whole model (not in the film) */
export const check = board((f) => ([{ pos: [-9, 3.2, 17], target: [4, 3, 0], fov: 50 }, { pos: [-2.2, 3.4, 9], target: [0, 3.6, 1.6], fov: 45 }, { pos: [-4.5, 2, 9], target: [3.5, 2.7, 4.5], fov: 50 }] as Cam[])[f % 3]);
