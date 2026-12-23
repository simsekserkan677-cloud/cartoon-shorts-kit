// TEST 3 · BRIDGE ROAD: the barrier comes down right in front of the horse; it crouches, rises on its hind legs, paws the air, comes down again.
// The hind hooves stay where they are; the wagon is pushed back by the shafts; the driver leans back and pulls the reins.
import * as THREE from "three";
import { E, FRUITMAN, flat } from "../lib/chars";
import { cam } from "../lib/act";
import { body, bump, clamp, mix, ramp, tr, type Foot, type V3 } from "../lib/move";
import { horse, horsePoints, type HorseOut, type HorseState } from "../lib/horse";
import { SEAT, wagon } from "../lib/wagon";
import { hipOf } from "../lib/rig";
import { limb, INKB } from "../lib/chars";
import { puffs, type Kick } from "../lib/puff";
import type { Take } from "../lib/take";
import type { Actor } from "../lib/stage";
import { deckY } from "../lib/bridge";
import { TBX } from "../places/const";
const N = 90, XB = TBX + 1.0, G = 1.25, AT: V3 = [XB - 2.5, 0, 6.35], LAND = 68;
export const horseAt = (f: number): HorseState => { const th = tr(f, [0, 0], [8, 0], [14, -0.05], [30, 0.98], [40, 1.05], [50, 0.98], [56, 0.94], [LAND, 0.0], [72, -0.045], [80, 0]), k = clamp(th / 1.0), paw = (o: number) => 0.5 + 0.5 * Math.sin(((f - 24) / 12) * 2 * Math.PI + o), up = (o: number) => ramp(f, 13 + o, 21 + o) * (1 - ramp(f, 58 + o, LAND - 1 + o)), fore = [0, 1].map((i) => { const p = paw(i * Math.PI); return { up: up(i * 2), a: mix(1.05, 1.85, p), b: mix(2.1, 1.05, p) }; });
  return { rear: th, crouch: 0.16 * bump(f, 6, 24) + 0.42 * sm01(k) + 0.1 * bump(f, 64, 80), back: 0.62 * sm01(k), neck: 0.92 + 0.42 * sm01(k) + 0.12 * bump(f, 0, 14) - 0.14 * bump(f, 64, 84) + 0.05 * Math.sin(f / 5) * k, head: tr(f, [0, 0.8], [10, 0.35], [16, 0.75], [30, 0.12], [42, 0.3], [54, 0.1], [66, 0.62], [74, 0.95], [89, 0.75]), jaw: tr(f, [0, 0.05], [10, 0.3], [18, 0.15], [28, 1], [38, 0.7], [48, 1], [60, 0.5], [72, 0.1]), fore, tail: tr(f, [0, 0], [20, 0.7], [36, -0.6], [52, 0.6], [68, -0.4], [84, 0.1]), sway: tr(f, [0, 0], [18, 0.1], [26, 0.8], [40, 0.25], [58, -0.1], [66, -0.7], [76, 0.3], [89, 0]), ears: tr(f, [0, 0], [6, 0.1], [14, 0.9], [60, 0.9], [84, 0.2]), eye: tr(f, [0, 0.2], [8, 1], [62, 1], [84, 0.4]), f }; };
const sm01 = (t: number) => { const x = clamp(t); return x * x * (3 - 2 * x); };
let W: ReturnType<typeof wagon> | null = null, H: HorseOut | null = null, box: THREE.Group | null = null, rein: THREE.Group | null = null, dust: ReturnType<typeof puffs> | null = null, L3: V3 = [0, 1, 0];
const Y = deckY(AT[0]) + 0.02, F: V3 = [Math.sin(G), 0, Math.cos(G)], RT: V3 = [-Math.cos(G), 0, Math.sin(G)], w3 = (z: number, y: number, x = 0): V3 => [AT[0] + F[0] * z + RT[0] * x, Y + y, AT[2] + F[2] * z + RT[2] * x], q0 = horsePoints(horseAt(0)).tug, LS = Math.hypot(q0.y / 2 - 0.5, q0.z / 2 + 0.8);
/** where the front axle is (m behind the hind hooves) when the tugs are there */
const axle = (f: number) => { const t = horsePoints(horseAt(f)).tug, dy = t.y / 2 - 0.5; return { z: t.z / 2 - Math.sqrt(LS * LS - dy * dy) - 0.12, rise: Math.asin(dy / LS) }; };
const driver = (f: number, az: number) => { const a = axle(f), z = a.z + SEAT.z + 0.03, hip = Y + SEAT.y, at0 = w3(z, 0), m = FRUITMAN, b = m.body, pull = tr(f, [0, 0.1], [12, 0.25], [28, 1], [56, 0.9], [74, 0.35], [89, 0.2]), foot = (s: 1 | -1): Foot => { const p = w3(a.z + 0.2, SEAT.foot + 0.02, s * 0.17); return { t: [p[0] * 2, p[1] * 2, p[2] * 2], h: G - s * 0.15, p: -0.15 }; }, by = tr(f, [0, 0], [30, 0.03], [LAND, 0], [71, 0.05], [78, 0]); return body({ m, at: [at0[0] * 2, 2 * (hip + by) - hipOf(b) + 0.06, at0[2] * 2], g: G, fwd: -0.04 - 0.36 * pull, feet: { R: foot(1), L: foot(-1) }, R: { b: [0.27, 0.5 + 0.22 * pull, 0.62 - 0.12 * pull] }, L: { b: [0.27, 0.42 + 0.2 * pull, 0.66 - 0.12 * pull] }, eR: [0.85, -0.2, -0.5], eL: [0.85, -0.2, -0.5], head: { turn: az, tilt: 0.08 * Math.sin(f / 9) * pull } }); };
const kicks: Kick[] = [LAND, LAND + 2].flatMap((f0, i) => [0, 1].map((k) => ({ f0, p: w3(1.16, 0, (i ? -1 : 1) * 0.17), dir: [k ? 0.02 : -0.02, 0.012, k ? 0.012 : -0.014] as V3, r: 0.19, n: 4, life: 24, seed: f0 * 3 + k }))).concat([16, 20, 24].map((f0, i) => ({ f0, p: w3(0, 0, i % 2 ? 0.17 : -0.17), dir: [-0.015, 0.006, 0.004] as V3, r: 0.12, n: 3, life: 18, seed: f0 })));
const show = (on: boolean) => { for (const o of [W?.g, box, rein, dust?.g]) if (o) o.visible = on; };
/** puts horse, wagon and reins into the pose of frame f */
const draw = (f: number, a: { z: number; rise: number }, p: ReturnType<typeof driver>) => { const s = horseAt(f), pm = w3(a.z, 0);
    if (W) { W.g.position.set(pm[0], Y - 0.01, pm[2]); W.g.rotation.y = G; W.set(a.z - axle(0).z, a.rise); }
    if (box && rein) { if (H) { box.remove(H.g); H.dispose(); } H = horse(s, L3); box.add(H.g); box.updateMatrix(); rein.children.slice().forEach((q) => { (q as THREE.Mesh).geometry.dispose(); rein!.remove(q); }); [p.handR, p.handL].forEach((q, i) => { const b0 = H!.bit[i ? 0 : 1].clone().applyMatrix4(box!.matrix), a0 = new THREE.Vector3(...q), sag = mix(0.32, 0.03, ramp(f, 12, 26)) * (1 - ramp(f, 26, 60)) + 0.16 * ramp(f, 60, 84), side = H!.head.clone().setX(i ? 0.55 : -0.55).setZ(H!.head.z - 1.0).applyMatrix4(box!.matrix), m1 = a0.clone().lerp(side, 0.55).add(new THREE.Vector3(0, -sag, 0)); for (const [ex, mt] of [[0, flat("#4A2418", L3)], [0.014, INKB]] as const) rein!.add(new THREE.Mesh(limb([a0, m1, side, b0], () => 0.024, ex, 40, 8), mt)); }); } };
/** nothing of this take is in the picture */
export const rearOff = () => show(false);
/** after it: the horse stands and waits behind the others; returns its driver */
export const horseWaits = (t: number, c: { pos: V3 }): Actor => { show(true); if (dust) dust.g.visible = false; const f = 86 + 3 * Math.sin(t / 8), a = axle(f), pm = w3(a.z, 0), p = driver(f, Math.atan2(c.pos[0] - pm[0], c.pos[2] - pm[2])); draw(f, a, p); return { m: FRUITMAN, faceCam: false, pose: p, over: { seed: 1, ex: E.worry } }; };
export const rear: Take & { slides: () => boolean } = { slides: () => true, /* his feet ride on the wagon */ frames: N, set: (scene, light, chars) => { L3 = new THREE.Vector3(...light).normalize().toArray() as V3; W = wagon(); scene.add(W.g); box = new THREE.Group(); box.position.set(AT[0] * 2, Y * 2, AT[2] * 2); box.rotation.y = G; chars.add(box); rein = new THREE.Group(); chars.add(rein); dust = puffs({ col: "#D9B892", op: 0.45, max: 60, bits: "#B98E60" }); scene.add(dust.g); },
  play: (f, h) => { h?.toll?.open(tr(f, [0, 0.75], [6, 0], [8, 0.07], [11, 0])); dust?.set(f, kicks); show(true); const a = axle(f), k = ramp(f, 4, 34), kn = f >= LAND ? Math.exp(-(f - LAND) / 4) * Math.sin((f - LAND) * 1.9) : 0, c = cam([XB + 2.35 - 0.25 * ramp(f, 20, 89), Y + 1.62 - 0.2 * k + 0.02 * kn, 4.9], [XB - 1.95 - 0.35 * k * (1 - ramp(f, 56, 80)), Y + 1.44 + 0.2 * k * (1 - 0.8 * ramp(f, 56, 80)) + 0.03 * kn, 6.5], 57), pm = w3(a.z, 0), az = Math.atan2(c.pos[0] - pm[0], c.pos[2] - pm[2]), p = driver(f, az);
    draw(f, a, p);
    return { cam: c, cast: [{ m: FRUITMAN, faceCam: false, pose: p, over: { seed: 1, ex: f < 8 ? E.warm : f < 20 ? E.shock : f < 70 ? E.scream : E.worry } }], feet: [], aim: [12, [XB - 1.5, Y, 6]], minFace: 0.012 }; } };
